import { createAdminClient, createServerActionClient } from "../supabase";
import { DatabaseError } from "../errors";
import { Database } from "../types/database.types";

type PaymentRow = Database["public"]["Tables"]["payments"]["Row"];
type PaymentInsert = Database["public"]["Tables"]["payments"]["Insert"];
type PaymentUpdate = Database["public"]["Tables"]["payments"]["Update"];
type PaymentAttemptRow = Database["public"]["Tables"]["payment_attempts"]["Row"];
type PaymentAttemptInsert = Database["public"]["Tables"]["payment_attempts"]["Insert"];
type PaymentEventRow = Database["public"]["Tables"]["payment_events"]["Row"];
type PaymentEventInsert = Database["public"]["Tables"]["payment_events"]["Insert"];

type RepositoryOptions = {
  admin?: boolean;
};

const getClient = (options?: RepositoryOptions) => {
  return options?.admin ? createAdminClient() : createServerActionClient();
};

export const paymentRepository = {
  createPayment: async (payment: PaymentInsert, options?: RepositoryOptions): Promise<PaymentRow> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("payments")
      .insert(payment)
      .select("*")
      .single();
    if (error) {
      throw new DatabaseError(`Failed to create payment record: ${error.message}`);
    }
    return data;
  },

  updatePayment: async (id: string, payload: PaymentUpdate, options?: RepositoryOptions): Promise<PaymentRow> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("payments")
      .update({ ...payload, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select("*")
      .single();
    if (error) {
      throw new DatabaseError(`Failed to update payment record: ${error.message}`);
    }
    return data;
  },

  getPaymentById: async (id: string, options?: RepositoryOptions): Promise<PaymentRow | null> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("payments")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error) {
      throw new DatabaseError(`Failed to fetch payment record: ${error.message}`);
    }
    return data;
  },

  getPaymentByOrderId: async (orderId: string, options?: RepositoryOptions): Promise<PaymentRow | null> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("payments")
      .select("*")
      .eq("order_id", orderId)
      .maybeSingle();
    if (error) {
      throw new DatabaseError(`Failed to fetch payment by order: ${error.message}`);
    }
    return data;
  },

  getPaymentByRazorpayOrderId: async (razorpayOrderId: string, options?: RepositoryOptions): Promise<PaymentRow | null> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("payments")
      .select("*")
      .eq("razorpay_order_id", razorpayOrderId)
      .maybeSingle();
    if (error) {
      throw new DatabaseError(`Failed to fetch payment by Razorpay order ID: ${error.message}`);
    }
    return data;
  },

  getPaymentByRazorpayPaymentId: async (razorpayPaymentId: string, options?: RepositoryOptions): Promise<PaymentRow | null> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("payments")
      .select("*")
      .eq("razorpay_payment_id", razorpayPaymentId)
      .maybeSingle();
    if (error) {
      throw new DatabaseError(`Failed to fetch payment by Razorpay payment ID: ${error.message}`);
    }
    return data;
  },

  createPaymentAttempt: async (attempt: PaymentAttemptInsert, options?: RepositoryOptions): Promise<PaymentAttemptRow> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("payment_attempts")
      .insert(attempt)
      .select("*")
      .single();
    if (error) {
      throw new DatabaseError(`Failed to create payment attempt: ${error.message}`);
    }
    return data;
  },

  getLatestAttemptByPaymentId: async (paymentId: string, options?: RepositoryOptions): Promise<PaymentAttemptRow | null> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("payment_attempts")
      .select("*")
      .eq("payment_id", paymentId)
      .order("attempt_number", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (error) {
      throw new DatabaseError(`Failed to fetch latest payment attempt: ${error.message}`);
    }
    return data;
  },

  createPaymentEvent: async (event: PaymentEventInsert, options?: RepositoryOptions): Promise<PaymentEventRow> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("payment_events")
      .insert(event)
      .select("*")
      .single();
    if (error) {
      throw new DatabaseError(`Failed to record payment event: ${error.message}`);
    }
    return data;
  },

  getPaymentEventByProviderId: async (providerEventId: string, options?: RepositoryOptions): Promise<PaymentEventRow | null> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("payment_events")
      .select("*")
      .eq("provider_event_id", providerEventId)
      .maybeSingle();
    if (error) {
      throw new DatabaseError(`Failed to fetch payment event: ${error.message}`);
    }
    return data;
  },
};
