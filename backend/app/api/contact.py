from fastapi import APIRouter
from app.schemas.contact import ContactEnquiryRequest
from app.services.contact_service import record_contact_enquiry

router = APIRouter(tags=["Contact"])


@router.post("/contact")
def submit_contact_enquiry(payload: ContactEnquiryRequest) -> dict:
    confirmation = record_contact_enquiry(payload)
    return {
        "status": "ok",
        "data": confirmation.model_dump(),
        "meta": {"accepted": True},
    }
