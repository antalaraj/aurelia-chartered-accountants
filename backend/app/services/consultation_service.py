from datetime import datetime, timezone
from uuid import uuid4
from app.schemas.consultations import ConsultationConfirmation, ConsultationRequest


def submit_demo_consultation(payload: ConsultationRequest) -> ConsultationConfirmation:
    ref_code = f"AUR-DEMO-{uuid4().hex[:6].upper()}"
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
            f"Demo request {ref_code} validated for {payload.full_name}. "
            "No real email was dispatched and no live calendar appointment has been booked."
        ),
        disclaimer=(
            "Demonstration submission only. Request payloads are not persisted to a database "
            "and do not establish a client-practitioner engagement."
        ),
    )
