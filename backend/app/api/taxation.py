from fastapi import APIRouter
from app.schemas.taxation import TaxEstimateRequest
from app.services.tax_service import estimate_tax

router = APIRouter(tags=["Taxation"])


@router.post("/tax/estimate")
def calculate_tax_estimate(payload: TaxEstimateRequest) -> dict:
    result = estimate_tax(payload)
    return {
        "status": "ok",
        "data": result.model_dump(),
        "meta": {
            "demo": True,
            "financialYear": result.financial_year,
        },
    }
