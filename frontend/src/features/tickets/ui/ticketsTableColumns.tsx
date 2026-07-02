import type { ColumnDef } from "@tanstack/react-table";
import type { ReactNode } from "react";
import { Badge } from "./Badge";
import { TICKET_STATUSES, type Ticket, type TicketStatus } from "../model/types";

type ColumnArgs = {
  isUpdating: boolean;
  onStatusChange: (id: number, status: TicketStatus) => void;
  onTicketClick: (id: number) => void;
  renderDeleteAction: (ticket: Ticket) => ReactNode;
};

export function createTicketColumns({
  isUpdating,
  onStatusChange,
  onTicketClick,
  renderDeleteAction,
}: ColumnArgs): ColumnDef<Ticket>[] {
  return [
    {
      header: "Title",
      cell: ({ row }) => (
        <button
          type="button"
          onClick={() => onTicketClick(row.original.id)}
          className="text-left font-medium text-indigo-600 hover:text-indigo-800"
        >
          {row.original.title}
        </button>
      ),
    },
    {
      header: "Priority",
      cell: ({ row }) => (
        <Badge kind="priority" value={row.original.priority} />
      ),
    },
    {
      header: "Created",
      cell: ({ row }) => (
        <span className="text-slate-600">
          {new Date(row.original.created_at).toLocaleString()}
        </span>
      ),
    },
    {
      header: "Status",
      cell: ({ row }) =>
        row.original.status === "done" ? (
          <Badge kind="status" value="done" />
        ) : (
          <select
            value={row.original.status}
            disabled={isUpdating}
            onChange={(e) =>
              onStatusChange(row.original.id, e.target.value as TicketStatus)
            }
            className="ui-select w-auto py-1 text-xs"
          >
            {TICKET_STATUSES.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        ),
    },
    {
      header: "Actions",
      cell: ({ row }) => renderDeleteAction(row.original),
    },
  ];
}
