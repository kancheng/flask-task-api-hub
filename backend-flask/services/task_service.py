from models import db
from models.task import Task


def list_tasks_filtered(status=None, priority=None, category_id=None):
    q = Task.query
    if status:
        q = q.filter(Task.status == status)
    if priority:
        q = q.filter(Task.priority == priority)
    if category_id is not None:
        try:
            cid = int(category_id)
            q = q.filter(Task.category_id == cid)
        except (TypeError, ValueError):
            pass
    return q.order_by(Task.id.desc()).all()


def task_stats():
    return {
        "total": Task.query.count(),
        "pending": Task.query.filter(Task.status == "pending").count(),
        "in_progress": Task.query.filter(Task.status == "in_progress").count(),
        "completed": Task.query.filter(Task.status == "completed").count(),
    }


def get_task_or_none(task_id):
    return db.session.get(Task, task_id)
