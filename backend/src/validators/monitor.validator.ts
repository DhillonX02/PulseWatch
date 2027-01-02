import { z } from "zod";

// Rules for creating a monitor
export const createMonitorSchema = z.object({
  name: z.string().trim().min(1).max(100),

  url: z.string().url(),

  interval: z.number().int().min(30).max(86400).default(60),
});

// Rules for updating a monitor
export const updateMonitorSchema = createMonitorSchema
  .omit({ interval: true })
  .extend({
    interval: z.number().int().min(30).max(86400).optional(),
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required for update",
  });
