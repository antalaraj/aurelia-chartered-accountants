from typing import Optional
from pydantic import BaseModel, Field


class WorkspaceTaskPatchRequest(BaseModel):
    completed: bool
    status: Optional[str] = Field(default=None, max_length=80)
