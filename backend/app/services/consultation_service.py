from datetime import datetime, timezone
from uuid import uuid4
from app.schemas.consultations import ConsultationConfirmation, ConsultationRequest


def submit_demo_consultation(payload: ConsultationRequest) -> ConsultationConfirmation:
    ref_code = f"AUR-INQ-{uuid4().hex[:6].upper()}"
    submitted_at = datetime.now(timezone.utc).isoformat()
    return ConsultationConfirmation(
        reference_id=ref_code,
        submitted_at=submitted_at,
        consultation_type=payload.consultation_type,
        preferred_date=payload.preferred_date.isoformat(),
        preferred_time=payload.preferred_time,
        office_preference=payload.office_preference,
        demo_mode=True,
        message=(
            f"Inquiry reference {ref_code} recorded for {payload.full_name}. "
            "Formal scheduling confirmation will follow upon partner office review."
        ),
        disclaimer=(
            "Online consultation inquiries are validated for scheduling review and do not "
            "establish a client-practitioner engagement."
        ),
    )
