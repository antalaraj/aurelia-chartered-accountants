from datetime import datetime, timezone
from fastapi import APIRouter
from app.config import get_settings

router = APIRouter(tags=["Health"])


@router.get("/health")
def health_check() -> dict:
    settings = get_settings()
    return {
        "status": "ok",
        "data": {
            "service": settings.app_name,
            "version": settings.app_version,
            "environment": settings.effective_environment,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "enquiryDeliveryConfigured": settings.enquiry_delivery_configured,
            "rateLimitingScope": (
                "per-instance-in-memory (serverless)"
                if settings.is_serverless
                else "in-memory"
            ),
            "apiDocsExposed": settings.expose_api_docs,
        },
    }
