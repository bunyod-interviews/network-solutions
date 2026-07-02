import { useState } from "react";
import { toFriendlyApiError } from "../../../shared/api";
import type { BasicAuthCredentials, TicketStatus } from "../../../shared/types";
import {
  useDeleteTicketMutation,
  useUpdateTicketStatusMutation,
} from "../queries";

export function useTicketActions(credentials: BasicAuthCredentials | null) {
  const [error, setError] = useState("");
  const statusMutation = useUpdateTicketStatusMutation();
  const deleteMutation = useDeleteTicketMutation();

  const onStatusChange = (id: number, status: TicketStatus) => {
    setError("");
    statusMutation.mutate(
      { id, status },
      {
        onError: (err) =>
          setError(toFriendlyApiError(err, "Status update failed.")),
      },
    );
  };

  const onDelete = (id: number) => {
    if (!credentials) return setError("Admin login required for delete.");
    setError("");
    deleteMutation.mutate(
      { id, credentials },
      { onError: (err) => setError(toFriendlyApiError(err, "Delete failed.")) },
    );
  };

  return {
    error,
    setError,
    isUpdating: statusMutation.isPending || deleteMutation.isPending,
    onStatusChange,
    onDelete,
  };
}
