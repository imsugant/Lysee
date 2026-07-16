import { createAdminClient, createServerActionClient } from "../supabase";
import { DatabaseError } from "../errors";
import { Database } from "../types/database.types";

type OrderRow = Database["public"]["Tables"]["orders"]["Row"];
type OrderInsert = Database["public"]["Tables"]["orders"]["Insert"];
type OrderUpdate = Database["public"]["Tables"]["orders"]["Update"];
type OrderItemRow = Database["public"]["Tables"]["order_items"]["Row"];
type OrderItemInsert = Database["public"]["Tables"]["order_items"]["Insert"];

export type OrderWithItems = OrderRow & {
  items: OrderItemRow[];
};

type RepositoryOptions = {
  admin?: boolean;
};

const getClient = (options?: RepositoryOptions) => {
  return options?.admin ? createAdminClient() : createServerActionClient();
};

export const orderRepository = {
  createOrder: async (order: OrderInsert, options?: RepositoryOptions): Promise<OrderRow> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("orders")
      .insert(order)
      .select("*")
      .single();
    if (error) {
      throw new DatabaseError(`Failed to insert order: ${error.message}`);
    }
    return data;
  },

  createOrderItems: async (items: OrderItemInsert[], options?: RepositoryOptions): Promise<OrderItemRow[]> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("order_items")
      .insert(items)
      .select("*");
    if (error) {
      throw new DatabaseError(`Failed to insert order items: ${error.message}`);
    }
    return data || [];
  },

  getOrderById: async (id: string, options?: RepositoryOptions): Promise<OrderWithItems | null> => {
    const supabase = getClient(options);
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (orderError) {
      throw new DatabaseError(`Failed to fetch order: ${orderError.message}`);
    }
    if (!order) return null;

    const { data: items, error: itemsError } = await supabase
      .from("order_items")
      .select("*")
      .eq("order_id", id);
    if (itemsError) {
      throw new DatabaseError(`Failed to fetch order items: ${itemsError.message}`);
    }

    return {
      ...order,
      items: items || [],
    };
  },

  getOrdersByUserId: async (userId: string, options?: RepositoryOptions): Promise<OrderWithItems[]> => {
    const supabase = getClient(options);
    const { data: orders, error: ordersError } = await supabase
      .from("orders")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });
    if (ordersError) {
      throw new DatabaseError(`Failed to list user orders: ${ordersError.message}`);
    }

    if (orders.length === 0) return [];

    const orderIds = orders.map((o) => o.id);
    const { data: items, error: itemsError } = await supabase
      .from("order_items")
      .select("*")
      .in("order_id", orderIds);
    if (itemsError) {
      throw new DatabaseError(`Failed to load order items batch: ${itemsError.message}`);
    }

    return orders.map((order) => ({
      ...order,
      items: (items || []).filter((item) => item.order_id === order.id),
    }));
  },

  updateOrderStatus: async (id: string, status: string, options?: RepositoryOptions): Promise<OrderRow> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("orders")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select("*")
      .single();
    if (error) {
      throw new DatabaseError(`Failed to update order status: ${error.message}`);
    }
    return data;
  },

  countOrdersToday: async (options?: RepositoryOptions): Promise<number> => {
    const supabase = getClient(options);
    
    // Get start and end of today in UTC bounds
    const todayStart = new Date();
    todayStart.setUTCHours(0, 0, 0, 0);
    const todayEnd = new Date();
    todayEnd.setUTCHours(23, 59, 59, 999);

    const { data, error, count } = await supabase
      .from("orders")
      .select("id", { count: "exact", head: true })
      .gte("created_at", todayStart.toISOString())
      .lte("created_at", todayEnd.toISOString());

    if (error) {
      throw new DatabaseError(`Failed to calculate orders sequence: ${error.message}`);
    }
    return count || 0;
  }
};
