import os
from urllib.parse import quote_plus

from dotenv import load_dotenv

load_dotenv()


class Config:
    SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret-change-in-production")
    _user = quote_plus(os.getenv("DB_USER", "root") or "root")
    _pwd = quote_plus(os.getenv("DB_PASSWORD", "") or "")
    SQLALCHEMY_DATABASE_URI = (
        f"mysql+pymysql://{_user}:{_pwd}@"
        f"{os.getenv('DB_HOST', '127.0.0.1')}:"
        f"{os.getenv('DB_PORT', '3306')}/"
        f"{os.getenv('DB_NAME', 'devtask_hub')}?charset=utf8mb4"
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False
