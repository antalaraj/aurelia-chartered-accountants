from datetime import datetime, timezone
from fastapi import APIRouter
from app.config import get_settings
from app.services.db_service import ping_database

router = APIRouter(tags=["Health"])


@router.get("/health")
def health_check() -> dict:
    settings = get_settings()
    db_configured = settings.database_configured
    db_connected = ping_database() if db_configured else False
    return {
        "status": "ok",
        "data": {
            "service": settings.app_name,
            "version": settings.app_version,
            "environment": settings.effective_environment,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "databaseConfigured": db_configured,
            "databaseConnected": db_connected,
            "enquiryDeliveryConfigured": settings.enquiry_delivery_configured,
            "rateLimitingScope": (
                "per-instance-in-memory (serverless)"
                if settings.is_serverless
                else "in-memory"
            ),
            "apiDocsExposed": settings.expose_api_docs,
        },
    }
