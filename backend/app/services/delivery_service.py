from collections import defaultdict, deque
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import time
from typing import Any, Deque, Dict, Tuple
from uuid import uuid4

import httpx

from app.config import get_settings
from app.services.db_service import (
    has_recent_duplicate_enquiry,
    insert_enquiry,
)


class EnquiryRateLimitError(Exception):
    pass


class DuplicateSubmissionError(Exception):
    pass


class DeliveryNotConfiguredError(Exception):
    pass


class DeliveryFailedError(Exception):
    pass


_enquiry_rate_log: Dict[str, Deque[float]] = defaultdict(deque)
_recent_fingerprints: Dict[str, float] = {}


def reset_submission_guards() -> None:
    """Reset in-memory rate-limit and deduplication caches (for unit tests)."""
    _enquiry_rate_log.clear()
    _recent_fingerprints.clear()


def _enforce_rate_limit(client_ip: str) -> None:
    settings = get_settings()
    now = time.monotonic()
    window = settings.enquiry_rate_limit_window_seconds
    limit = settings.enquiry_rate_limit_requests

    bucket = _enquiry_rate_log[client_ip]
    while bucket and (now - bucket[0]) > window:
        bucket.popleft()

    if len(bucket) >= limit:
        raise EnquiryRateLimitError(
            "Too many enquiry attempts from this network. Please wait a few minutes before retrying."
        )
    bucket.append(now)


def _check_duplicate(fingerprint_source: str) -> str:
    settings = get_settings()
    now = time.monotonic()
    ttl = settings.duplicate_window_seconds

    expired = [fp for fp, ts in _recent_fingerprints.items() if (now - ts) > ttl]
    for fp in expired:
        del _recent_fingerprints[fp]

    digest = hashlib.sha256(fingerprint_source.encode("utf-8")).hexdigest()
    if digest in _recent_fingerprints:
        raise DuplicateSubmissionError(
            "An identical enquiry was already received recently. Please avoid duplicate submissions."
        )

    if settings.database_configured:
        try:
            if has_recent_duplicate_enquiry(digest, ttl):
                raise DuplicateSubmissionError(
                    "An identical enquiry was already received recently. Please avoid duplicate submissions."
                )
        except DuplicateSubmissionError:
            raise
        except Exception:
            # If DB check fails, proceed to delivery attempt where DB errors are handled explicitly
            pass

    return digest


def _record_fingerprint(digest: str) -> None:
    _recent_fingerprints[digest] = time.monotonic()


def dispatch_enquiry(
    *,
    kind: str,
    prefix: str,
    client_ip: str,
    subject: str,
    dedup_key: str,
    payload: Dict[str, Any],
) -> Tuple[str, str, str, str]:
    """Validate abuse limits, deduplicate, and deliver to a configured backend target.

    Returns (reference_id, submitted_at_iso, status, delivery_channel).
    Never logs raw PII (emails, phone numbers, or free-text messages).
    """
    settings = get_settings()

    if not settings.enquiry_delivery_configured:
        raise DeliveryNotConfiguredError(
            "Online enquiry delivery is not yet configured (no database, transactional email, "
            "or CRM destination is active)."
        )

    _enforce_rate_limit(client_ip)
    digest = _check_duplicate(f"{kind}:{dedup_key}")

    ref_code = f"{prefix}-{uuid4().hex[:6].upper()}"
    submitted_at = datetime.now(timezone.utc).isoformat()
    envelope = {
        "reference_id": ref_code,
        "kind": kind,
        "submitted_at": submitted_at,
        "payload": payload,
    }

    if settings.email_delivery_configured:
        text_lines = [f"{k}: {v}" for k, v in payload.items() if v is not None]
        try:
            resp = httpx.post(
                "https://api.resend.com/emails",
                headers={
                    "Authorization": f"Bearer {settings.resend_api_key}",
                    "Content-Type": "application/json",
                },
                json={
                    "from": settings.contact_from_email,
                    "to": [settings.contact_recipient_email],
                    "subject": f"[{ref_code}] {subject}",
                    "text": "\n".join(text_lines),
                },
                timeout=8.0,
            )
            if resp.status_code < 200 or resp.status_code >= 300:
                raise DeliveryFailedError(
                    "The configured email delivery service rejected the request. Please retry later."
                )
        except httpx.HTTPError as exc:
            raise DeliveryFailedError(
                "Unable to reach the configured email delivery service."
            ) from exc

        if settings.database_configured:
            try:
                insert_enquiry(
                    reference_id=ref_code,
                    kind=kind,
                    subject=subject,
                    payload=payload,
                    dedup_hash=digest,
                    delivery_channel="email",
                )
            except Exception:
                pass

        _record_fingerprint(digest)
        return ref_code, submitted_at, "delivered", "email"

    if settings.crm_delivery_configured:
        headers = {"Content-Type": "application/json"}
        if settings.crm_webhook_secret:
            headers["X-Webhook-Secret"] = settings.crm_webhook_secret
        try:
            resp = httpx.post(
                str(settings.crm_webhook_url),
                headers=headers,
                json=envelope,
                timeout=8.0,
            )
            if resp.status_code < 200 or resp.status_code >= 300:
                raise DeliveryFailedError(
                    "The configured CRM webhook rejected the enquiry payload."
                )
        except httpx.HTTPError as exc:
            raise DeliveryFailedError(
                "Unable to reach the configured CRM intake endpoint."
            ) from exc

        if settings.database_configured:
            try:
                insert_enquiry(
                    reference_id=ref_code,
                    kind=kind,
                    subject=subject,
                    payload=payload,
                    dedup_hash=digest,
                    delivery_channel="crm_webhook",
                )
            except Exception:
                pass

        _record_fingerprint(digest)
        return ref_code, submitted_at, "delivered", "crm_webhook"

    if settings.database_configured:
        try:
            insert_enquiry(
                reference_id=ref_code,
                kind=kind,
                subject=subject,
                payload=payload,
                dedup_hash=digest,
                delivery_channel="neon_postgres",
            )
        except Exception as exc:
            raise DeliveryFailedError(
                "Unable to save enquiry to the configured Neon PostgreSQL database."
            ) from exc

        _record_fingerprint(digest)
        return ref_code, submitted_at, "stored", "neon_postgres"

    if settings.local_file_storage_configured and settings.submission_store_path:
        try:
            store_path = Path(settings.submission_store_path)
            store_path.parent.mkdir(parents=True, exist_ok=True)
            with store_path.open("a", encoding="utf-8") as handle:
                handle.write(json.dumps(envelope, ensure_ascii=False) + "\n")
        except OSError as exc:
            raise DeliveryFailedError(
                "Unable to persist enquiry to the configured local storage path."
            ) from exc

        _record_fingerprint(digest)
        return ref_code, submitted_at, "stored", "durable_file_store"

    raise DeliveryNotConfiguredError("No valid enquiry destination is configured.")
