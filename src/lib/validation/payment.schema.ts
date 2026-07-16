import { z } from "zod";
import { PAYMENT_METHODS } from "../commerce-statuses";
import { orderItemInputSchema } from "./order.schema";
import { addressSchema } from "./address.schema";

export const paymentRequestSchema = z.object({
  address_id: z.string().uuid("Please select a valid delivery address"),
  items: z.array(orderItemInputSchema).min(1, "Payment request must contain at least one item"),
  coupon_code: z.string().trim().min(1).max(32).optional().or(z.literal("")),
  payment_method: z.enum(PAYMENT_METHODS),
});

export const razorpayVerificationSchema = z.object({
  order_id: z.string().uuid("Invalid order ID"),
  razorpay_order_id: z.string().min(1, "Razorpay order ID is required"),
  razorpay_payment_id: z.string().min(1, "Razorpay payment ID is required"),
  razorpay_signature: z.string().min(1, "Razorpay signature is required"),
});

export const couponCodeSchema = z.object({
  code: z.string().trim().min(1, "Coupon code is required").max(32, "Coupon code is too long"),
});

export const retryPaymentSchema = z.object({
  order_id: z.string().uuid("Invalid order ID"),
});

export const checkoutPaymentSchema = z.object({
  address_id: z.string().uuid("Please select a valid delivery address").optional(),
  address: addressSchema.optional(),
  items: z.array(orderItemInputSchema).min(1, "Payment request must contain at least one item"),
  coupon_code: z.string().trim().min(1).max(32).optional().or(z.literal("")),
  payment_method: z.enum(PAYMENT_METHODS),
});

export type PaymentRequestInput = z.infer<typeof paymentRequestSchema>;
export type RazorpayVerificationInput = z.infer<typeof razorpayVerificationSchema>;
export type CouponCodeInput = z.infer<typeof couponCodeSchema>;
export type RetryPaymentInput = z.infer<typeof retryPaymentSchema>;
export type CheckoutPaymentInput = z.infer<typeof checkoutPaymentSchema>;
