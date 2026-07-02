import { useMemo, type ReactNode } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Button } from "../../../shared/ui/Button";
import type { Ticket, TicketStatus } from "../model/types";
import { createTicketColumns } from "./ticketsTableColumns";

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
  const columns = useMemo(
    () =>
      createTicketColumns({
        isUpdating,
        onStatusChange,
        onTicketClick,
        renderDeleteAction,
      }),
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
