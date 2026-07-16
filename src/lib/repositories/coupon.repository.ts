import { createAdminClient, createServerActionClient } from "../supabase";
import { DatabaseError } from "../errors";
import { Database } from "../types/database.types";

type CouponRow = Database["public"]["Tables"]["coupons"]["Row"];
type CouponInsert = Database["public"]["Tables"]["coupons"]["Insert"];
type CouponUpdate = Database["public"]["Tables"]["coupons"]["Update"];
type CouponRedemptionRow = Database["public"]["Tables"]["coupon_redemptions"]["Row"];
type CouponRedemptionInsert = Database["public"]["Tables"]["coupon_redemptions"]["Insert"];

type RepositoryOptions = {
  admin?: boolean;
};

const getClient = (options?: RepositoryOptions) => {
  return options?.admin ? createAdminClient() : createServerActionClient();
};

export const couponRepository = {
  getCouponByCode: async (code: string, options?: RepositoryOptions): Promise<CouponRow | null> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("coupons")
      .select("*")
      .eq("code", code.toUpperCase())
      .maybeSingle();
    if (error) {
      throw new DatabaseError(`Failed to fetch coupon: ${error.message}`);
    }
    return data;
  },

  createCoupon: async (coupon: CouponInsert, options?: RepositoryOptions): Promise<CouponRow> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("coupons")
      .insert(coupon)
      .select("*")
      .single();
    if (error) {
      throw new DatabaseError(`Failed to create coupon: ${error.message}`);
    }
    return data;
  },

  updateCoupon: async (id: string, payload: CouponUpdate, options?: RepositoryOptions): Promise<CouponRow> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("coupons")
      .update({ ...payload, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select("*")
      .single();
    if (error) {
      throw new DatabaseError(`Failed to update coupon: ${error.message}`);
    }
    return data;
  },

  countRedemptionsByCouponId: async (couponId: string, options?: RepositoryOptions): Promise<number> => {
    const supabase = getClient(options);
    const { count, error } = await supabase
      .from("coupon_redemptions")
      .select("id", { count: "exact", head: true })
      .eq("coupon_id", couponId);
    if (error) {
      throw new DatabaseError(`Failed to count coupon redemptions: ${error.message}`);
    }
    return count || 0;
  },

  countRedemptionsByCouponAndUser: async (couponId: string, userId: string, options?: RepositoryOptions): Promise<number> => {
    const supabase = getClient(options);
    const { count, error } = await supabase
      .from("coupon_redemptions")
      .select("id", { count: "exact", head: true })
      .eq("coupon_id", couponId)
      .eq("user_id", userId);
    if (error) {
      throw new DatabaseError(`Failed to count user coupon redemptions: ${error.message}`);
    }
    return count || 0;
  },

  createRedemption: async (redemption: CouponRedemptionInsert, options?: RepositoryOptions): Promise<CouponRedemptionRow> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("coupon_redemptions")
      .insert(redemption)
      .select("*")
      .single();
    if (error) {
      throw new DatabaseError(`Failed to create coupon redemption: ${error.message}`);
    }
    return data;
  },

  incrementUsageCount: async (couponId: string, currentUsageCount: number, options?: RepositoryOptions): Promise<void> => {
    const supabase = getClient(options);
    const { error } = await supabase
      .from("coupons")
      .update({
        usage_count: currentUsageCount + 1,
        updated_at: new Date().toISOString(),
      })
      .eq("id", couponId);
    if (error) {
      throw new DatabaseError(`Failed to update coupon usage count: ${error.message}`);
    }
  },
};
