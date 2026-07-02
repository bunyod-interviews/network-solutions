from datetime import datetime, timezone
from fastapi import HTTPException, status as http_status
from sqlalchemy import case, func
from sqlmodel import Session, col, or_, select
from app.domain.enums import TicketPriority, TicketStatus
from app.domain.models import Ticket
from app.schemas.ticket import TicketCreate

_PRIORITY_RANK = case(
    (col(Ticket.priority) == TicketPriority.high, 3),
    (col(Ticket.priority) == TicketPriority.normal, 2),
    else_=1,
)
_IMMUTABLE_MSG = "Ticket with 'done' status is immutable"

def _ensure_mutable(ticket: Ticket) -> None:
    if ticket.status == TicketStatus.done:
        raise HTTPException(http_status.HTTP_409_CONFLICT, _IMMUTABLE_MSG)

def get_ticket(session: Session, ticket_id: int) -> Ticket:
    ticket = session.get(Ticket, ticket_id)
    if ticket is None:
        raise HTTPException(http_status.HTTP_404_NOT_FOUND, "Ticket not found")
    return ticket

def create_ticket(session: Session, data: TicketCreate) -> Ticket:
    ticket = Ticket(**data.model_dump())
    session.add(ticket)
    session.commit()
    session.refresh(ticket)
    return ticket

def set_status(session: Session, ticket_id: int, new_status: TicketStatus) -> Ticket:
    ticket = get_ticket(session, ticket_id)
    _ensure_mutable(ticket)
    ticket.status = new_status
    ticket.updated_at = datetime.now(timezone.utc)
    session.add(ticket)
    session.commit()
    session.refresh(ticket)
    return ticket

def delete_ticket(session: Session, ticket_id: int) -> None:
    ticket = get_ticket(session, ticket_id)
    _ensure_mutable(ticket)
    session.delete(ticket)
    session.commit()

def list_tickets(
    session: Session,
    *,
    status: TicketStatus | None,
    priority: TicketPriority | None,
    q: str | None,
    sort_by: str,
    order: str,
    page: int,
    page_size: int,
) -> tuple[list[Ticket], int]:
    query = select(Ticket)
    if status is not None:
        query = query.where(Ticket.status == status)
    if priority is not None:
        query = query.where(Ticket.priority == priority)
    if q:
        like = f"%{q}%"
        query = query.where(
            or_(col(Ticket.title).ilike(like), col(Ticket.description).ilike(like))
        )
    total = session.exec(
        select(func.count()).select_from(query.subquery())
    ).one()
    sort_col = _PRIORITY_RANK if sort_by == "priority" else col(Ticket.created_at)
    sort_col = sort_col.asc() if order == "asc" else sort_col.desc()
    query = query.order_by(sort_col).offset((page - 1) * page_size).limit(page_size)
    items = list(session.exec(query).all())
    return items, total
