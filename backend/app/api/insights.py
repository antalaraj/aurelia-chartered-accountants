from typing import Optional
from fastapi import APIRouter, Query
from app.services.data_store import load_json_data

router = APIRouter(tags=["Insights"])


@router.get("/insights")
def get_insights(
    category: Optional[str] = Query(default=None),
    search: Optional[str] = Query(default=None),
) -> dict:
    records = list(load_json_data("insights.json"))
    if category and category.lower() != "all":
        cat_lower = category.strip().lower()
        records = [r for r in records if r["category"].lower() == cat_lower]
    if search and search.strip():
        q = search.strip().lower()
        records = [
            r
            for r in records
            if q in r["title"].lower() or q in r["summary"].lower() or q in r["category"].lower()
        ]
    return {
        "status": "ok",
        "data": records,
        "meta": {
            "demo": True,
            "total": len(records),
            "disclaimer": "Editorial briefings for general informational reference only.",
        },
    }
