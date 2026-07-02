import {
  TICKET_PRIORITIES,
  TICKET_STATUSES,
  type TicketListParams,
  type TicketPriority,
  type TicketStatus,
} from "../model/types";
import { FilterSelect } from "./FilterSelect";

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
      <FilterSelect
        label="Status"
        value={filters.status ?? ""}
        onChange={(value) =>
          onFiltersChange({ status: (value || undefined) as TicketStatus | undefined })
        }
      >
        <option value="">Any</option>
        {TICKET_STATUSES.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </FilterSelect>
      <FilterSelect
        label="Priority"
        value={filters.priority ?? ""}
        onChange={(value) =>
          onFiltersChange({
            priority: (value || undefined) as TicketPriority | undefined,
          })
        }
      >
        <option value="">Any</option>
        {TICKET_PRIORITIES.map((priority) => (
          <option key={priority} value={priority}>
            {priority}
          </option>
        ))}
      </FilterSelect>
      <FilterSelect
        label="Sort by"
        value={filters.sort_by ?? "created_at"}
        onChange={(value) =>
          onFiltersChange({ sort_by: value as "created_at" | "priority" })
        }
      >
        <option value="created_at">Created</option>
        <option value="priority">Priority</option>
      </FilterSelect>
      <FilterSelect
        label="Order"
        value={filters.order ?? "desc"}
        onChange={(value) =>
          onFiltersChange({ order: value as "asc" | "desc" })
        }
      >
        <option value="desc">Descending</option>
        <option value="asc">Ascending</option>
      </FilterSelect>
    </div>
  );
}

export { PAGE_SIZES };
export type { UiFilters };
