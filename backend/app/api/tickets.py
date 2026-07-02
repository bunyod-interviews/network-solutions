from typing import Literal
from fastapi import APIRouter, Depends, Query, status
from sqlmodel import Session
from app.core.config import Settings, get_settings
from app.core.database import get_session
from app.core.security import require_admin
from app.domain.enums import TicketPriority, TicketStatus
from app.schemas.common import Page
from app.schemas.ticket import TicketStatusUpdate, TicketCreate, TicketRead
from app.services import ticket_service

router = APIRouter(prefix="/tickets", tags=["tickets"])

@router.get("", response_model=Page[TicketRead])
def list_tickets(
    status: TicketStatus | None = None,
    priority: TicketPriority | None = None,
    q: str | None = None,
    sort_by: Literal["created_at", "priority"] = "created_at",
    order: Literal["asc", "desc"] = "desc",
    page: int = Query(1, ge=1),
    page_size: int | None = Query(None, ge=1),
    session: Session = Depends(get_session),
    settings: Settings = Depends(get_settings),
) -> Page[TicketRead]:
    size = min(page_size or settings.default_page_size, settings.max_page_size)
    items, total = ticket_service.list_tickets(
        session,
        status=status,
        priority=priority,
        q=q,
        sort_by=sort_by,
        order=order,
        page=page,
        page_size=size,
    )
    return Page(items=items, total=total, page=page, page_size=size)

@router.post("", response_model=TicketRead, status_code=status.HTTP_201_CREATED)
def create_ticket(
    body: TicketCreate, session: Session = Depends(get_session)
) -> TicketRead:
    return ticket_service.create_ticket(session, body)

@router.get("/{ticket_id}", response_model=TicketRead)
def get_ticket(ticket_id: int, session: Session = Depends(get_session)) -> TicketRead:
    return ticket_service.get_ticket(session, ticket_id)

@router.patch("/{ticket_id}/status", response_model=TicketRead)
def update_status(
    ticket_id: int, body: TicketStatusUpdate, session: Session = Depends(get_session)
) -> TicketRead:
    return ticket_service.set_status(session, ticket_id, body.status)

@router.delete("/{ticket_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_ticket(
    ticket_id: int,
    session: Session = Depends(get_session),
    _admin: str = Depends(require_admin),
) -> None:
    ticket_service.delete_ticket(session, ticket_id)
