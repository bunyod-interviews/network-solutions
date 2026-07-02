import { useState } from "react";
import { useDebouncedValue } from "../../../shared/hooks/useDebouncedValue";
import type { UiFilters } from "../ui/TicketFilters";

const DEFAULT_FILTERS: UiFilters = {
  page: 1,
  page_size: 10,
  sort_by: "created_at",
  order: "desc",
};

export function useTicketFilters() {
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput, 300);
  const [filters, setFilters] = useState<UiFilters>(DEFAULT_FILTERS);

  const patchFilters = (next: Partial<UiFilters>) =>
    setFilters((prev) => ({ ...prev, ...next, page: next.page ?? 1 }));

  const onSearchChange = (value: string) => {
    setSearchInput(value);
    patchFilters({ page: 1 });
  };

  return {
    searchInput,
    debouncedSearch,
    filters,
    patchFilters,
    onSearchChange,
  };
}
