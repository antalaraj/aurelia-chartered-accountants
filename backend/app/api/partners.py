from fastapi import APIRouter
from app.services.data_store import load_json_data

router = APIRouter(tags=["Partners"])

_INTERNAL_KEYS = {"verified", "authorised", "isSampleProfile"}


@router.get("/partners")
def get_partners() -> dict:
    firm_config = load_json_data("firm_config.json")
    published = bool(firm_config.get("leadershipPublished", False))
    records = load_json_data("partners.json") if published else []
    authorised_records = [
        {k: v for k, v in r.items() if k not in _INTERNAL_KEYS}
        for r in records
        if r.get("verified") is True and r.get("authorised") is True
    ]

    return {
        "status": "ok",
        "data": authorised_records,
        "meta": {
            "leadershipPublished": published and len(authorised_records) > 0,
            "total": len(authorised_records),
            "note": firm_config.get("leadershipGovernanceNote", ""),
        },
    }
