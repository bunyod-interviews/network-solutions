export const TICKET_STATUSES = ["new", "in_progress", "done"] as const;
export const TICKET_PRIORITIES = ["low", "normal", "high"] as const;

export type TicketStatus = (typeof TICKET_STATUSES)[number];
export type TicketPriority = (typeof TICKET_PRIORITIES)[number];

export type SortOrder = "asc" | "desc";

export type TicketSortBy = "created_at" | "priority";

export type Ticket = {
  id: number;
  title: string;
  description: string | null;
  status: TicketStatus;
  priority: TicketPriority;
  created_at: string;
  updated_at: string | null;
};

export type PaginatedResponse<T> = {
  items: T[];
  total: number;
  page: number;
  page_size: number;
};

export type TicketListParams = {
  status?: TicketStatus;
  priority?: TicketPriority;
  q?: string;
  sort_by?: TicketSortBy;
  order?: SortOrder;
  page?: number;
  page_size?: number;
};

export type TicketListResponse = PaginatedResponse<Ticket>;

export type CreateTicketPayload = {
  title: string;
  description?: string;
  priority?: TicketPriority;
};

export type UpdateTicketStatusPayload = {
  status: TicketStatus;
};

export type BasicAuthCredentials = {
  username: string;
  password: string;
};
