import { createServerActionClient } from "../supabase";
import { DatabaseError } from "../errors";
import { Database } from "../types/database.types";

type CartRow = Database["public"]["Tables"]["carts"]["Row"];
type CartInsert = Database["public"]["Tables"]["carts"]["Insert"];
type CartItemRow = Database["public"]["Tables"]["cart_items"]["Row"];
type CartItemInsert = Database["public"]["Tables"]["cart_items"]["Insert"];

export const cartRepository = {
  getCartByUserId: async (userId: string): Promise<CartRow | null> => {
    const supabase = createServerActionClient();
    const { data, error } = await supabase
      .from("carts")
      .select("*")
      .eq("user_id", userId)
      .single();
    if (error && error.code !== "PGRST116") {
      throw new DatabaseError(`Failed to fetch user cart: ${error.message}`);
    }
    return data;
  },

  getCartBySessionId: async (sessionId: string): Promise<CartRow | null> => {
    const supabase = createServerActionClient();
    const { data, error } = await supabase
      .from("carts")
      .select("*")
      .eq("session_id", sessionId)
      .single();
    if (error && error.code !== "PGRST116") {
      throw new DatabaseError(`Failed to fetch session cart: ${error.message}`);
    }
    return data;
  },

  createCart: async (cart: CartInsert): Promise<CartRow> => {
    const supabase = createServerActionClient();
    const { data, error } = await supabase
      .from("carts")
      .insert(cart)
      .select("*")
      .single();
    if (error) {
      throw new DatabaseError(`Failed to create cart container: ${error.message}`);
    }
    return data;
  },

  getCartItems: async (cartId: string): Promise<CartItemRow[]> => {
    const supabase = createServerActionClient();
    const { data, error } = await supabase
      .from("cart_items")
      .select("*")
      .eq("cart_id", cartId)
      .order("created_at", { ascending: true });
    if (error) {
      throw new DatabaseError(`Failed to load cart items: ${error.message}`);
    }
    return data || [];
  },

  getCartItemByVariant: async (cartId: string, variantId: string): Promise<CartItemRow | null> => {
    const supabase = createServerActionClient();
    const { data, error } = await supabase
      .from("cart_items")
      .select("*")
      .eq("cart_id", cartId)
      .eq("variant_id", variantId)
      .single();
    if (error && error.code !== "PGRST116") {
      throw new DatabaseError(`Failed to find cart item variant: ${error.message}`);
    }
    return data;
  },

  addCartItem: async (item: CartItemInsert): Promise<CartItemRow> => {
    const supabase = createServerActionClient();
    const { data, error } = await supabase
      .from("cart_items")
      .insert(item)
      .select("*")
      .single();
    if (error) {
      throw new DatabaseError(`Failed to add item to cart: ${error.message}`);
    }
    return data;
  },

  updateCartItemQuantity: async (id: string, quantity: number): Promise<CartItemRow> => {
    const supabase = createServerActionClient();
    const { data, error } = await supabase
      .from("cart_items")
      .update({ quantity, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select("*")
      .single();
    if (error) {
      throw new DatabaseError(`Failed to update cart item quantity: ${error.message}`);
    }
    return data;
  },

  deleteCartItem: async (id: string): Promise<void> => {
    const supabase = createServerActionClient();
    const { error } = await supabase
      .from("cart_items")
      .delete()
      .eq("id", id);
    if (error) {
      throw new DatabaseError(`Failed to delete cart item: ${error.message}`);
    }
  },

  clearCart: async (cartId: string): Promise<void> => {
    const supabase = createServerActionClient();
    const { error } = await supabase
      .from("cart_items")
      .delete()
      .eq("cart_id", cartId);
    if (error) {
      throw new DatabaseError(`Failed to clear cart: ${error.message}`);
    }
  },

  deleteCart: async (cartId: string): Promise<void> => {
    const supabase = createServerActionClient();
    const { error } = await supabase
      .from("carts")
      .delete()
      .eq("id", cartId);
    if (error) {
      throw new DatabaseError(`Failed to delete cart: ${error.message}`);
    }
  }
};
