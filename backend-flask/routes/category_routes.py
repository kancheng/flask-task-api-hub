from flask import Blueprint, request

from models import db
from models.category import Category
from utils.response import err, ok

bp = Blueprint("categories", __name__, url_prefix="/api/categories")


@bp.get("/")
def list_categories():
    rows = Category.query.order_by(Category.id.asc()).all()
    return ok(data=[c.to_dict() for c in rows])


@bp.post("/")
def create_category():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    if not name:
        return err("name is required")
    if Category.query.filter_by(name=name).first():
        return err("category name already exists", 409)
    c = Category(name=name)
    db.session.add(c)
    db.session.commit()
    return ok(data=c.to_dict(), message="Category created successfully", status_code=201)


@bp.put("/<int:category_id>")
def update_category(category_id):
    c = db.session.get(Category, category_id)
    if not c:
        return err("Category not found", 404)
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    if not name:
        return err("name is required")
    other = Category.query.filter(Category.name == name, Category.id != category_id).first()
    if other:
        return err("category name already exists", 409)
    c.name = name
    db.session.commit()
    return ok(data=c.to_dict(), message="Category updated successfully")


@bp.delete("/<int:category_id>")
def delete_category(category_id):
    c = db.session.get(Category, category_id)
    if not c:
        return err("Category not found", 404)
    db.session.delete(c)
    db.session.commit()
    return ok(message="Category deleted successfully")
