import { cn } from "../../../shared/cn";
import type { TicketPriority, TicketStatus } from "../model/types";

const statusTone: Record<TicketStatus, string> = {
  new: "bg-blue-50 text-blue-700 ring-blue-200",
  in_progress: "bg-amber-50 text-amber-800 ring-amber-200",
  done: "bg-emerald-50 text-emerald-800 ring-emerald-200",
};

const priorityTone: Record<TicketPriority, string> = {
  low: "bg-slate-100 text-slate-600 ring-slate-200",
  normal: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  high: "bg-rose-50 text-rose-700 ring-rose-200",
};

type Props =
  | { kind: "status"; value: TicketStatus }
  | { kind: "priority"; value: TicketPriority };

export function Badge(props: Props) {
  const tone =
    props.kind === "status"
      ? statusTone[props.value]
      : priorityTone[props.value];
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset",
        tone,
      )}
    >
      {props.value}
    </span>
  );
}
