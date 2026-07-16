import { z } from "zod";

export const orderItemInputSchema = z.object({
  variant_id: z.string().uuid("Invalid variant ID"),
  quantity: z.number().int().min(1, "Quantity must be at least 1"),
  price: z.number().int().min(0, "Price must be non-negative"),
});

export const orderCreateSchema = z.object({
  address_id: z.string().uuid("Please select a valid delivery address"),
  items: z.array(orderItemInputSchema).min(1, "Order must contain at least one item"),
});

export type OrderItemInput = z.infer<typeof orderItemInputSchema>;
export type OrderCreateInput = z.infer<typeof orderCreateSchema>;
