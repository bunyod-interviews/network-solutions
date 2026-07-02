import {
  TICKET_PRIORITIES,
  TICKET_STATUSES,
  type TicketListParams,
  type TicketPriority,
  type TicketStatus,
} from "../../shared/types";

const PAGE_SIZES = [10, 20, 50];
type UiFilters = Omit<TicketListParams, "q"> & {
  page: number;
  page_size: number;
};

type Props = {
  searchInput: string;
  filters: UiFilters;
  onSearchChange: (value: string) => void;
  onFiltersChange: (next: Partial<UiFilters>) => void;
};

export function TicketFilters({
  searchInput,
  filters,
  onSearchChange,
  onFiltersChange,
}: Props) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
      <label className="block text-sm">
        <span className="mb-1 block text-slate-600">Search</span>
        <input
          value={searchInput}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Title or description"
          className="ui-input"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block text-slate-600">Status</span>
        <select
          value={filters.status ?? ""}
          onChange={(e) =>
            onFiltersChange({
              status: (e.target.value || undefined) as TicketStatus | undefined,
            })
          }
          className="ui-select"
        >
          <option value="">Any</option>
          {TICKET_STATUSES.map((status) => (
            <option
              key={status}
              value={status}
            >
              {status}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        <span className="mb-1 block text-slate-600">Priority</span>
        <select
          value={filters.priority ?? ""}
          onChange={(e) =>
            onFiltersChange({
              priority: (e.target.value || undefined) as
                TicketPriority | undefined,
            })
          }
          className="ui-select"
        >
          <option value="">Any</option>
          {TICKET_PRIORITIES.map((priority) => (
            <option
              key={priority}
              value={priority}
            >
              {priority}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        <span className="mb-1 block text-slate-600">Sort by</span>
        <select
          value={filters.sort_by ?? "created_at"}
          onChange={(e) =>
            onFiltersChange({
              sort_by: e.target.value as "created_at" | "priority",
            })
          }
          className="ui-select"
        >
          <option value="created_at">Created</option>
          <option value="priority">Priority</option>
        </select>
      </label>
      <label className="block text-sm">
        <span className="mb-1 block text-slate-600">Order</span>
        <select
          value={filters.order ?? "desc"}
          onChange={(e) =>
            onFiltersChange({ order: e.target.value as "asc" | "desc" })
          }
          className="ui-select"
        >
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </label>
    </div>
  );
}

export { PAGE_SIZES };
export type { UiFilters };
