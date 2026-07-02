from collections.abc import Iterator
from sqlmodel import Session, create_engine
from app.core.config import get_settings

settings = get_settings()
connect_args = {"check_same_thread": False, "timeout": 30} if settings.database_url.startswith("sqlite") else {}
engine = create_engine(settings.database_url, connect_args=connect_args)

def get_session() -> Iterator[Session]:
    with Session(engine) as session:
        yield session
