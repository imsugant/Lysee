import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").nullable().optional(),
  email: z.string().email("Invalid email format"),
});

export type ProfileInput = z.infer<typeof profileSchema>;
