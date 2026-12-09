from typing import Optional
from fastapi import APIRouter, Query
from app.services.compliance_service import list_compliance_items

router = APIRouter(tags=["Compliance"])


@router.get("/compliance")
def get_compliance_calendar(
    category: Optional[str] = Query(default=None, description="Filter by GST, Income Tax, TDS, or MCA / ROC"),
    frequency: Optional[str] = Query(default=None, description="Filter by Monthly, Quarterly, Half-Yearly, or Annual"),
    search: Optional[str] = Query(default=None, description="Search filing title, authority, period, or taxpayer category"),
    sort: str = Query(default="asc", pattern="^(asc|desc)$"),
    scope: str = Query(
        default="confirmed",
        pattern="^(confirmed|provisional|all)$",
        description="confirmed returns only CA-verified due dates; provisional returns unverified reference dates",
    ),
) -> dict:
    records, confirmed_total, provisional_total = list_compliance_items(
        category=category,
        frequency=frequency,
        search=search,
        sort_order=sort,
        scope=scope,
    )
    return {
        "status": "ok",
        "data": records,
        "meta": {
            "scope": scope,
            "total": len(records),
            "confirmedTotal": confirmed_total,
            "provisionalTotal": provisional_total,
            "disclaimer": (
                "Only entries marked Verified have been confirmed by a qualified professional. "
                "Provisional entries are general recurring reference dates pending review against current CBDT, CBIC, and MCA notifications."
            ),
        },
    }
