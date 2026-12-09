from fastapi import APIRouter
from app.config import get_settings
from app.services.data_store import load_json_data

router = APIRouter(tags=["Firm Configuration"])


@router.get("/firm-config")
def get_firm_config() -> dict:
    settings = get_settings()
    config = load_json_data("firm_config.json")
    return {
        "status": "ok",
        "data": {
            **config,
            "enquiryDeliveryConfigured": settings.enquiry_delivery_configured,
        },
        "meta": {"verifiedDetailsOnly": True},
    }
