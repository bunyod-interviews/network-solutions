import { useState, type SubmitEvent } from "react";
import { Button } from "../../../shared/ui/Button";
import {
  TICKET_PRIORITIES,
  type CreateTicketPayload,
  type TicketPriority,
} from "../model/types";
import { createTicketSchema } from "../model/schemas";

type Props = {
  onCreate: (payload: CreateTicketPayload) => void;
  isPending: boolean;
};

export function TicketCreateForm({ onCreate, isPending }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TicketPriority>("normal");
  const [error, setError] = useState("");

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload = {
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
    };
    const result = createTicketSchema.safeParse(payload);
    if (!result.success)
      return setError(result.error.issues[0]?.message ?? "Invalid input");
    setError("");
    onCreate(result.data);
    setTitle("");
    setDescription("");
    setPriority("normal");
  };

  return (
    <form
      onSubmit={submit}
      className="space-y-4"
    >
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-slate-700">Title</span>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="ui-input"
          placeholder="Short summary"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-slate-700">
          Description
        </span>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="ui-input min-h-24 resize-y"
          placeholder="Optional details"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-slate-700">Priority</span>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as TicketPriority)}
          className="ui-select"
        >
          {TICKET_PRIORITIES.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      {error && <p className="text-sm text-rose-700">{error}</p>}
      <Button
        type="submit"
        variant="primary"
        disabled={isPending}
        className="w-full"
      >
        {isPending ? "Creating..." : "Create ticket"}
      </Button>
    </form>
  );
}
