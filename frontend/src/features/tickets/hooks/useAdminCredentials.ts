import { useState } from "react";
import type { BasicAuthCredentials } from "../../../shared/types";

const STORAGE_KEY = "tickets.admin.credentials";

export function useAdminCredentials() {
  const [credentials, setCredentials] = useState<BasicAuthCredentials | null>(
    () => {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as BasicAuthCredentials) : null;
    },
  );

  const setAdmin = (next: BasicAuthCredentials | null) => {
    if (!next) sessionStorage.removeItem(STORAGE_KEY);
    else sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setCredentials(next);
  };

  return { credentials, setAdmin };
}
