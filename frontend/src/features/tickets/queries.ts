import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient, buildBasicAuthHeader } from "../../shared/api";
import type {
  BasicAuthCredentials,
  CreateTicketPayload,
  Ticket,
  TicketListParams,
  TicketListResponse,
  UpdateTicketStatusPayload,
} from "../../shared/types";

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

export const getTickets = async (
  params: TicketListParams = {},
): Promise<TicketListResponse> => {
  const { data } = await apiClient.get<TicketListResponse>("/tickets", {
    params: toListParams(params),
  });
  return data;
};

export const getTicket = async (id: number): Promise<Ticket> => {
  const { data } = await apiClient.get<Ticket>(`/tickets/${id}`);
  return data;
};

export const createTicket = async (
  payload: CreateTicketPayload,
): Promise<Ticket> => {
  const { data } = await apiClient.post<Ticket>("/tickets", payload);
  return data;
};

export const patchTicketStatus = async (
  id: number,
  payload: UpdateTicketStatusPayload,
): Promise<Ticket> => {
  const { data } = await apiClient.patch<Ticket>(
    `/tickets/${id}/status`,
    payload,
  );
  return data;
};

export const deleteTicket = async (
  id: number,
  credentials: BasicAuthCredentials,
): Promise<void> => {
  await apiClient.delete(`/tickets/${id}`, {
    headers: buildBasicAuthHeader(credentials.username, credentials.password),
  });
};

export const useTicketsQuery = (params: TicketListParams) =>
  useQuery({
    queryKey: ticketKeys.list(params),
    queryFn: () => getTickets(params),
    placeholderData: (previous) => previous,
  });

export const useTicketQuery = (id: number | null) =>
  useQuery({
    queryKey: ticketKeys.detail(id ?? 0),
    queryFn: () => getTicket(id!),
    enabled: id !== null,
  });

export const useCreateTicketMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateTicketPayload) => createTicket(payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ticketKeys.lists() }),
  });
};

export const useUpdateTicketStatusMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: number;
      status: UpdateTicketStatusPayload["status"];
    }) => patchTicketStatus(args.id, { status: args.status }),
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: ticketKeys.lists() });
      queryClient.invalidateQueries({ queryKey: ticketKeys.detail(id) });
    },
  });
};

export const useDeleteTicketMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: number; credentials: BasicAuthCredentials }) =>
      deleteTicket(args.id, args.credentials),
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: ticketKeys.lists() });
      queryClient.removeQueries({ queryKey: ticketKeys.detail(id) });
    },
  });
};
