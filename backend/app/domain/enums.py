from enum import Enum

class TicketStatus(str, Enum):
    new = "new"
    in_progress = "in_progress"
    done = "done"

class TicketPriority(str, Enum):
    low = "low"
    normal = "normal"
    high = "high"
