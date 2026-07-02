import { toFriendlyApiError } from "../../../shared/api";
import { Dialog } from "../../../shared/ui/Dialog";
import { useCreateTicketMutation } from "../api/queries";
import { TicketCreateForm } from "./TicketCreateForm";

type Props = {
  open: boolean;
  onClose: () => void;
  onError: (message: string) => void;
};

export function TicketCreateDialog({ open, onClose, onError }: Props) {
  const createMutation = useCreateTicketMutation();
  const handleCreate = (
    payload: Parameters<typeof createMutation.mutate>[0],
  ) => {
    createMutation.mutate(payload, {
      onSuccess: onClose,
      onError: (err) => onError(toFriendlyApiError(err, "Create failed.")),
    });
  };

  return (
    <Dialog open={open} onClose={onClose} title="New ticket">
      <TicketCreateForm
        onCreate={handleCreate}
        isPending={createMutation.isPending}
      />
    </Dialog>
  );
}
