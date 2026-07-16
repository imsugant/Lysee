import crypto from "crypto";
import { env } from "../env";
import { logger } from "../logger";
import { PaymentError, WebhookError, ValidationError } from "../errors";
import { paymentRepository } from "../repositories/payment.repository";
import { orderService } from "./order.service";
import { couponService } from "./coupon.service";
import { emailService } from "./email.service";
import { auditService } from "./audit.service";
import { userRepository } from "../repositories/user.repository";
import { PaymentMethod } from "../commerce-statuses";
import { PaymentRequestInput, RazorpayVerificationInput } from "../validation/payment.schema";

export type PaymentSessionResult = {
  order: Awaited<ReturnType<typeof orderService.createPendingOrder>>;
  payment: Awaited<ReturnType<typeof paymentRepository.createPayment>>;
  razorpayOrder: {
    id: string;
    amount: number;
    currency: string;
    receipt: string;
    status: string;
  };
  keyId?: string;
};

export type PaymentVerificationResult = {
  order: Awaited<ReturnType<typeof orderService.confirmOrderPayment>>;
  payment: Awaited<ReturnType<typeof paymentRepository.updatePayment>>;
  couponApplied: boolean;
};

type PaymentGatewayOrder = {
  id: string;
  amount: number;
  currency: string;
  receipt: string;
  status: string;
};

const requireRazorpayKeys = () => {
  if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET) {
    throw new PaymentError("Razorpay credentials are not configured.");
  }
  return {
    keyId: env.RAZORPAY_KEY_ID,
    keySecret: env.RAZORPAY_KEY_SECRET,
  };
};

const createGatewayOrder = async (amountInRupees: number, receipt: string): Promise<PaymentGatewayOrder> => {
  const { keyId, keySecret } = requireRazorpayKeys();
  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: Math.round(amountInRupees * 100),
      currency: "INR",
      receipt,
      payment_capture: 1,
    }),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new PaymentError(`Razorpay order creation failed: ${message}`);
  }

  return response.json();
};

const verifyPaymentSignature = (payload: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
  const { keySecret } = requireRazorpayKeys();
  const expectedSignature = crypto
    .createHmac("sha256", keySecret)
    .update(`${payload.razorpay_order_id}|${payload.razorpay_payment_id}`)
    .digest("hex");

  const expectedBuffer = Buffer.from(expectedSignature);
  const actualBuffer = Buffer.from(payload.razorpay_signature);
  if (expectedBuffer.length !== actualBuffer.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuffer, actualBuffer);
};

const normalizeWebhookSignature = (rawBody: string) => {
  const secret = env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) {
    throw new WebhookError("Razorpay webhook secret is not configured.");
  }
  return crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
};

const recordPaymentAttempt = async (
  paymentId: string,
  attemptNumber: number,
  status: string,
  requestPayload: Record<string, unknown>,
  responsePayload?: Record<string, unknown>
) => {
  await paymentRepository.createPaymentAttempt(
    {
      payment_id: paymentId,
      attempt_number: attemptNumber,
      status,
      request_payload: requestPayload as any,
      response_payload: responsePayload as any,
    },
    { admin: true }
  );
};

const getNextAttemptNumber = async (paymentId: string) => {
  const latestAttempt = await paymentRepository.getLatestAttemptByPaymentId(paymentId, { admin: true });
  return latestAttempt ? latestAttempt.attempt_number + 1 : 1;
};

const resolveCustomerEmail = async (userId: string) => {
  const profile = await userRepository.getProfileById(userId);
  if (!profile?.email) {
    throw new ValidationError("Customer email address could not be resolved.");
  }
  return profile.email;
};

const finalizeCapturedPayment = async (
  payment: NonNullable<Awaited<ReturnType<typeof paymentRepository.getPaymentByOrderId>>>,
  details: {
    razorpayPaymentId: string;
    razorpaySignature?: string | null;
    gatewayResponse: Record<string, unknown>;
  },
  options?: { admin?: boolean }
) => {
  const current = await paymentRepository.getPaymentById(payment.id, { admin: true });
  if (current?.status === "captured" && current.razorpay_payment_id === details.razorpayPaymentId) {
    const existingOrder = await orderService.getOrder(payment.user_id, payment.order_id);
    return { order: existingOrder, payment: current, couponApplied: Boolean(existingOrder.coupon_id) };
  }

  const updatedPayment = await paymentRepository.updatePayment(
    payment.id,
    {
      razorpay_payment_id: details.razorpayPaymentId,
      razorpay_signature: details.razorpaySignature || payment.razorpay_signature,
      status: "captured",
      gateway_response: details.gatewayResponse as any,
      captured_at: new Date().toISOString(),
    },
    { admin: true }
  );

  const confirmedOrder = await orderService.confirmOrderPayment(payment.user_id, payment.order_id, { admin: true });

  let couponApplied = false;
  if (confirmedOrder.coupon_id) {
    try {
      await couponService.redeemCoupon(confirmedOrder.coupon_id, payment.user_id, confirmedOrder.id, updatedPayment.id);
      couponApplied = true;
    } catch (err) {
      logger.warn("Coupon redemption skipped after payment confirmation", {
        order_id: confirmedOrder.id,
        coupon_id: confirmedOrder.coupon_id,
        error: err instanceof Error ? err.message : "unknown",
      });
    }
  }

  const customerEmail = await resolveCustomerEmail(payment.user_id);
  await emailService.sendOrderConfirmation(customerEmail, {
    orderNumber: confirmedOrder.order_number,
    amount: confirmedOrder.grand_total,
    paymentMethod: payment.method,
    couponCode: confirmedOrder.coupon_code,
    previewText: `Payment successful for ${confirmedOrder.order_number}`,
  });

  await emailService.sendPaymentSuccess(customerEmail, {
    orderNumber: confirmedOrder.order_number,
    amount: confirmedOrder.grand_total,
    paymentMethod: payment.method,
    couponCode: confirmedOrder.coupon_code,
    previewText: `Payment captured for ${confirmedOrder.order_number}`,
  });

  await auditService.logAction("PAYMENT_SUCCESS", payment.user_id, {
    payment_id: payment.id,
    order_id: confirmedOrder.id,
    razorpay_payment_id: details.razorpayPaymentId,
  });

  return {
    order: confirmedOrder,
    payment: updatedPayment,
    couponApplied,
  };
};

export const paymentService = {
  createPaymentSession: async (userId: string, payload: PaymentRequestInput): Promise<PaymentSessionResult> => {
    const orderDraft = await orderService.buildOrderDraft(payload.items);
    let discountTotal = 0;
    let couponId: string | null = null;
    let couponCode: string | null = null;

    if (payload.coupon_code) {
      const couponResult = await couponService.validateCoupon(payload.coupon_code, orderDraft.totals.subtotal, userId);
      discountTotal = couponResult.discountTotal;
      couponId = couponResult.coupon?.id || null;
      couponCode = couponResult.coupon?.code || null;
    }

    const pendingOrder = await orderService.createPendingOrder(userId, payload.address_id, payload.items, {
      couponId,
      couponCode,
      discountTotal,
    });

    const payment = await paymentRepository.createPayment(
      {
        order_id: pendingOrder.id,
        user_id: userId,
        status: "created",
        method: payload.payment_method,
        amount: pendingOrder.grand_total,
        currency: "INR",
        gateway_response: null,
      },
      { admin: true }
    );

    const gatewayOrder = await createGatewayOrder(pendingOrder.grand_total, pendingOrder.order_number);
    const attemptNumber = await getNextAttemptNumber(payment.id);

    const updatedPayment = await paymentRepository.updatePayment(
      payment.id,
      {
        razorpay_order_id: gatewayOrder.id,
        status: "pending",
        gateway_response: gatewayOrder as any,
      },
      { admin: true }
    );

    await recordPaymentAttempt(
      payment.id,
      attemptNumber,
      "pending",
      {
        order_id: pendingOrder.id,
        payment_method: payload.payment_method,
        coupon_code: couponCode,
      },
      gatewayOrder as any
    );

    await auditService.logAction("PAYMENT_CREATED", userId, {
      order_id: pendingOrder.id,
      payment_id: payment.id,
      razorpay_order_id: gatewayOrder.id,
      amount: pendingOrder.grand_total,
    });

    return {
      order: pendingOrder,
      payment: updatedPayment,
      razorpayOrder: gatewayOrder,
      keyId: env.RAZORPAY_KEY_ID,
    };
  },

  retryPayment: async (userId: string, orderId: string, paymentMethod?: PaymentMethod): Promise<PaymentSessionResult> => {
    const order = await orderService.getOrder(userId, orderId);
    const resolvedPaymentMethod = paymentMethod || "upi";
    const existingPayment = await paymentRepository.getPaymentByOrderId(orderId, { admin: true });
    const gatewayOrder = await createGatewayOrder(order.grand_total, order.order_number);

    if (existingPayment) {
      const updatedPayment = await paymentRepository.updatePayment(
        existingPayment.id,
        {
          status: "pending",
          method: resolvedPaymentMethod,
          razorpay_order_id: gatewayOrder.id,
          razorpay_payment_id: null,
          razorpay_signature: null,
          gateway_response: gatewayOrder as any,
        },
        { admin: true }
      );

      const attemptNumber = await getNextAttemptNumber(existingPayment.id);
      await recordPaymentAttempt(
        existingPayment.id,
        attemptNumber,
        "pending",
        {
          order_id: orderId,
          retry: true,
          payment_method: resolvedPaymentMethod,
        },
        gatewayOrder as any
      );

      return {
        order,
        payment: updatedPayment,
        razorpayOrder: gatewayOrder,
        keyId: env.RAZORPAY_KEY_ID,
      };
    }

    const payment = await paymentRepository.createPayment(
      {
        order_id: orderId,
        user_id: userId,
        status: "pending",
        method: resolvedPaymentMethod,
        amount: order.grand_total,
        currency: "INR",
        razorpay_order_id: gatewayOrder.id,
        gateway_response: gatewayOrder as any,
      },
      { admin: true }
    );

    await recordPaymentAttempt(
      payment.id,
      1,
      "pending",
      {
        order_id: orderId,
        retry: false,
        payment_method: resolvedPaymentMethod,
      },
      gatewayOrder as any
    );

    return {
      order,
      payment,
      razorpayOrder: gatewayOrder,
      keyId: env.RAZORPAY_KEY_ID,
    };
  },

  verifyPayment: async (userId: string, payload: RazorpayVerificationInput, options?: { admin?: boolean }): Promise<PaymentVerificationResult> => {
    const payment = await paymentRepository.getPaymentByOrderId(payload.order_id, { admin: true });
    if (!payment) {
      throw new PaymentError("Payment record not found.", "PAYMENT_VERIFICATION_FAILED", 404);
    }

    if (!options?.admin && payment.user_id !== userId) {
      throw new PaymentError("Payment verification is not allowed for this account.", "PAYMENT_VERIFICATION_FAILED", 403);
    }

    if (payment.status === "captured" && payment.razorpay_payment_id === payload.razorpay_payment_id) {
      const existingOrder = await orderService.getOrder(payment.user_id, payment.order_id);
      return { order: existingOrder as any, payment, couponApplied: Boolean(existingOrder.coupon_id) };
    }

    if (payment.razorpay_order_id !== payload.razorpay_order_id) {
      throw new PaymentError("Razorpay order mismatch.", "PAYMENT_VERIFICATION_FAILED", 400);
    }

    if (!verifyPaymentSignature(payload)) {
      throw new PaymentError("Payment signature verification failed.", "PAYMENT_VERIFICATION_FAILED", 400);
    }

    return finalizeCapturedPayment(
      payment,
      {
        razorpayPaymentId: payload.razorpay_payment_id,
        razorpaySignature: payload.razorpay_signature,
        gatewayResponse: { verification: payload },
      },
      options
    );
  },

  handleWebhook: async (rawBody: string, signatureHeader: string | null) => {
    if (!signatureHeader) {
      throw new WebhookError("Razorpay signature header is missing.");
    }

    const expectedSignature = normalizeWebhookSignature(rawBody);
    if (expectedSignature !== signatureHeader) {
      throw new WebhookError("Webhook signature verification failed.");
    }

    const providerEventId = crypto.createHash("sha256").update(rawBody).digest("hex");
    const duplicateEvent = await paymentRepository.getPaymentEventByProviderId(providerEventId, { admin: true });
    if (duplicateEvent) {
      logger.info("Duplicate payment webhook ignored", { providerEventId });
      return { ignored: true, reason: "duplicate" };
    }

    const payload = JSON.parse(rawBody) as any;
    const eventType = payload.event as string;
    const paymentEntity = payload?.payload?.payment?.entity || payload?.payload?.payment_link?.entity || null;
    const orderEntity = payload?.payload?.order?.entity || null;

    const matchedOrderId = paymentEntity?.order_id || paymentEntity?.notes?.order_id || orderEntity?.notes?.order_id || null;
    const matchedPayment = matchedOrderId
      ? await paymentRepository.getPaymentByOrderId(matchedOrderId, { admin: true })
      : paymentEntity?.id
      ? await paymentRepository.getPaymentByRazorpayPaymentId(paymentEntity.id, { admin: true })
      : null;

    const paymentId = matchedPayment?.id || null;
    const orderId = matchedPayment?.order_id || matchedOrderId || null;

    await auditService.logAction("WEBHOOK_RECEIVED", "razorpay", {
      event_type: eventType,
      payment_id: paymentId,
      order_id: orderId,
    });

    await paymentRepository.createPaymentEvent(
      {
        payment_id: paymentId,
        order_id: orderId,
        event_type: eventType,
        provider_event_id: providerEventId,
        payload: payload as any,
        processed_at: new Date().toISOString(),
      },
      { admin: true }
    );

    if (!matchedPayment || !orderId) {
      throw new WebhookError("Webhook payload did not include a known payment reference.");
    }

    if (eventType === "payment.captured" || eventType === "order.paid") {
      if (!paymentEntity?.id) {
        throw new WebhookError("Captured payment payload is incomplete.");
      }

      return finalizeCapturedPayment(
        matchedPayment,
        {
          razorpayPaymentId: paymentEntity.id,
          gatewayResponse: payload as any,
        },
        { admin: true }
      );
    }

    if (eventType === "payment.failed" || eventType === "payment.cancelled") {
      const updatedPayment = await paymentRepository.updatePayment(
        matchedPayment.id,
        {
          status: eventType === "payment.failed" ? "failed" : "cancelled",
          gateway_response: payload as any,
        },
        { admin: true }
      );
      await orderService.cancelOrder(matchedPayment.user_id, matchedPayment.order_id);
      await auditService.logAction(eventType === "payment.failed" ? "PAYMENT_FAILED" : "PAYMENT_CANCELLED", matchedPayment.user_id, {
        payment_id: matchedPayment.id,
        order_id: matchedPayment.order_id,
      });
      return { payment: updatedPayment, ignored: false };
    }

    if (eventType === "payment.authorized") {
      const updatedPayment = await paymentRepository.updatePayment(
        matchedPayment.id,
        {
          status: "authorized",
          gateway_response: payload as any,
        },
        { admin: true }
      );
      return { payment: updatedPayment, ignored: false };
    }

    return { ignored: true, eventType };
  },
};
