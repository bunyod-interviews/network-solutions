from datetime import datetime, timezone
from sqlmodel import Field, SQLModel
from app.domain.enums import TicketPriority, TicketStatus

def _utcnow() -> datetime:
    return datetime.now(timezone.utc)

class Ticket(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    title: str = Field(index=True)
    description: str | None = Field(default=None)
    status: TicketStatus = Field(default=TicketStatus.new, index=True)
    priority: TicketPriority = Field(default=TicketPriority.normal, index=True)
    created_at: datetime = Field(default_factory=_utcnow)
    updated_at: datetime | None = Field(default=None)
