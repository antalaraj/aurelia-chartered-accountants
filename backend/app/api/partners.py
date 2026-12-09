from fastapi import APIRouter
from app.services.data_store import load_json_data

router = APIRouter(tags=["Partners"])


@router.get("/partners")
def get_partners() -> dict:
    records = load_json_data("partners.json")
    return {
        "status": "ok",
        "data": records,
        "meta": {
            "demo": True,
            "total": len(records),
            "disclaimer": "Sample demonstration leadership profiles — not independently verified credentials.",
        },
    }
