import json
from functools import lru_cache
from pathlib import Path
from typing import Any

DATA_DIR = Path(__file__).resolve().parent.parent / "data"


@lru_cache
def load_json_data(filename: str) -> Any:
    """Load demonstration JSON records from backend/app/data.

    Kept behind a service boundary so JSON storage can be replaced by a
    database repository without changing API route handlers.
    """
    file_path = DATA_DIR / filename
    with file_path.open("r", encoding="utf-8") as handle:
        return json.load(handle)
