import { couponRepository } from "../repositories/coupon.repository";
import { CouponError } from "../errors";
import { auditService } from "./audit.service";
import { CouponDiscountType } from "../commerce-statuses";

type CouponValidationResult = {
  coupon: Awaited<ReturnType<typeof couponRepository.getCouponByCode>>;
  discountTotal: number;
};

const calculateDiscount = (
  discountType: CouponDiscountType,
  discountValue: number,
  orderTotal: number,
  maximumDiscount: number | null
) => {
  let discount = 0;

  if (discountType === "percentage") {
    discount = Math.round((orderTotal * discountValue) / 100);
  } else {
    discount = discountValue;
  }

  if (maximumDiscount && maximumDiscount > 0) {
    discount = Math.min(discount, maximumDiscount);
  }

  return Math.min(discount, orderTotal);
};

export const couponService = {
  validateCoupon: async (
    code: string,
    orderTotal: number,
    userId?: string
  ): Promise<CouponValidationResult> => {
    const normalizedCode = code.trim().toUpperCase();
    const coupon = await couponRepository.getCouponByCode(normalizedCode, { admin: true });

    if (!coupon) {
      throw new CouponError("Coupon code is invalid.");
    }

    if (!coupon.is_active) {
      throw new CouponError("Coupon is inactive.");
    }

    if (coupon.expiry_at && new Date(coupon.expiry_at).getTime() < Date.now()) {
      throw new CouponError("Coupon has expired.");
    }

    if (coupon.minimum_order_value > orderTotal) {
      throw new CouponError(`Minimum order value of ${coupon.minimum_order_value} is required.`);
    }

    const globalRedemptions = await couponRepository.countRedemptionsByCouponId(coupon.id, { admin: true });
    if (coupon.usage_limit && globalRedemptions >= coupon.usage_limit) {
      throw new CouponError("Coupon usage limit reached.");
    }

    if (coupon.global_limit && globalRedemptions >= coupon.global_limit) {
      throw new CouponError("Coupon global limit reached.");
    }

    if (userId) {
      const userRedemptions = await couponRepository.countRedemptionsByCouponAndUser(coupon.id, userId, { admin: true });
      if (coupon.per_user_limit && userRedemptions >= coupon.per_user_limit) {
        throw new CouponError("Coupon usage limit reached for this account.");
      }
    }

    const discountTotal = calculateDiscount(
      coupon.discount_type as CouponDiscountType,
      coupon.discount_value,
      orderTotal,
      coupon.maximum_discount
    );

    if (discountTotal <= 0) {
      throw new CouponError("Coupon does not provide a valid discount.");
    }

    await auditService.logAction("COUPON_APPLIED", userId || "guest", {
      coupon_id: coupon.id,
      code: coupon.code,
      discount_total: discountTotal,
      order_total: orderTotal,
    });

    return { coupon, discountTotal };
  },

  redeemCoupon: async (couponId: string, userId: string, orderId: string, paymentId: string | null) => {
    const currentUsageCount = await couponRepository.countRedemptionsByCouponId(couponId, { admin: true });
    await couponRepository.createRedemption(
      {
        coupon_id: couponId,
        user_id: userId,
        order_id: orderId,
        payment_id: paymentId,
      },
      { admin: true }
    );
    await couponRepository.incrementUsageCount(couponId, currentUsageCount, { admin: true });
  },
};
