import { useState } from "react";
import { Alert } from "../../../shared/ui/Alert";
import { Card } from "../../../shared/ui/Card";
import { useAdminCredentials } from "../admin/useAdminCredentials";
import { useTicketsQuery } from "../api/queries";
import { useTicketActions } from "../hooks/useTicketActions";
import { useTicketFilters } from "../hooks/useTicketFilters";
import { TicketCreateDialog } from "../ui/TicketCreateDialog";
import { TicketDetailDialog } from "../ui/TicketDetailDialog";
import { TicketFilters } from "../ui/TicketFilters";
import { TicketListCard } from "../ui/TicketListCard";
import { TicketsPageHeader } from "../ui/TicketsPageHeader";

export function TicketsPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);
  const { credentials, setAdmin } = useAdminCredentials();
  const {
    searchInput,
    debouncedSearch,
    filters,
    patchFilters,
    onSearchChange,
  } = useTicketFilters();
  const { error, setError, isUpdating, onStatusChange, onDelete } =
    useTicketActions(credentials);
  const list = useTicketsQuery({ ...filters, q: debouncedSearch });

  const data = list.data;
  const pages = data ? Math.max(1, Math.ceil(data.total / data.page_size)) : 1;
  const hasTickets = !!data && data.items.length > 0;

  return (
    <section className="space-y-6">
      <TicketsPageHeader
        credentials={credentials}
        onAddTicket={() => setIsCreateOpen(true)}
        onLogin={setAdmin}
        onLogout={() => setAdmin(null)}
      />
      <Card title="Filters">
        <TicketFilters
          searchInput={searchInput}
          filters={filters}
          onSearchChange={onSearchChange}
          onFiltersChange={patchFilters}
        />
      </Card>
      {error && <Alert>{error}</Alert>}
      <TicketListCard
        list={list}
        filters={filters}
        hasTickets={hasTickets}
        pages={pages}
        credentials={credentials}
        isUpdating={isUpdating}
        onStatusChange={onStatusChange}
        onDelete={onDelete}
        onTicketClick={setSelectedTicketId}
        onPageChange={(page) => patchFilters({ page })}
        onPageSizeChange={(page_size) => patchFilters({ page_size, page: 1 })}
      />
      <TicketCreateDialog
        open={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onError={setError}
      />
      <TicketDetailDialog
        ticketId={selectedTicketId}
        onClose={() => setSelectedTicketId(null)}
      />
    </section>
  );
}
