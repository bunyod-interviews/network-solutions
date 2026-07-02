import { z } from "zod";
import { TICKET_PRIORITIES } from "../../shared/types";

export const createTicketSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(120, "Title must be at most 120 characters"),
  description: z
    .string()
    .trim()
    .max(1000, "Description must be at most 1000 characters")
    .optional(),
  priority: z.enum(TICKET_PRIORITIES).optional(),
});
