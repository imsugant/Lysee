import { productRepository } from "../repositories/product.repository";
import { ValidationError } from "../errors";

export const productService = {
  getProduct: async (id: string) => {
    const product = await productRepository.getProductById(id);
    if (!product) {
      throw new ValidationError("Product not found");
    }
    return product;
  },

  listProducts: async (filters: { categoryId?: string; collectionId?: string }) => {
    return productRepository.listProducts({
      ...filters,
      status: "published"
    });
  },

  getVariant: async (variantId: string) => {
    const variant = await productRepository.getVariantById(variantId);
    if (!variant) {
      throw new ValidationError("Product variant not found");
    }
    return variant;
  }
};
