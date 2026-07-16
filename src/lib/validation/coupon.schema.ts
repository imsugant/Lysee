import { z } from "zod";

export const couponLookupSchema = z.object({
  code: z.string().trim().min(1, "Coupon code is required").max(32, "Coupon code is too long"),
  order_total: z.number().int().min(0, "Order total must be non-negative"),
});

export const couponCreateSchema = z.object({
  code: z.string().trim().min(3).max(32),
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().max(255).optional().nullable(),
  discount_type: z.enum(["flat", "percentage"]),
  discount_value: z.number().int().min(1),
  minimum_order_value: z.number().int().min(0).default(0),
  maximum_discount: z.number().int().min(0).optional().nullable(),
  expiry_at: z.string().datetime().optional().nullable(),
  usage_limit: z.number().int().min(1).optional().nullable(),
  per_user_limit: z.number().int().min(1).optional().nullable(),
  global_limit: z.number().int().min(1).optional().nullable(),
  is_active: z.boolean().default(true),
});

export type CouponLookupInput = z.infer<typeof couponLookupSchema>;
export type CouponCreateInput = z.infer<typeof couponCreateSchema>;
