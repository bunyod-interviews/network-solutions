import { useMemo, type ReactNode } from "react";
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Badge } from "../../shared/ui/Badge";
import { Button } from "../../shared/ui/Button";
import { TICKET_STATUSES, type Ticket, type TicketStatus } from "../../shared/types";
type Props = {
  tickets: Ticket[];
  isUpdating: boolean;
  onStatusChange: (id: number, status: TicketStatus) => void;
  onTicketClick: (id: number) => void;
  renderDeleteAction: (ticket: Ticket) => ReactNode;
};

export function TicketsTable({
  tickets,
  isUpdating,
  onStatusChange,
  onTicketClick,
  renderDeleteAction,
}: Props) {
  const columns = useMemo<ColumnDef<Ticket>[]>(
    () => [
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
    ],
    [isUpdating, onStatusChange, onTicketClick, renderDeleteAction],
  );

  const table = useReactTable({
    data: tickets,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          {table.getHeaderGroups().map((group) => (
            <tr key={group.id}>
              {group.headers.map((header) => (
                <th key={header.id} className="px-4 py-3 text-left font-medium">
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-slate-100">
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="hover:bg-slate-50/80">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-4 py-3">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DeleteTicketButton({
  disabled,
  onClick,
}: {
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      variant="danger"
      disabled={disabled}
      onClick={onClick}
      className="px-2 py-1 text-xs"
    >
      Delete
    </Button>
  );
}
