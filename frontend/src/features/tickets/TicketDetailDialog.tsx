import { toFriendlyApiError } from "../../shared/api";
import { Badge } from "../../shared/ui/Badge";
import { Dialog } from "../../shared/ui/Dialog";
import { useTicketQuery } from "./queries";

type Props = { ticketId: number | null; onClose: () => void };
const fmt = (value: string | null) =>
  value ? new Date(value).toLocaleString() : "—";

export function TicketDetailDialog({ ticketId, onClose }: Props) {
  const ticket = useTicketQuery(ticketId);

  return (
    <Dialog
      open={ticketId !== null}
      onClose={onClose}
      title="Ticket details"
    >
      {ticket.isLoading && <p className="text-slate-600">Loading...</p>}
      {ticket.isError && (
        <p className="text-rose-700">
          {toFriendlyApiError(ticket.error, "Failed to load ticket.")}
        </p>
      )}
      {ticket.data && (
        <dl className="grid gap-4 text-sm">
          <div>
            <dt className="text-slate-500">ID</dt>
            <dd className="font-medium">{ticket.data.id}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Title</dt>
            <dd className="font-medium">{ticket.data.title}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Description</dt>
            <dd className="whitespace-pre-wrap text-slate-700">
              {ticket.data.description ?? "—"}
            </dd>
          </div>
          <div className="flex gap-4">
            <div>
              <dt className="text-slate-500">Status</dt>
              <dd className="mt-1">
                <Badge
                  kind="status"
                  value={ticket.data.status}
                />
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Priority</dt>
              <dd className="mt-1">
                <Badge
                  kind="priority"
                  value={ticket.data.priority}
                />
              </dd>
            </div>
          </div>
          <div>
            <dt className="text-slate-500">Created</dt>
            <dd>{fmt(ticket.data.created_at)}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Updated</dt>
            <dd>{fmt(ticket.data.updated_at)}</dd>
          </div>
        </dl>
      )}
    </Dialog>
  );
}
