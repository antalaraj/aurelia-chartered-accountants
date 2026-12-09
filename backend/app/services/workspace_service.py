import copy
from typing import Any, Dict, List, Optional
from app.services.data_store import load_json_data


class WorkspaceService:
    """In-memory demonstration workspace state backed by JSON seed data."""

    def __init__(self) -> None:
        seed = load_json_data("workspace.json")
        self._overview: Dict[str, Any] = copy.deepcopy(seed["overview"])
        self._tasks: List[Dict[str, Any]] = copy.deepcopy(seed["tasks"])

    def _compute_trackers(self) -> List[Dict[str, Any]]:
        trackers = []
        for tracker in self._overview["trackers"]:
            key = tracker["id"]
            related = [t for t in self._tasks if t["trackerKey"] == key]
            if related:
                done_count = sum(1 for t in related if t["completed"])
                ratio = done_count / len(related)
                # Blend baseline filing readiness with checklist completion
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
        completed_count = sum(1 for t in self._tasks if t["completed"])
        return {
            **self._overview,
            "trackers": self._compute_trackers(),
            "completedChecklistCount": completed_count,
            "totalChecklistCount": len(self._tasks),
            "pendingChecklistCount": len(self._tasks) - completed_count,
            "persistenceMode": "in-memory-demo",
        }

    def get_tasks(self) -> List[Dict[str, Any]]:
        return copy.deepcopy(self._tasks)

    def update_task(
        self,
        task_id: str,
        completed: bool,
        status: Optional[str] = None,
    ) -> Optional[Dict[str, Any]]:
        for task in self._tasks:
            if task["id"] == task_id:
                task["completed"] = completed
                if status:
                    task["status"] = status
                else:
                    task["status"] = "Marked Ready (Preview)" if completed else "Standard Requirement"
                return copy.deepcopy(task)
        return None


workspace_service = WorkspaceService()
