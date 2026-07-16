import { cartRepository } from "../repositories/cart.repository";
import { productRepository } from "../repositories/product.repository";
import { inventoryService } from "./inventory.service";
import { ValidationError } from "../errors";

export const cartService = {
  getOrCreateCartForUser: async (userId: string) => {
    let cart = await cartRepository.getCartByUserId(userId);
    if (!cart) {
      cart = await cartRepository.createCart({ user_id: userId });
    }
    return cart;
  },

  getCartItems: async (userId: string) => {
    const cart = await cartService.getOrCreateCartForUser(userId);
    return cartRepository.getCartItems(cart.id);
  },

  addToCart: async (userId: string, variantId: string, quantity: number) => {
    // 1. Verify variant exists
    const variant = await productRepository.getVariantById(variantId);
    if (!variant) {
      throw new ValidationError("Invalid product variant selected");
    }

    // 2. Validate stock availability
    await inventoryService.checkStock(variantId, quantity);

    // 3. Load user cart
    const cart = await cartService.getOrCreateCartForUser(userId);

    // 4. Add or update items
    const existingItem = await cartRepository.getCartItemByVariant(cart.id, variantId);
    if (existingItem) {
      const newQty = existingItem.quantity + quantity;
      await inventoryService.checkStock(variantId, newQty);
      return cartRepository.updateCartItemQuantity(existingItem.id, newQty);
    } else {
      return cartRepository.addCartItem({
        cart_id: cart.id,
        variant_id: variantId,
        quantity,
      });
    }
  },

  updateQuantity: async (userId: string, variantId: string, quantity: number) => {
    const cart = await cartService.getOrCreateCartForUser(userId);
    const existingItem = await cartRepository.getCartItemByVariant(cart.id, variantId);
    if (!existingItem) {
      throw new ValidationError("Item not found in shopping cart");
    }

    // Validate stock
    await inventoryService.checkStock(variantId, quantity);

    return cartRepository.updateCartItemQuantity(existingItem.id, quantity);
  },

  removeItem: async (userId: string, variantId: string) => {
    const cart = await cartService.getOrCreateCartForUser(userId);
    const existingItem = await cartRepository.getCartItemByVariant(cart.id, variantId);
    if (!existingItem) {
      throw new ValidationError("Item not found in shopping cart");
    }
    await cartRepository.deleteCartItem(existingItem.id);
  },

  mergeGuestCart: async (userId: string, guestItems: { variant_id: string; quantity: number }[]) => {
    if (!guestItems || guestItems.length === 0) return;

    const cart = await cartService.getOrCreateCartForUser(userId);

    for (const item of guestItems) {
      try {
        const variant = await productRepository.getVariantById(item.variant_id);
        if (!variant) continue;

        const existingItem = await cartRepository.getCartItemByVariant(cart.id, item.variant_id);
        if (existingItem) {
          const newQty = existingItem.quantity + item.quantity;
          // Check stock before updating, if stock is low clamp to max available
          const inv = await productRepository.getInventoryByVariantId(item.variant_id);
          const availableStock = inv?.stock_quantity || 0;
          const finalQty = Math.min(newQty, availableStock);
          if (finalQty > 0) {
            await cartRepository.updateCartItemQuantity(existingItem.id, finalQty);
          }
        } else {
          const inv = await productRepository.getInventoryByVariantId(item.variant_id);
          const availableStock = inv?.stock_quantity || 0;
          const finalQty = Math.min(item.quantity, availableStock);
          if (finalQty > 0) {
            await cartRepository.addCartItem({
              cart_id: cart.id,
              variant_id: item.variant_id,
              quantity: finalQty,
            });
          }
        }
      } catch {
        // Skip faulty items
      }
    }
  }
};
