from fastapi import APIRouter
from app.services.data_store import load_json_data

router = APIRouter(tags=["Partners"])


@router.get("/partners")
def get_partners() -> dict:
    firm_config = load_json_data("firm_config.json")
    published = bool(firm_config.get("leadershipPublished", False))
    records = load_json_data("partners.json") if published else []
    verified_records = [r for r in records if r.get("verified") is True]

    return {
        "status": "ok",
        "data": verified_records,
        "meta": {
            "leadershipPublished": published and len(verified_records) > 0,
            "total": len(verified_records),
            "note": firm_config.get("leadershipGovernanceNote", ""),
        },
    }
