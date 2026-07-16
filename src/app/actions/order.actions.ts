"use server";

import { orderService } from "@/lib/services/order.service";
import { requireUser } from "@/lib/auth.guard";
import { orderCreateSchema, OrderItemInput } from "@/lib/validation/order.schema";
import { revalidatePath } from "next/cache";

export async function createOrderAction(addressId: string, items: OrderItemInput[]) {
  try {
    const user = await requireUser();
    const validated = orderCreateSchema.parse({ address_id: addressId, items });
    const order = await orderService.createPendingOrder(user.id, validated.address_id, validated.items);
    revalidatePath("/account");
    return { success: true, data: order };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Submitting checkout order failed",
    };
  }
}

export async function cancelOrderAction(orderId: string) {
  try {
    const user = await requireUser();
    await orderService.cancelOrder(user.id, orderId);
    revalidatePath("/account");
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Cancelling order failed",
    };
  }
}
