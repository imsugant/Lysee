import { orderRepository, OrderWithItems } from "../repositories/order.repository";
import { productRepository } from "../repositories/product.repository";
import { inventoryService } from "./inventory.service";
import { auditService } from "./audit.service";
import { ValidationError, DatabaseError } from "../errors";
import { PRICING } from "../pricing";
import { OrderItemInput } from "../validation/order.schema";
import { ORDER_STATUSES, OrderStatus } from "../commerce-statuses";

type OrderItemDraft = {
  variant_id: string;
  quantity: number;
  price: number;
};

type OrderTotals = {
  subtotal: number;
  shippingTotal: number;
  discountTotal: number;
  grandTotal: number;
};

type PendingOrderInput = {
  couponId?: string | null;
  couponCode?: string | null;
  discountTotal?: number;
};

const normalizeStatus = (status: string): OrderStatus => {
  return ORDER_STATUSES.includes(status as OrderStatus) ? (status as OrderStatus) : "pending";
};

export const orderService = {
  generateOrderNumber: async (): Promise<string> => {
    const today = new Date();
    const yy = String(today.getUTCFullYear()).slice(-2);
    const mm = String(today.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(today.getUTCDate()).padStart(2, "0");
    const dateStr = `${yy}${mm}${dd}`;

    const countToday = await orderRepository.countOrdersToday();
    const nextSeq = String(countToday + 1).padStart(6, "0");

    return `LY${dateStr}-${nextSeq}`;
  },

  buildOrderDraft: async (items: OrderItemInput[]): Promise<{ items: OrderItemDraft[]; totals: OrderTotals }> => {
    let subtotal = 0;
    const validatedItems: OrderItemDraft[] = [];

    for (const item of items) {
      await inventoryService.checkStock(item.variant_id, item.quantity);

      const variant = await productRepository.getVariantById(item.variant_id);
      if (!variant) {
        throw new ValidationError("Invalid product variant in order request.");
      }

      const product = await productRepository.getProductById(variant.product_id);
      if (!product || product.status !== "published") {
        throw new ValidationError("Requested product is no longer available.");
      }

      const finalPrice = product.price;
      subtotal += finalPrice * item.quantity;

      validatedItems.push({
        variant_id: item.variant_id,
        quantity: item.quantity,
        price: finalPrice,
      });
    }

    const shippingTotal = subtotal >= PRICING.FREE_SHIPPING_THRESHOLD ? 0 : PRICING.SHIPPING_CHARGE;
    const grandTotal = subtotal + shippingTotal;

    return {
      items: validatedItems,
      totals: {
        subtotal,
        shippingTotal,
        discountTotal: 0,
        grandTotal,
      },
    };
  },

  createPendingOrder: async (
    userId: string,
    addressId: string,
    items: OrderItemInput[],
    paymentInput?: PendingOrderInput
  ): Promise<OrderWithItems & { subtotal: number; shipping_total: number; discount_total: number; grand_total: number }> => {
    const draft = await orderService.buildOrderDraft(items);
    const discountTotal = paymentInput?.discountTotal || 0;
    const grandTotal = Math.max(draft.totals.grandTotal - discountTotal, 0);
    const orderNumber = await orderService.generateOrderNumber();

    try {
      const order = await orderRepository.createOrder({
        order_number: orderNumber,
        user_id: userId,
        address_id: addressId,
        subtotal: draft.totals.subtotal,
        shipping_total: draft.totals.shippingTotal,
        discount_total: discountTotal,
        grand_total: grandTotal,
        coupon_id: paymentInput?.couponId || null,
        coupon_code: paymentInput?.couponCode || null,
        status: "pending",
      });

      const orderItems = draft.items.map((item) => ({
        order_id: order.id,
        variant_id: item.variant_id,
        quantity: item.quantity,
        price: item.price,
      }));
      await orderRepository.createOrderItems(orderItems);

      await auditService.logAction("ORDER_CREATED", userId, { order_id: order.id, order_number: orderNumber });

      return {
        ...order,
        items: orderItems as any,
      };
    } catch (err) {
      throw new DatabaseError(`Failed to complete pending order creation: ${err instanceof Error ? err.message : "Internal Database Error"}`);
    }
  },

  createOrder: async (userId: string, addressId: string, items: OrderItemInput[]) => {
    return orderService.createPendingOrder(userId, addressId, items);
  },

  confirmOrderPayment: async (
    userId: string,
    orderId: string,
    options?: { admin?: boolean }
  ): Promise<OrderWithItems> => {
    const order = await orderRepository.getOrderById(orderId, options);
    if (!order || (order.user_id !== userId && !options?.admin)) {
      throw new ValidationError("Order not found or access denied.");
    }

    const currentStatus = normalizeStatus(order.status);
    if (currentStatus === "confirmed") {
      return order;
    }

    if (currentStatus !== "pending") {
      throw new ValidationError("Only pending orders can be confirmed.");
    }

    for (const item of order.items) {
      if (item.variant_id) {
        await inventoryService.allocateStock(item.variant_id, item.quantity, options);
      }
    }

    const updated = await orderRepository.updateOrderStatus(orderId, "confirmed", options);
    await auditService.logAction("ORDER_CONFIRMED", userId, { order_id: orderId, order_number: updated.order_number });

    return {
      ...updated,
      items: order.items,
    };
  },

  getOrder: async (userId: string, orderId: string): Promise<OrderWithItems> => {
    const order = await orderRepository.getOrderById(orderId);
    if (!order || (order.user_id !== userId && order.user_id !== null)) {
      throw new ValidationError("Order not found or access denied.");
    }
    return order;
  },

  getUserOrders: async (userId: string): Promise<OrderWithItems[]> => {
    return orderRepository.getOrdersByUserId(userId);
  },

  cancelOrder: async (userId: string, orderId: string): Promise<void> => {
    const order = await orderRepository.getOrderById(orderId);
    if (!order || order.user_id !== userId) {
      throw new ValidationError("Order not found or access denied.");
    }

    const currentStatus = normalizeStatus(order.status);
    if (currentStatus !== "pending" && currentStatus !== "confirmed") {
      throw new ValidationError("Only pending or confirmed orders can be cancelled.");
    }

    await orderRepository.updateOrderStatus(orderId, "cancelled");
    await auditService.logAction("ORDER_CANCELLED", userId, { order_id: orderId });
  },
};
