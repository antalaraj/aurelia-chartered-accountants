from typing import Any, Dict, List, Optional, Tuple
from app.services.data_store import load_json_data


def list_compliance_items(
    category: Optional[str] = None,
    frequency: Optional[str] = None,
    search: Optional[str] = None,
    sort_order: str = "asc",
    scope: str = "confirmed",
) -> Tuple[List[Dict[str, Any]], int, int]:
    all_items: List[Dict[str, Any]] = list(load_json_data("compliance.json"))
    confirmed_items = [item for item in all_items if item.get("verificationStatus") == "Verified"]
    provisional_items = [item for item in all_items if item.get("verificationStatus") != "Verified"]

    if scope == "confirmed":
        items = list(confirmed_items)
    elif scope == "provisional":
        items = list(provisional_items)
    else:
        items = list(all_items)

    if category and category.lower() != "all":
        cat_lower = category.strip().lower()
        items = [item for item in items if item["category"].lower() == cat_lower]

    if frequency and frequency.lower() != "all":
        freq_lower = frequency.strip().lower()
        items = [item for item in items if item["frequency"].lower() == freq_lower]

    if search and search.strip():
        q = search.strip().lower()
        items = [
            item
            for item in items
            if q in item["title"].lower()
            or q in item["authority"].lower()
            or q in item["category"].lower()
            or q in item["applicableTaxpayerCategory"].lower()
            or q in item["reportingPeriod"].lower()
            or q in item["displayDate"].lower()
        ]

    reverse = sort_order.lower() == "desc"
    items.sort(key=lambda item: item["dueDate"], reverse=reverse)
    return items, len(confirmed_items), len(provisional_items)
