import { createServerActionClient } from "../supabase";
import { DatabaseError } from "../errors";
import { Database } from "../types/database.types";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];
type ProfileInsert = Database["public"]["Tables"]["profiles"]["Insert"];
type ProfileUpdate = Database["public"]["Tables"]["profiles"]["Update"];
type AddressRow = Database["public"]["Tables"]["addresses"]["Row"];
type AddressInsert = Database["public"]["Tables"]["addresses"]["Insert"];
type AddressUpdate = Database["public"]["Tables"]["addresses"]["Update"];

export const userRepository = {
  getProfileById: async (id: string): Promise<ProfileRow | null> => {
    const supabase = createServerActionClient();
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", id)
      .single();
    if (error && error.code !== "PGRST116") {
      throw new DatabaseError(`Failed to fetch user profile: ${error.message}`);
    }
    return data;
  },

  createProfile: async (profile: ProfileInsert): Promise<ProfileRow> => {
    const supabase = createServerActionClient();
    const { data, error } = await supabase
      .from("profiles")
      .insert(profile)
      .select("*")
      .single();
    if (error) {
      throw new DatabaseError(`Failed to create profile: ${error.message}`);
    }
    return data;
  },

  updateProfile: async (id: string, updates: ProfileUpdate): Promise<ProfileRow> => {
    const supabase = createServerActionClient();
    const { data, error } = await supabase
      .from("profiles")
      .update(updates)
      .eq("id", id)
      .select("*")
      .single();
    if (error) {
      throw new DatabaseError(`Failed to update profile: ${error.message}`);
    }
    return data;
  },

  getAddressesByUserId: async (userId: string): Promise<AddressRow[]> => {
    const supabase = createServerActionClient();
    const { data, error } = await supabase
      .from("addresses")
      .select("*")
      .eq("user_id", userId)
      .order("is_default", { ascending: false })
      .order("created_at", { ascending: false });
    if (error) {
      throw new DatabaseError(`Failed to load addresses: ${error.message}`);
    }
    return data || [];
  },

  getAddressById: async (id: string): Promise<AddressRow | null> => {
    const supabase = createServerActionClient();
    const { data, error } = await supabase
      .from("addresses")
      .select("*")
      .eq("id", id)
      .single();
    if (error && error.code !== "PGRST116") {
      throw new DatabaseError(`Failed to load address by id: ${error.message}`);
    }
    return data;
  },

  createAddress: async (address: AddressInsert): Promise<AddressRow> => {
    const supabase = createServerActionClient();
    const { data, error } = await supabase
      .from("addresses")
      .insert(address)
      .select("*")
      .single();
    if (error) {
      throw new DatabaseError(`Failed to create address: ${error.message}`);
    }
    return data;
  },

  updateAddress: async (id: string, updates: AddressUpdate): Promise<AddressRow> => {
    const supabase = createServerActionClient();
    const { data, error } = await supabase
      .from("addresses")
      .update(updates)
      .eq("id", id)
      .select("*")
      .single();
    if (error) {
      throw new DatabaseError(`Failed to update address: ${error.message}`);
    }
    return data;
  },

  clearDefaultAddress: async (userId: string): Promise<void> => {
    const supabase = createServerActionClient();
    const { error } = await supabase
      .from("addresses")
      .update({ is_default: false })
      .eq("user_id", userId);
    if (error) {
      throw new DatabaseError(`Failed to clear default address: ${error.message}`);
    }
  },

  deleteAddress: async (id: string): Promise<void> => {
    const supabase = createServerActionClient();
    const { error } = await supabase
      .from("addresses")
      .delete()
      .eq("id", id);
    if (error) {
      throw new DatabaseError(`Failed to delete address: ${error.message}`);
    }
  }
};
