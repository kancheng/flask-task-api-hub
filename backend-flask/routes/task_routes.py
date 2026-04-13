from datetime import datetime

from flask import Blueprint, request

from models import db
from models.category import Category
from models.task import Task
from services import task_service
from utils.response import err, ok

bp = Blueprint("tasks", __name__, url_prefix="/api/tasks")

VALID_PRIORITY = {"low", "medium", "high"}
VALID_STATUS = {"pending", "in_progress", "completed"}


@bp.get("/stats")
def stats():
    return ok(data=task_service.task_stats())


@bp.get("/")
def list_tasks():
    status = request.args.get("status")
    priority = request.args.get("priority")
    category_id = request.args.get("category_id")
    if status and status not in VALID_STATUS:
        return err("invalid status")
    if priority and priority not in VALID_PRIORITY:
        return err("invalid priority")
    rows = task_service.list_tasks_filtered(
        status=status, priority=priority, category_id=category_id
    )
    return ok(data=[t.to_dict(include_category_name=True) for t in rows])


@bp.get("/<int:task_id>")
def get_task(task_id):
    t = task_service.get_task_or_none(task_id)
    if not t:
        return err("Task not found", 404)
    return ok(data=t.to_dict(include_category_name=True))


def _parse_due_date(raw):
    if raw in (None, ""):
        return None
    try:
        return datetime.strptime(str(raw)[:10], "%Y-%m-%d").date()
    except ValueError:
        return Ellipsis


def _parse_task_body(data, partial=False):
    out = {}
    if partial:
        if "title" in data:
            title = (data.get("title") or "").strip()
            if not title:
                return None, err("title cannot be empty")
            out["title"] = title
        if "description" in data:
            out["description"] = (data.get("description") or "").strip() or None
        if "category_id" in data:
            cid = data.get("category_id")
            if cid is not None and cid != "":
                try:
                    cid = int(cid)
                except (TypeError, ValueError):
                    return None, err("invalid category_id")
                if not db.session.get(Category, cid):
                    return None, err("category not found", 404)
                out["category_id"] = cid
            else:
                out["category_id"] = None
        if "priority" in data:
            pr = data.get("priority")
            if pr not in VALID_PRIORITY:
                return None, err("invalid priority")
            out["priority"] = pr
        if "status" in data:
            st = data.get("status")
            if st not in VALID_STATUS:
                return None, err("invalid status")
            out["status"] = st
        if "due_date" in data:
            d = _parse_due_date(data.get("due_date"))
            if d is Ellipsis:
                return None, err("due_date must be YYYY-MM-DD")
            out["due_date"] = d
        return out, None

    title = (data.get("title") or "").strip()
    if not title:
        return None, err("title is required")
    out["title"] = title
    out["description"] = (data.get("description") or "").strip() or None
    cid = data.get("category_id")
    if cid is not None and cid != "":
        try:
            cid = int(cid)
        except (TypeError, ValueError):
            return None, err("invalid category_id")
        if not db.session.get(Category, cid):
            return None, err("category not found", 404)
        out["category_id"] = cid
    else:
        out["category_id"] = None
    pr = data.get("priority", "medium")
    if pr not in VALID_PRIORITY:
        return None, err("invalid priority")
    out["priority"] = pr
    st = data.get("status", "pending")
    if st not in VALID_STATUS:
        return None, err("invalid status")
    out["status"] = st
    d = _parse_due_date(data.get("due_date"))
    if d is Ellipsis:
        return None, err("due_date must be YYYY-MM-DD")
    out["due_date"] = d
    return out, None


@bp.post("/")
def create_task():
    data = request.get_json(silent=True) or {}
    fields, error = _parse_task_body(data, partial=False)
    if error:
        return error
    t = Task(**fields)
    db.session.add(t)
    db.session.commit()
    return ok(
        data=t.to_dict(include_category_name=True),
        message="Task created successfully",
        status_code=201,
    )


@bp.put("/<int:task_id>")
def update_task(task_id):
    t = task_service.get_task_or_none(task_id)
    if not t:
        return err("Task not found", 404)
    data = request.get_json(silent=True) or {}
    fields, error = _parse_task_body(data, partial=True)
    if error:
        return error
    for k, v in fields.items():
        setattr(t, k, v)
    db.session.commit()
    return ok(data=t.to_dict(include_category_name=True), message="Task updated successfully")


@bp.delete("/<int:task_id>")
def delete_task(task_id):
    t = task_service.get_task_or_none(task_id)
    if not t:
        return err("Task not found", 404)
    db.session.delete(t)
    db.session.commit()
    return ok(message="Task deleted successfully")
