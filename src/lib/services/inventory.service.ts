import { productRepository } from "../repositories/product.repository";
import { InventoryError } from "../errors";

type InventoryOptions = {
  admin?: boolean;
};

export const inventoryService = {
  checkStock: async (variantId: string, quantity: number, options?: InventoryOptions) => {
    const inventory = await productRepository.getInventoryByVariantId(variantId, options);
    if (!inventory) {
      throw new InventoryError("Inventory record not found for this variant");
    }

    if (inventory.stock_quantity < quantity) {
      throw new InventoryError(
        `Insufficient stock quantity. Requested: ${quantity}, Available: ${inventory.stock_quantity}`
      );
    }

    return inventory;
  },

  allocateStock: async (variantId: string, quantity: number, options?: InventoryOptions) => {
    const inventory = await inventoryService.checkStock(variantId, quantity, options);
    const newStock = inventory.stock_quantity - quantity;
    await productRepository.updateInventoryStock(variantId, newStock, options);
    return newStock;
  },

  releaseStock: async (variantId: string, quantity: number, options?: InventoryOptions) => {
    const inventory = await productRepository.getInventoryByVariantId(variantId, options);
    if (!inventory) {
      throw new InventoryError("Inventory record not found for this variant");
    }
    const newStock = inventory.stock_quantity + quantity;
    await productRepository.updateInventoryStock(variantId, newStock, options);
    return newStock;
  }
};
