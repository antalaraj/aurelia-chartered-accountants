from typing import Optional
from fastapi import APIRouter, Query
from app.services.compliance_service import list_compliance_items

router = APIRouter(tags=["Compliance"])


@router.get("/compliance")
def get_compliance_calendar(
    category: Optional[str] = Query(default=None, description="Filter by GST, Income Tax, TDS, or MCA / ROC"),
    status: Optional[str] = Query(default=None, description="Filter by status"),
    search: Optional[str] = Query(default=None, description="Search filing name, period, or entity"),
    sort: str = Query(default="asc", pattern="^(asc|desc)$"),
) -> dict:
    records = list_compliance_items(
        category=category,
        status=status,
        search=search,
        sort_order=sort,
    )
    return {
        "status": "ok",
        "data": records,
        "meta": {
            "demo": True,
            "total": len(records),
            "disclaimer": "Illustrative demonstration dates — verify applicable statutory notifications.",
        },
    }
