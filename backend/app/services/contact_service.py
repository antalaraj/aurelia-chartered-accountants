from app.schemas.contact import ContactEnquiryConfirmation, ContactEnquiryRequest
from app.services.delivery_service import dispatch_enquiry


def record_contact_enquiry(
    payload: ContactEnquiryRequest,
    client_ip: str = "unknown",
) -> ContactEnquiryConfirmation:
    dedup_key = "|".join(
        [
            payload.email.strip().lower(),
            payload.service_of_interest,
            payload.message.strip().lower(),
        ]
    )
    ref_code, submitted_at, status, channel = dispatch_enquiry(
        kind="contact_enquiry",
        prefix="AUR-CNT",
        client_ip=client_ip,
        subject=f"Website Enquiry — {payload.service_of_interest}",
        dedup_key=dedup_key,
        payload={
            "name": payload.name,
            "organisation": payload.organisation,
            "email": payload.email,
            "contact_number": payload.contact_number,
            "service_of_interest": payload.service_of_interest,
            "message": payload.message,
        },
    )

    return ContactEnquiryConfirmation(
        reference_id=ref_code,
        submitted_at=submitted_at,
        service_of_interest=payload.service_of_interest,
        status=status,  # type: ignore[arg-type]
        delivery_channel=channel,
        message=(
            f"Thank you. Your enquiry regarding {payload.service_of_interest} has been "
            f"received under reference {ref_code}."
        ),
    )
