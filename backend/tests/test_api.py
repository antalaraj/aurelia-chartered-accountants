from unittest.mock import MagicMock, patch
from fastapi.testclient import TestClient
import pytest

from app.config import get_settings
from app.main import app
from app.services.delivery_service import reset_submission_guards

client = TestClient(app)


@pytest.fixture(autouse=True)
def isolate_env_settings(monkeypatch):
    """Ensure local backend/.env secrets or overrides do not leak into unit tests."""
    monkeypatch.setenv("ENVIRONMENT", "")
    monkeypatch.setenv("FRONTEND_ORIGIN", "")
    monkeypatch.setenv("DATABASE_URL", "")
    monkeypatch.setenv("RESEND_API_KEY", "")
    monkeypatch.setenv("CONTACT_RECIPIENT_EMAIL", "")
    monkeypatch.setenv("CRM_WEBHOOK_URL", "")
    monkeypatch.setenv("ENABLE_LOCAL_FILE_STORAGE", "false")
    get_settings.cache_clear()
    yield
    get_settings.cache_clear()


def test_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert "enquiryDeliveryConfigured" in body["data"]


def test_firm_config_endpoint_has_no_unverified_placeholders():
    response = client.get("/api/firm-config")
    assert response.status_code == 200
    data = response.json()["data"]
    assert data["firmName"] == "Aurelia & Co."
    assert data["leadershipPublished"] is False
    assert len(data["offices"]) == 3


def test_practice_areas_endpoint():
    response = client.get("/api/practice-areas")
    assert response.status_code == 200
    assert len(response.json()["data"]) == 4


def test_compliance_filter_and_search():
    # Default confirmed scope must exclude provisional/unverified deadlines
    confirmed_res = client.get("/api/compliance")
    assert confirmed_res.status_code == 200
    assert confirmed_res.json()["data"] == []
    assert confirmed_res.json()["meta"]["confirmedTotal"] == 0
    assert confirmed_res.json()["meta"]["provisionalTotal"] == 8

    # Provisional scope returns categorised recurring statutory rules pending CA verification
    response = client.get(
        "/api/compliance",
        params={"scope": "provisional", "category": "GST", "sort": "asc"},
    )
    assert response.status_code == 200
    items = response.json()["data"]
    assert len(items) == 2
    assert all(item["category"] == "GST" for item in items)
    assert all(item["verificationStatus"] != "Verified" for item in items)


def test_partners_endpoint_hides_unverified_profiles():
    response = client.get("/api/partners")
    assert response.status_code == 200
    body = response.json()
    assert body["data"] == []
    assert body["meta"]["leadershipPublished"] is False


def test_insights_endpoint():
    response = client.get("/api/insights", params={"category": "Taxation"})
    assert response.status_code == 200
    assert len(response.json()["data"]) >= 1


def test_tax_estimate_endpoint():
    response = client.post(
        "/api/tax/estimate",
        json={
            "gross_income": 2_400_000,
            "old_regime_deductions": 250_000,
            "is_salaried": True,
            "residential_status": "resident",
            "age_category": "below_60",
            "other_taxable_adjustments": 0,
        },
    )
    assert response.status_code == 200
    data = response.json()["data"]
    assert data["financial_year"] == "FY 2026–27"
    assert data["new_regime"]["total_annual_tax"] > 0
    assert data["old_regime"]["total_annual_tax"] > 0


def test_workspace_overview_and_patch():
    overview = client.get("/api/workspace/overview")
    assert overview.status_code == 200
    assert "Standard Corporate Engagement Workflow" in overview.json()["data"]["clientName"]

    tasks_res = client.get("/api/workspace/tasks")
    assert tasks_res.status_code == 200
    first_task = tasks_res.json()["data"][0]
    toggled = not first_task["completed"]
    patch_res = client.patch(
        f"/api/workspace/tasks/{first_task['id']}",
        json={"completed": toggled},
    )
    assert patch_res.status_code == 200
    assert patch_res.json()["data"]["completed"] == toggled
    # Restore initial state
    client.patch(
        f"/api/workspace/tasks/{first_task['id']}",
        json={"completed": first_task["completed"]},
    )


def test_contact_returns_503_when_no_delivery_configured():
    reset_submission_guards()
    res = client.post(
        "/api/contact",
        json={
            "name": "Priya Menon",
            "organisation": "Industrial Corp",
            "email": "priya@company.in",
            "contact_number": "+91 98200 00000",
            "service_of_interest": "Audit & Assurance",
            "message": "Requesting an initial conversation regarding FY 2026-27 statutory audit scope.",
        },
    )
    assert res.status_code == 503
    assert res.json()["error"]["code"] == "delivery_not_configured"


def test_consultation_returns_503_when_no_delivery_configured():
    reset_submission_guards()
    res = client.post(
        "/api/consultations",
        json={
            "full_name": "Meera Nair",
            "email": "meera@company.in",
            "consultation_type": "Audit & Assurance Briefing",
            "preferred_date": "2026-12-22",
            "preferred_time": "10:30 IST",
            "office_preference": "Virtual Briefing",
        },
    )
    assert res.status_code == 503
    assert res.json()["error"]["code"] == "delivery_not_configured"


def test_contact_honeypot_rejected():
    res = client.post(
        "/api/contact",
        json={
            "name": "Bot User",
            "email": "bot@company.in",
            "contact_number": "+91 98200 00000",
            "service_of_interest": "Audit & Assurance",
            "message": "Automated spam message with hidden field populated.",
            "website": "https://spam.example",
        },
    )
    assert res.status_code == 422


def test_contact_delivery_with_mocked_resend_and_duplicate_protection(monkeypatch):
    reset_submission_guards()
    monkeypatch.setenv("RESEND_API_KEY", "test_resend_key_not_real")
    monkeypatch.setenv("CONTACT_RECIPIENT_EMAIL", "enquiries@aurelia-internal-test.in")
    get_settings.cache_clear()

    try:
        mock_response = MagicMock()
        mock_response.status_code = 200
        with patch("app.services.delivery_service.httpx.post", return_value=mock_response) as mock_post:
            payload = {
                "name": "Priya Menon",
                "organisation": "Industrial Corp",
                "email": "priya@company.in",
                "contact_number": "+91 98200 00000",
                "service_of_interest": "Audit & Assurance",
                "message": "Requesting an initial conversation regarding FY 2026-27 statutory audit scope.",
            }
            first = client.post("/api/contact", json=payload)
            assert first.status_code == 200
            data = first.json()["data"]
            assert data["status"] == "delivered"
            assert data["delivery_channel"] == "email"
            assert data["reference_id"].startswith("AUR-CNT-")
            assert mock_post.call_count == 1

            # Immediate duplicate submission should be rejected with 409
            dup = client.post("/api/contact", json=payload)
            assert dup.status_code == 409
            assert dup.json()["error"]["code"] == "duplicate_submission"
    finally:
        monkeypatch.delenv("RESEND_API_KEY", raising=False)
        monkeypatch.delenv("CONTACT_RECIPIENT_EMAIL", raising=False)
        get_settings.cache_clear()
        reset_submission_guards()


def test_contact_returns_502_when_external_provider_fails(monkeypatch):
    reset_submission_guards()
    monkeypatch.setenv("CRM_WEBHOOK_URL", "https://crm.internal-test.invalid/intake")
    get_settings.cache_clear()

    try:
        mock_response = MagicMock()
        mock_response.status_code = 500
        with patch("app.services.delivery_service.httpx.post", return_value=mock_response):
            res = client.post(
                "/api/contact",
                json={
                    "name": "Karan Mehta",
                    "email": "karan@company.in",
                    "contact_number": "+91 98200 22222",
                    "service_of_interest": "Direct & Indirect Tax",
                    "message": "Enquiring about FY 2026-27 corporate tax advisory scope.",
                },
            )
            assert res.status_code == 502
            assert res.json()["error"]["code"] == "delivery_failed"
    finally:
        monkeypatch.delenv("CRM_WEBHOOK_URL", raising=False)
        get_settings.cache_clear()
        reset_submission_guards()


def test_durable_file_store_reports_storage_not_email_delivery(monkeypatch, tmp_path):
    reset_submission_guards()
    store_file = tmp_path / "enquiries.jsonl"
    monkeypatch.setenv("ENABLE_LOCAL_FILE_STORAGE", "true")
    monkeypatch.setenv("SUBMISSION_STORE_PATH", str(store_file))
    get_settings.cache_clear()

    try:
        res = client.post(
            "/api/contact",
            json={
                "name": "Aditi Kulkarni",
                "email": "aditi@company.in",
                "contact_number": "+91 98200 33333",
                "service_of_interest": "Corporate & FEMA",
                "message": "Requesting secretarial compliance checklist information.",
            },
        )
        assert res.status_code == 200
        data = res.json()["data"]
        assert data["status"] == "stored"
        assert data["delivery_channel"] == "durable_file_store"
        assert "intake store" in data["message"].lower()
        assert "delivered" not in data["message"].lower()
        assert store_file.exists()
    finally:
        monkeypatch.delenv("ENABLE_LOCAL_FILE_STORAGE", raising=False)
        monkeypatch.delenv("SUBMISSION_STORE_PATH", raising=False)
        get_settings.cache_clear()
        reset_submission_guards()


def test_neon_postgres_stores_enquiry_and_reports_storage_not_email_delivery(monkeypatch):
    reset_submission_guards()
    monkeypatch.setenv("DATABASE_URL", "postgresql://user:pass@ep-test.neon.tech/neondb?sslmode=require")
    get_settings.cache_clear()

    try:
        with (
            patch("app.services.delivery_service.has_recent_duplicate_enquiry", return_value=False),
            patch("app.services.delivery_service.insert_enquiry") as mock_insert,
        ):
            res = client.post(
                "/api/contact",
                json={
                    "name": "Siddharth Rao",
                    "email": "siddharth@company.in",
                    "contact_number": "+91 98200 44444",
                    "service_of_interest": "Audit & Assurance",
                    "message": "Enquiring about FY 2026-27 statutory audit timelines.",
                },
            )
            assert res.status_code == 200
            data = res.json()["data"]
            assert data["status"] == "stored"
            assert data["delivery_channel"] == "neon_postgres"
            assert "neon postgresql" in data["message"].lower()
            assert "not dispatched" in data["message"].lower()
            assert mock_insert.call_count == 1
    finally:
        monkeypatch.setenv("DATABASE_URL", "")
        get_settings.cache_clear()
        reset_submission_guards()


def test_production_settings_hide_docs_and_exclude_localhost_cors(monkeypatch):
    monkeypatch.setenv("VERCEL", "1")
    monkeypatch.setenv("VERCEL_ENV", "production")
    get_settings.cache_clear()
    try:
        s = get_settings()
        assert s.is_production is True
        assert s.expose_api_docs is False
        assert "https://aurelia-chartered-accountants.vercel.app" in s.allowed_origins
        assert not any("localhost" in origin for origin in s.allowed_origins)
    finally:
        monkeypatch.delenv("VERCEL", raising=False)
        monkeypatch.delenv("VERCEL_ENV", raising=False)
        get_settings.cache_clear()
