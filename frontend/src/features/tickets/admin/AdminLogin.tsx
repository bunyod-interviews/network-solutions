import { useState, type SubmitEvent } from "react";
import { Button } from "../../../shared/ui/Button";

export type AdminCredentials = { username: string; password: string };
type Props = {
  credentials: AdminCredentials | null;
  onLogin: (value: AdminCredentials) => void;
  onLogout: () => void;
};

export function AdminLogin({ credentials, onLogin, onLogout }: Props) {
  const [username, setUsername] = useState(credentials?.username ?? "");
  const [password, setPassword] = useState(credentials?.password ?? "");

  if (credentials) {
    return (
      <div className="flex items-center gap-2">
        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-indigo-200 ring-inset">
          Admin
        </span>
        <span className="text-sm text-slate-600">{credentials.username}</span>
        <Button variant="ghost" onClick={onLogout}>
          Logout
        </Button>
      </div>
    );
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onLogin({ username: username.trim(), password });
  };

  return (
    <form className="flex flex-wrap items-end gap-2" onSubmit={handleSubmit}>
      <label className="text-sm">
        <span className="mb-1 block text-slate-600">Username</span>
        <input
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="ui-input w-36"
        />
      </label>
      <label className="text-sm">
        <span className="mb-1 block text-slate-600">Password</span>
        <input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="ui-input w-36"
        />
      </label>
      <Button type="submit" variant="secondary">
        Login
      </Button>
    </form>
  );
}
