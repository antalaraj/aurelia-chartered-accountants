from fastapi import APIRouter
from app.schemas.consultations import ConsultationRequest
from app.services.consultation_service import submit_demo_consultation

router = APIRouter(tags=["Consultations"])


@router.post("/consultations")
def create_demo_consultation(payload: ConsultationRequest) -> dict:
    confirmation = submit_demo_consultation(payload)
    return {
        "status": "ok",
        "data": confirmation.model_dump(),
        "meta": {
            "demo": True,
            "emailSent": False,
        },
    }
