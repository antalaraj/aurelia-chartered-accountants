from typing import Any, Dict, List, Optional
from app.services.data_store import load_json_data


def list_compliance_items(
    category: Optional[str] = None,
    status: Optional[str] = None,
    search: Optional[str] = None,
    sort_order: str = "asc",
) -> List[Dict[str, Any]]:
    items: List[Dict[str, Any]] = list(load_json_data("compliance.json"))

    if category and category.lower() != "all":
        cat_lower = category.strip().lower()
        items = [item for item in items if item["category"].lower() == cat_lower]

    if status and status.lower() != "all":
        status_lower = status.strip().lower()
        items = [item for item in items if item["status"].lower() == status_lower]

    if search and search.strip():
        q = search.strip().lower()
        items = [
            item
            for item in items
            if q in item["filingName"].lower()
            or q in item["category"].lower()
            or q in item["applicableEntity"].lower()
            or q in item["filingPeriod"].lower()
            or q in item["displayDate"].lower()
        ]

    reverse = sort_order.lower() == "desc"
    items.sort(key=lambda item: item["dueDate"], reverse=reverse)
    return items
