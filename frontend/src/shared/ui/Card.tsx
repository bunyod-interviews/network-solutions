import type { ReactNode } from "react";
import { cn } from "../cn";

type Props = { title?: string; children: ReactNode; className?: string };

export function Card({ title, children, className }: Props) {
  return (
    <section className={cn("ui-card p-5", className)}>
      {title && (
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}
