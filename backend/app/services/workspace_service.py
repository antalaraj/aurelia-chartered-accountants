import copy
from typing import Any, Dict, List, Optional

from app.config import get_settings
from app.services.data_store import load_json_data
from app.services.db_service import list_workspace_tasks_db, update_workspace_task_db


class WorkspaceService:
    """Workspace readiness checklist service backed by Neon PostgreSQL when configured,
    with in-memory JSON fallback for offline or unconfigured environments."""

    def __init__(self) -> None:
        seed = load_json_data("workspace.json")
        self._overview: Dict[str, Any] = copy.deepcopy(seed["overview"])
        self._seed_tasks: List[Dict[str, Any]] = copy.deepcopy(seed["tasks"])
        self._tasks: List[Dict[str, Any]] = copy.deepcopy(seed["tasks"])

    def _active_tasks_and_mode(self) -> tuple[List[Dict[str, Any]], str]:
        settings = get_settings()
        if settings.database_configured:
            try:
                tasks = list_workspace_tasks_db(self._seed_tasks)
                return tasks, "neon-postgres"
            except Exception:
                pass
        return copy.deepcopy(self._tasks), "in-memory-preview"

    def _compute_trackers(self, tasks: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        trackers = []
        for tracker in self._overview["trackers"]:
            key = tracker["id"]
            related = [t for t in tasks if t["trackerKey"] == key]
            if related:
                done_count = sum(1 for t in related if t["completed"])
                ratio = done_count / len(related)
                computed = round(tracker["baseProgress"] * 0.55 + ratio * 100 * 0.45)
            else:
                computed = tracker["baseProgress"]
            trackers.append(
                {
                    "id": key,
                    "label": tracker["label"],
                    "period": tracker["period"],
                    "progress": min(100, max(0, computed)),
                    "completedTasks": sum(1 for t in related if t["completed"]),
                    "totalTasks": len(related),
                }
            )
        return trackers

    def get_overview(self) -> Dict[str, Any]:
        tasks, persistence_mode = self._active_tasks_and_mode()
        completed_count = sum(1 for t in tasks if t["completed"])
        overview = {
            **self._overview,
            "trackers": self._compute_trackers(tasks),
            "completedChecklistCount": completed_count,
            "totalChecklistCount": len(tasks),
            "pendingChecklistCount": len(tasks) - completed_count,
            "persistenceMode": persistence_mode,
        }
        if persistence_mode == "neon-postgres":
            overview["engagementStatus"] = (
                "Checklist Persisted via Neon PostgreSQL (Unauthenticated Preview)"
            )
        return overview

    def get_tasks(self) -> List[Dict[str, Any]]:
        tasks, _ = self._active_tasks_and_mode()
        return tasks

    def update_task(
        self,
        task_id: str,
        completed: bool,
        status: Optional[str] = None,
    ) -> Optional[Dict[str, Any]]:
        status_label = status or ("Marked Ready (Preview)" if completed else "Standard Requirement")
        settings = get_settings()
        if settings.database_configured:
            try:
                updated = update_workspace_task_db(
                    task_id=task_id,
                    completed=completed,
                    status_label=status_label,
                    seed_tasks=self._seed_tasks,
                )
                if updated is not None:
                    return updated
            except Exception:
                pass

        for task in self._tasks:
            if task["id"] == task_id:
                task["completed"] = completed
                task["status"] = status_label
                return copy.deepcopy(task)
        return None


workspace_service = WorkspaceService()
