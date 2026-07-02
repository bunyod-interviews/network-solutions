import { toFriendlyApiError } from "../../../shared/api";
import { Alert } from "../../../shared/ui/Alert";
import { Card } from "../../../shared/ui/Card";
import type {
  BasicAuthCredentials,
  Ticket,
  TicketStatus,
} from "../model/types";
import { TicketPagination } from "./TicketPagination";
import { DeleteTicketButton, TicketsTable } from "./TicketsTable";
import type { UiFilters } from "./TicketFilters";

type Props = {
  list: {
    isLoading: boolean;
    isError: boolean;
    error: unknown;
    data?: { items: Ticket[]; total: number; page_size: number };
  };
  filters: UiFilters;
  hasTickets: boolean;
  pages: number;
  credentials: BasicAuthCredentials | null;
  isUpdating: boolean;
  onStatusChange: (id: number, status: TicketStatus) => void;
  onDelete: (id: number) => void;
  onTicketClick: (id: number) => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
};

export function TicketListCard({
  list,
  filters,
  hasTickets,
  pages,
  credentials,
  isUpdating,
  onStatusChange,
  onDelete,
  onTicketClick,
  onPageChange,
  onPageSizeChange,
}: Props) {
  return (
    <Card title="Tickets">
      {list.isLoading && (
        <p className="py-8 text-center text-slate-500">Loading tickets...</p>
      )}
      {list.isError && (
        <Alert>
          {toFriendlyApiError(list.error, "Failed to load tickets.")}
        </Alert>
      )}
      {list.data && !hasTickets && (
        <p className="py-12 text-center text-slate-500">
          No tickets yet. Create one to get started.
        </p>
      )}
      {hasTickets && list.data && (
        <TicketsTable
          tickets={list.data.items}
          isUpdating={isUpdating}
          onStatusChange={onStatusChange}
          onTicketClick={onTicketClick}
          renderDeleteAction={(ticket) =>
            ticket.status === "done" ? (
              <span className="text-xs text-slate-400">Locked</span>
            ) : (
              <DeleteTicketButton
                disabled={!credentials}
                onClick={() => onDelete(ticket.id)}
              />
            )
          }
        />
      )}
      {hasTickets && (
        <TicketPagination
          page={filters.page}
          pages={pages}
          pageSize={filters.page_size}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      )}
    </Card>
  );
}
