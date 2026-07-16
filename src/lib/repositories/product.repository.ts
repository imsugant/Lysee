import { createAdminClient, createServerActionClient } from "../supabase";
import { DatabaseError } from "../errors";
import { Database } from "../types/database.types";

type ProductRow = Database["public"]["Tables"]["products"]["Row"];
type VariantRow = Database["public"]["Tables"]["product_variants"]["Row"];
type ImageRow = Database["public"]["Tables"]["product_images"]["Row"];
type InventoryRow = Database["public"]["Tables"]["inventory"]["Row"];

export type ProductWithDetails = ProductRow & {
  images: ImageRow[];
  variants: (VariantRow & { inventory: InventoryRow | null })[];
};

type RepositoryOptions = {
  admin?: boolean;
};

const getClient = (options?: RepositoryOptions) => {
  return options?.admin ? createAdminClient() : createServerActionClient();
};

export const productRepository = {
  getProductById: async (id: string, options?: RepositoryOptions): Promise<ProductWithDetails | null> => {
    const supabase = getClient(options);
    
    // Fetch product
    const { data: product, error: prodError } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single();

    if (prodError) {
      if (prodError.code === "PGRST116") return null;
      throw new DatabaseError(`Failed to fetch product details: ${prodError.message}`);
    }

    // Fetch images
    const { data: images, error: imgError } = await supabase
      .from("product_images")
      .select("*")
      .eq("product_id", id)
      .order("position", { ascending: true });

    if (imgError) {
      throw new DatabaseError(`Failed to load product images: ${imgError.message}`);
    }

    // Fetch variants
    const { data: variants, error: varError } = await supabase
      .from("product_variants")
      .select("*")
      .eq("product_id", id);

    if (varError) {
      throw new DatabaseError(`Failed to load product variants: ${varError.message}`);
    }

    // Fetch variant inventories
    const variantIds = variants.map((v) => v.id);
    let inventories: InventoryRow[] = [];
    if (variantIds.length > 0) {
      const { data: invs, error: invError } = await supabase
        .from("inventory")
        .select("*")
        .in("variant_id", variantIds);
      if (invError) {
        throw new DatabaseError(`Failed to load variant inventory: ${invError.message}`);
      }
      inventories = invs || [];
    }

    const variantsWithInventory = variants.map((v) => ({
      ...v,
      inventory: inventories.find((inv) => inv.variant_id === v.id) || null,
    }));

    return {
      ...product,
      images: images || [],
      variants: variantsWithInventory,
    };
  },

  getVariantById: async (variantId: string, options?: RepositoryOptions): Promise<VariantRow | null> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("product_variants")
      .select("*")
      .eq("id", variantId)
      .single();
    if (error && error.code !== "PGRST116") {
      throw new DatabaseError(`Failed to load variant details: ${error.message}`);
    }
    return data;
  },

  getInventoryByVariantId: async (variantId: string, options?: RepositoryOptions): Promise<InventoryRow | null> => {
    const supabase = getClient(options);
    const { data, error } = await supabase
      .from("inventory")
      .select("*")
      .eq("variant_id", variantId)
      .single();
    if (error && error.code !== "PGRST116") {
      throw new DatabaseError(`Failed to fetch variant inventory: ${error.message}`);
    }
    return data;
  },

  updateInventoryStock: async (variantId: string, newStock: number, options?: RepositoryOptions): Promise<void> => {
    const supabase = getClient(options);
    const { error } = await supabase
      .from("inventory")
      .update({ stock_quantity: newStock, updated_at: new Date().toISOString() })
      .eq("variant_id", variantId);
    if (error) {
      throw new DatabaseError(`Failed to update stock allocation: ${error.message}`);
    }
  },

  listProducts: async (filters: {
    categoryId?: string;
    collectionId?: string;
    status?: string;
  }, options?: RepositoryOptions): Promise<ProductRow[]> => {
    const supabase = getClient(options);
    let query = supabase.from("products").select("*");

    if (filters.categoryId) {
      query = query.eq("category_id", filters.categoryId);
    }
    if (filters.collectionId) {
      query = query.eq("collection_id", filters.collectionId);
    }
    if (filters.status) {
      query = query.eq("status", filters.status);
    } else {
      query = query.eq("status", "published");
    }

    const { data, error } = await query;
    if (error) {
      throw new DatabaseError(`Failed to list catalog products: ${error.message}`);
    }
    return data || [];
  }
};
