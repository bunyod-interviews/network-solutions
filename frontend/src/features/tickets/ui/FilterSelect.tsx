import type { ReactNode } from "react";

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
};

export function FilterSelect({ label, value, onChange, children }: Props) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-slate-600">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="ui-select">
        {children}
      </select>
    </label>
  );
}
