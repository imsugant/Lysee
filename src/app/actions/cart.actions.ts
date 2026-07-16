"use server";

import { cartService } from "@/lib/services/cart.service";
import { getSessionUser, requireUser } from "@/lib/auth.guard";
import { cartItemSchema } from "@/lib/validation/cart.schema";
import { revalidatePath } from "next/cache";

export async function addToCartAction(variantId: string, quantity: number) {
  try {
    const user = await requireUser();
    const validated = cartItemSchema.parse({ variant_id: variantId, quantity });
    const item = await cartService.addToCart(user.id, validated.variant_id, validated.quantity);
    revalidatePath("/cart");
    return { success: true, data: item };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Adding item to cart failed",
    };
  }
}

export async function updateQuantityAction(variantId: string, quantity: number) {
  try {
    const user = await requireUser();
    const validated = cartItemSchema.parse({ variant_id: variantId, quantity });
    const item = await cartService.updateQuantity(user.id, validated.variant_id, validated.quantity);
    revalidatePath("/cart");
    return { success: true, data: item };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Updating cart item quantity failed",
    };
  }
}

export async function removeItemAction(variantId: string) {
  try {
    const user = await requireUser();
    await cartService.removeItem(user.id, variantId);
    revalidatePath("/cart");
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Removing item from cart failed",
    };
  }
}

export async function mergeGuestCartAction(guestItems: { variant_id: string; quantity: number }[]) {
  try {
    const user = await getSessionUser();
    if (!user) return { success: false, error: "Authentication required to merge guest cart" };
    await cartService.mergeGuestCart(user.id, guestItems);
    revalidatePath("/cart");
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Merging guest cart failed",
    };
  }
}
