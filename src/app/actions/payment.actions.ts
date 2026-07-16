"use server";

import { requireUser } from "@/lib/auth.guard";
import { paymentService } from "@/lib/services/payment.service";
import { checkoutPaymentSchema, razorpayVerificationSchema, retryPaymentSchema } from "@/lib/validation/payment.schema";
import { revalidatePath } from "next/cache";
import { cartRepository } from "@/lib/repositories/cart.repository";
import { userRepository } from "@/lib/repositories/user.repository";

export async function createPaymentSessionAction(formData: unknown) {
  try {
    const user = await requireUser();
    const validated = checkoutPaymentSchema.parse(formData);
    let addressId = validated.address_id;

    if (!addressId && validated.address) {
      const createdAddress = await userRepository.createAddress({
        user_id: user.id,
        name: validated.address.name,
        phone: validated.address.phone,
        flat: validated.address.flat,
        street: validated.address.street,
        area: validated.address.area,
        city: validated.address.city,
        state: validated.address.state,
        country: validated.address.country,
        pin_code: validated.address.pin_code,
        is_default: validated.address.is_default,
        gst_number: validated.address.gst_number || null,
      });
      addressId = createdAddress.id;
    }

    if (!addressId) {
      return { success: false, error: "A saved address or shipping details are required" };
    }

    const session = await paymentService.createPaymentSession(user.id, {
      address_id: addressId,
      items: validated.items,
      coupon_code: validated.coupon_code,
      payment_method: validated.payment_method,
    });
    return { success: true, data: session };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Creating payment session failed",
    };
  }
}

export async function verifyPaymentAction(formData: unknown) {
  try {
    const user = await requireUser();
    const validated = razorpayVerificationSchema.parse(formData);
    const result = await paymentService.verifyPayment(user.id, validated);

    const cart = await cartRepository.getCartByUserId(user.id);
    if (cart) {
      await cartRepository.clearCart(cart.id);
    }

    revalidatePath("/cart");
    revalidatePath("/checkout");
    revalidatePath("/account");

    return { success: true, data: result };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Verifying payment failed",
    };
  }
}

export async function retryPaymentAction(formData: unknown) {
  try {
    const user = await requireUser();
    const validated = retryPaymentSchema.parse(formData);
    const paymentMethod = typeof formData === "object" && formData !== null && "payment_method" in formData
      ? String((formData as Record<string, unknown>).payment_method)
      : undefined;
    const session = await paymentService.retryPayment(user.id, validated.order_id, paymentMethod as any);
    return { success: true, data: session };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Retrying payment failed",
    };
  }
}
