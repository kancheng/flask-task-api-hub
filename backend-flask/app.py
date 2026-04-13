from flask import Flask
from flask_cors import CORS

from config import Config
from models import db
from routes.category_routes import bp as category_bp
from routes.task_routes import bp as task_bp


def create_app():
    app = Flask(__name__)
    app.url_map.strict_slashes = False
    app.config.from_object(Config)
    db.init_app(app)
    CORS(app, resources={r"/api/*": {"origins": "*"}})
    app.register_blueprint(category_bp)
    app.register_blueprint(task_bp)

    @app.get("/api/health")
    def health():
        return {"success": True, "message": "ok"}

    return app


app = create_app()

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
