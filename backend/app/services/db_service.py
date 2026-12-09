import json
from typing import Any, Dict, List, Optional

import psycopg
from psycopg.rows import dict_row

from app.config import get_settings

_schema_initialized = False


def get_db_connection() -> psycopg.Connection[Any]:
    settings = get_settings()
    if not settings.database_configured or not settings.database_url:
        raise RuntimeError("DATABASE_URL is not configured.")
    return psycopg.connect(settings.database_url.strip(), connect_timeout=6)


def ensure_schema(conn: Optional[psycopg.Connection[Any]] = None) -> None:
    global _schema_initialized
    if _schema_initialized:
        return

    owns_conn = conn is None
    connection = conn or get_db_connection()
    try:
        with connection.cursor() as cur:
            cur.execute(
                """
                CREATE TABLE IF NOT EXISTS enquiries (
                    reference_id TEXT PRIMARY KEY,
                    kind TEXT NOT NULL,
                    subject TEXT NOT NULL,
                    payload JSONB NOT NULL,
                    dedup_hash TEXT NOT NULL,
                    delivery_channel TEXT NOT NULL,
                    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                );
                """
            )
            cur.execute(
                """
                CREATE INDEX IF NOT EXISTS idx_enquiries_dedup_hash_created
                ON enquiries (dedup_hash, created_at DESC);
                """
            )
            cur.execute(
                """
                CREATE TABLE IF NOT EXISTS workspace_tasks (
                    id TEXT PRIMARY KEY,
                    title TEXT NOT NULL,
                    category TEXT NOT NULL,
                    tracker_key TEXT NOT NULL,
                    completed BOOLEAN NOT NULL DEFAULT FALSE,
                    status TEXT NOT NULL,
                    owner TEXT NOT NULL,
                    due_date TEXT NOT NULL,
                    document_meta JSONB NOT NULL,
                    notes TEXT NOT NULL,
                    sort_order INTEGER NOT NULL DEFAULT 0,
                    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                );
                """
            )
        connection.commit()
        _schema_initialized = True
    finally:
        if owns_conn:
            connection.close()


def reset_db_schema_flag() -> None:
    """Reset cached schema flag (used in isolated unit tests)."""
    global _schema_initialized
    _schema_initialized = False


def ping_database() -> bool:
    settings = get_settings()
    if not settings.database_configured:
        return False
    try:
        with get_db_connection() as conn:
            with conn.cursor() as cur:
                cur.execute("SELECT 1;")
                row = cur.fetchone()
                return bool(row and row[0] == 1)
    except Exception:
        return False


def has_recent_duplicate_enquiry(dedup_hash: str, ttl_seconds: int) -> bool:
    with get_db_connection() as conn:
        ensure_schema(conn)
        with conn.cursor() as cur:
            cur.execute(
                """
                SELECT 1
                FROM enquiries
                WHERE dedup_hash = %s
                  AND created_at >= NOW() - (%s * INTERVAL '1 second')
                LIMIT 1;
                """,
                (dedup_hash, ttl_seconds),
            )
            return cur.fetchone() is not None


def insert_enquiry(
    *,
    reference_id: str,
    kind: str,
    subject: str,
    payload: Dict[str, Any],
    dedup_hash: str,
    delivery_channel: str,
) -> None:
    with get_db_connection() as conn:
        ensure_schema(conn)
        with conn.cursor() as cur:
            cur.execute(
                """
                INSERT INTO enquiries (
                    reference_id,
                    kind,
                    subject,
                    payload,
                    dedup_hash,
                    delivery_channel
                )
                VALUES (%s, %s, %s, %s::jsonb, %s, %s);
                """,
                (
                    reference_id,
                    kind,
                    subject,
                    json.dumps(payload, ensure_ascii=False),
                    dedup_hash,
                    delivery_channel,
                ),
            )
        conn.commit()


def _row_to_workspace_task(row: Dict[str, Any]) -> Dict[str, Any]:
    doc_meta = row["document_meta"]
    if isinstance(doc_meta, str):
        doc_meta = json.loads(doc_meta)
    return {
        "id": row["id"],
        "title": row["title"],
        "category": row["category"],
        "trackerKey": row["tracker_key"],
        "completed": bool(row["completed"]),
        "status": row["status"],
        "owner": row["owner"],
        "dueDate": row["due_date"],
        "documentMeta": doc_meta,
        "notes": row["notes"],
    }


def list_workspace_tasks_db(seed_tasks: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    with get_db_connection() as conn:
        ensure_schema(conn)
        with conn.cursor(row_factory=dict_row) as cur:
            for idx, task in enumerate(seed_tasks):
                cur.execute(
                    """
                    INSERT INTO workspace_tasks (
                        id, title, category, tracker_key, completed,
                        status, owner, due_date, document_meta, notes, sort_order
                    )
                    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s::jsonb, %s, %s)
                    ON CONFLICT (id) DO NOTHING;
                    """,
                    (
                        task["id"],
                        task["title"],
                        task["category"],
                        task["trackerKey"],
                        bool(task["completed"]),
                        task["status"],
                        task["owner"],
                        task["dueDate"],
                        json.dumps(task["documentMeta"], ensure_ascii=False),
                        task["notes"],
                        idx,
                    ),
                )
            conn.commit()
            cur.execute(
                """
                SELECT id, title, category, tracker_key, completed,
                       status, owner, due_date, document_meta, notes
                FROM workspace_tasks
                ORDER BY sort_order ASC, id ASC;
                """
            )
            rows = cur.fetchall()
            return [_row_to_workspace_task(row) for row in rows]


def update_workspace_task_db(
    task_id: str,
    completed: bool,
    status_label: str,
    seed_tasks: List[Dict[str, Any]],
) -> Optional[Dict[str, Any]]:
    # Ensure seed rows exist before updating
    list_workspace_tasks_db(seed_tasks)
    with get_db_connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:
            cur.execute(
                """
                UPDATE workspace_tasks
                SET completed = %s,
                    status = %s,
                    updated_at = NOW()
                WHERE id = %s
                RETURNING id, title, category, tracker_key, completed,
                          status, owner, due_date, document_meta, notes;
                """,
                (completed, status_label, task_id),
            )
            row = cur.fetchone()
        conn.commit()
        return _row_to_workspace_task(row) if row else None
