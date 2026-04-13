from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

from models.category import Category  # noqa: E402,F401
from models.task import Task  # noqa: E402,F401
