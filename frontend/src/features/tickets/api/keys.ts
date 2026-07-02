import type { TicketListParams } from "../model/types";

export const toListParams = (params: TicketListParams): TicketListParams => {
  const { q, ...rest } = params;
  return q?.trim() ? { ...rest, q: q.trim() } : rest;
};

export const ticketKeys = {
  all: ["tickets"] as const,
  lists: () => [...ticketKeys.all, "list"] as const,
  list: (params: TicketListParams) =>
    [...ticketKeys.lists(), toListParams(params)] as const,
  details: () => [...ticketKeys.all, "detail"] as const,
  detail: (id: number) => [...ticketKeys.details(), id] as const,
};
