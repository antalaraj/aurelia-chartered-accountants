from fastapi import APIRouter, Request
from app.schemas.consultations import ConsultationRequest
from app.services.consultation_service import submit_consultation_request

router = APIRouter(tags=["Consultations"])


@router.post("/consultations")
def create_consultation_request(payload: ConsultationRequest, request: Request) -> dict:
    client_ip = request.client.host if request.client else "unknown"
    confirmation = submit_consultation_request(payload, client_ip=client_ip)
    return {
        "status": "ok",
        "data": confirmation.model_dump(),
        "meta": {"delivered": True},
    }
