from datetime import datetime, timezone
from uuid import uuid4
from app.schemas.contact import ContactEnquiryConfirmation, ContactEnquiryRequest


def record_contact_enquiry(payload: ContactEnquiryRequest) -> ContactEnquiryConfirmation:
    ref_code = f"AUR-CNT-{uuid4().hex[:6].upper()}"
    return ContactEnquiryConfirmation(
        reference_id=ref_code,
        submitted_at=datetime.now(timezone.utc).isoformat(),
        name=payload.name,
        service_of_interest=payload.service_of_interest,
        status="accepted",
        message=(
            f"Thank you, {payload.name}. Your enquiry regarding {payload.service_of_interest} "
            f"has been recorded under reference {ref_code}."
        ),
    )
