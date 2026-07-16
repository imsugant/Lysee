import { z } from "zod";

export const cartItemSchema = z.object({
  variant_id: z.string().uuid("Invalid variant ID format"),
  quantity: z.number().int().min(1, "Quantity must be at least 1"),
});

export const cartSchema = z.object({
  items: z.array(cartItemSchema),
});

export type CartItemInput = z.infer<typeof cartItemSchema>;
export type CartInput = z.infer<typeof cartSchema>;
