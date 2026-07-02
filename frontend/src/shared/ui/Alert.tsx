import type { ReactNode } from "react";
import { cn } from "../cn";

type Props = { tone?: "error" | "info"; children: ReactNode };

export function Alert({ tone = "error", children }: Props) {
  return (
    <div
      className={cn(
        "rounded-lg px-4 py-3 text-sm",
        tone === "error"
          ? "border border-rose-200 bg-rose-50 text-rose-800"
          : "border border-slate-200 bg-slate-50 text-slate-700",
      )}
    >
      {children}
    </div>
  );
}
