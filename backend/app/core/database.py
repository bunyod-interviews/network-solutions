from collections.abc import Iterator
from pathlib import Path
from alembic import command
from alembic.config import Config
from sqlmodel import Session, create_engine
from app.core.config import get_settings

settings = get_settings()
connect_args = {"check_same_thread": False} if settings.database_url.startswith("sqlite") else {}
engine = create_engine(settings.database_url, connect_args=connect_args)
_BACKEND_ROOT = Path(__file__).resolve().parents[2]

def init_db() -> None:
    alembic_cfg = Config(str(_BACKEND_ROOT / "alembic.ini"))
    command.upgrade(alembic_cfg, "head")

def get_session() -> Iterator[Session]:
    with Session(engine) as session:
        yield session
