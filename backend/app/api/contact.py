from fastapi import APIRouter, Request
from app.config import get_settings
from app.schemas.contact import ContactEnquiryRequest
from app.services.contact_service import record_contact_enquiry

router = APIRouter(tags=["Contact"])


@router.get("/contact/status")
def get_contact_delivery_status() -> dict:
    settings = get_settings()
    return {
        "status": "ok",
        "data": {
            "configured": settings.enquiry_delivery_configured,
            "emailEnabled": settings.email_delivery_configured,
            "crmEnabled": settings.crm_delivery_configured,
            "durableStorageEnabled": settings.local_file_storage_configured,
        },
    }


@router.post("/contact")
def submit_contact_enquiry(payload: ContactEnquiryRequest, request: Request) -> dict:
    client_ip = request.client.host if request.client else "unknown"
    confirmation = record_contact_enquiry(payload, client_ip=client_ip)
    return {
        "status": "ok",
        "data": confirmation.model_dump(),
        "meta": {"delivered": True},
    }
