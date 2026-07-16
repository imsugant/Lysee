"use client";

import CartCounter from "@/components/ui/CartCounter";
import React, { useState } from "react";
import { Product } from "@/types/product.types";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { toggleWishlist } from "@/lib/features/wishlist/wishlistSlice";
import { addToCart } from "@/lib/features/carts/cartsSlice";
import { RootState } from "@/lib/store";
import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

const AddToCardSection = ({ data }: { data: Product }) => {
  const [quantity, setQuantity] = useState<number>(1);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { sizeSelection, colorSelection } = useAppSelector(
    (state: RootState) => state.products
  );

  const wishlistItems = useAppSelector(
    (state: RootState) => state.wishlist?.items || []
  );
  const isInWishlist = wishlistItems.some((item) => item.id === data.id);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: data.id,
        name: data.title,
        srcUrl: data.srcUrl,
        price: data.price,
        attributes: [sizeSelection, colorSelection.name],
        discount: data.discount,
        quantity: quantity,
      })
    );
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/checkout");
  };

  const handleToggleWishlist = () => {
    dispatch(
      toggleWishlist({
        id: data.id,
        name: data.title,
        srcUrl: data.srcUrl,
        price: data.price,
        rating: data.rating,
        discount: data.discount,
      })
    );
  };

  return (
    <div className="flex flex-col space-y-4 w-full">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex-shrink-0">
          <CartCounter onAdd={setQuantity} onRemove={setQuantity} />
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className="border border-black text-black hover:bg-black hover:text-white transition-all uppercase tracking-widest text-xs font-bold h-11 md:h-[52px] px-6 flex-1 min-w-[140px]"
        >
          Add to Cart
        </button>

        <button
          type="button"
          onClick={handleToggleWishlist}
          className={cn([
            "border h-11 md:h-[52px] w-11 md:w-[52px] flex items-center justify-center transition-all",
            isInWishlist
              ? "border-black bg-black text-white"
              : "border-black/10 bg-[#F5F5F5] text-black hover:bg-black hover:text-white hover:border-black",
          ])}
          title={isInWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart className="w-5 h-5" fill={isInWishlist ? "currentColor" : "none"} />
        </button>
      </div>

      <button
        type="button"
        onClick={handleBuyNow}
        className="w-full bg-black text-white hover:bg-black/90 transition-all uppercase tracking-widest text-xs font-bold h-11 md:h-[52px] flex items-center justify-center"
      >
        Buy Now (Instant Checkout)
      </button>
    </div>
  );
};

export default AddToCardSection;
