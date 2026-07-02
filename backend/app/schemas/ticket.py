from datetime import datetime
from pydantic import BaseModel, Field
from app.domain.enums import TicketPriority, TicketStatus

class TicketCreate(BaseModel):
    title: str = Field(min_length=3, max_length=120)
    description: str | None = Field(default=None, max_length=1000, min_length=1)
    priority: TicketPriority = TicketPriority.normal

class TicketStatusUpdate(BaseModel):
    status: TicketStatus

class TicketRead(BaseModel):
    id: int
    title: str
    description: str | None = None
    status: TicketStatus
    priority: TicketPriority
    created_at: datetime
    updated_at: datetime | None = None
