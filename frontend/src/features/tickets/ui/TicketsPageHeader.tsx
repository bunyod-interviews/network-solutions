import { Button } from "../../../shared/ui/Button";
import type { BasicAuthCredentials } from "../model/types";
import { AdminLogin } from "../admin/AdminLogin";

type Props = {
  credentials: BasicAuthCredentials | null;
  onAddTicket: () => void;
  onLogin: (value: BasicAuthCredentials) => void;
  onLogout: () => void;
};

export function TicketsPageHeader({
  credentials,
  onAddTicket,
  onLogin,
  onLogout,
}: Props) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Tickets
        </h1>
        <p className="mt-1 text-sm text-slate-500">Internal requests</p>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <Button
          variant="primary"
          onClick={onAddTicket}
        >
          Add ticket
        </Button>
        <AdminLogin
          credentials={credentials}
          onLogin={onLogin}
          onLogout={onLogout}
        />
      </div>
    </header>
  );
}
