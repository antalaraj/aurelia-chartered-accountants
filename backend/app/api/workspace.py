from fastapi import APIRouter, HTTPException
from app.schemas.workspace import WorkspaceTaskPatchRequest
from app.services.workspace_service import workspace_service

router = APIRouter(tags=["Client Workspace Demo"])


@router.get("/workspace/overview")
def get_workspace_overview() -> dict:
    return {
        "status": "ok",
        "data": workspace_service.get_overview(),
        "meta": {
            "demo": True,
            "persistence": "in-memory",
        },
    }


@router.get("/workspace/tasks")
def get_workspace_tasks() -> dict:
    tasks = workspace_service.get_tasks()
    return {
        "status": "ok",
        "data": tasks,
        "meta": {
            "demo": True,
            "total": len(tasks),
            "persistence": "in-memory",
        },
    }


@router.patch("/workspace/tasks/{task_id}")
def patch_workspace_task(task_id: str, payload: WorkspaceTaskPatchRequest) -> dict:
    updated = workspace_service.update_task(
        task_id=task_id,
        completed=payload.completed,
        status=payload.status,
    )
    if updated is None:
        raise HTTPException(status_code=404, detail="Workspace task not found.")
    return {
        "status": "ok",
        "data": updated,
        "meta": {
            "demo": True,
            "persistence": "in-memory",
            "overview": workspace_service.get_overview(),
        },
    }
