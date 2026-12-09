from typing import Any, Dict, Generic, Optional, TypeVar
from pydantic import BaseModel

T = TypeVar("T")


class ApiMeta(BaseModel):
    demo: bool = True
    disclaimer: Optional[str] = None
    total: Optional[int] = None


class ApiResponse(BaseModel, Generic[T]):
    status: str = "ok"
    data: T
    meta: Dict[str, Any] = {}
