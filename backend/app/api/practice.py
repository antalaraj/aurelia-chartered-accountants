from fastapi import APIRouter, HTTPException
from app.services.data_store import load_json_data

router = APIRouter(tags=["Practice Areas"])


@router.get("/practice-areas")
def get_practice_areas() -> dict:
    records = load_json_data("practice_areas.json")
    return {
        "status": "ok",
        "data": records,
        "meta": {
            "demo": True,
            "total": len(records),
            "disclaimer": "Illustrative practice descriptions for demonstration only.",
        },
    }


@router.get("/practice-areas/{practice_id}")
def get_practice_area_detail(practice_id: str) -> dict:
    records = load_json_data("practice_areas.json")
    for item in records:
        if item["id"] == practice_id:
            return {
                "status": "ok",
                "data": item,
                "meta": {"demo": True},
            }
    raise HTTPException(status_code=404, detail="Practice area not found.")
