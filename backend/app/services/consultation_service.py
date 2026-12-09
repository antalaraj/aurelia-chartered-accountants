from app.schemas.consultations import ConsultationConfirmation, ConsultationRequest
from app.services.delivery_service import dispatch_enquiry


def submit_consultation_request(
    payload: ConsultationRequest,
    client_ip: str = "unknown",
) -> ConsultationConfirmation:
    dedup_key = "|".join(
        [
            payload.email.strip().lower(),
            payload.consultation_type,
            payload.preferred_date.isoformat(),
            payload.preferred_time,
        ]
    )
    ref_code, submitted_at, status, channel = dispatch_enquiry(
        kind="consultation_request",
        prefix="AUR-INQ",
        client_ip=client_ip,
        subject=f"Consultation Request — {payload.consultation_type}",
        dedup_key=dedup_key,
        payload={
            "full_name": payload.full_name,
            "organization": payload.organization,
            "email": payload.email,
            "consultation_type": payload.consultation_type,
            "preferred_date": payload.preferred_date.isoformat(),
            "preferred_time": payload.preferred_time,
            "office_preference": payload.office_preference,
            "notes": payload.notes,
        },
    )

    if channel == "neon_postgres":
        msg = (
            f"Your consultation request ({ref_code}) has been saved in the Neon PostgreSQL "
            "database for partner review. External email was not dispatched."
        )
    elif channel == "durable_file_store":
        msg = (
            f"Your consultation request ({ref_code}) has been saved in the configured intake store "
            "for partner office review. External email was not dispatched."
        )
    else:
        msg = (
            f"Your consultation request ({ref_code}) has been delivered. "
            "Formal scheduling confirmation will follow upon partner office review."
        )

    return ConsultationConfirmation(
        reference_id=ref_code,
        submitted_at=submitted_at,
        consultation_type=payload.consultation_type,
        preferred_date=payload.preferred_date.isoformat(),
        preferred_time=payload.preferred_time,
        office_preference=payload.office_preference,
        status=status,  # type: ignore[arg-type]
        delivery_channel=channel,
        message=msg,
        disclaimer=(
            "Submitting an online consultation request does not establish a "
            "client-practitioner engagement or professional mandate."
        ),
    )
