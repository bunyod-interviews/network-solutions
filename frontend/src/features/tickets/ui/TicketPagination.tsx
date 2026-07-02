import { PAGE_SIZES } from "./TicketFilters";

type Props = {
  page: number;
  pages: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

export function TicketPagination({
  page,
  pages,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: Props) {
  return (
    <div className="flex items-center gap-2 border-t border-slate-100 pt-4 text-sm">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="ui-btn-secondary disabled:opacity-50"
      >
        Prev
      </button>
      <span className="text-slate-600">
        Page {page} / {pages}
      </span>
      <button
        type="button"
        disabled={page >= pages}
        onClick={() => onPageChange(page + 1)}
        className="ui-btn-secondary disabled:opacity-50"
      >
        Next
      </button>
      <select
        value={pageSize}
        onChange={(e) => onPageSizeChange(Number(e.target.value))}
        className="ui-select ml-auto w-auto"
      >
        {PAGE_SIZES.map((value) => (
          <option key={value} value={value}>
            {value} / page
          </option>
        ))}
      </select>
    </div>
  );
}
