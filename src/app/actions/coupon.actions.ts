"use server";

import { getSessionUser } from "@/lib/auth.guard";
import { couponService } from "@/lib/services/coupon.service";
import { couponLookupSchema } from "@/lib/validation/coupon.schema";

export async function validateCouponAction(formData: unknown) {
  try {
    const validated = couponLookupSchema.parse(formData);
    const user = await getSessionUser();
    const result = await couponService.validateCoupon(validated.code, validated.order_total, user?.id || undefined);
    return {
      success: true,
      data: {
        code: result.coupon?.code,
        title: result.coupon?.title,
        discountType: result.coupon?.discount_type,
        discountValue: result.coupon?.discount_value,
        discountTotal: result.discountTotal,
        minimumOrderValue: result.coupon?.minimum_order_value,
        maximumDiscount: result.coupon?.maximum_discount,
      },
    };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Validating coupon failed",
    };
  }
}
