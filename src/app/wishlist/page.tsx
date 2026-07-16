"use client";

import React from "react";
import { useAppSelector } from "@/lib/hooks/redux";
import { satoshi } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import ProductCard from "@/components/common/ProductCard";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { Heart } from "lucide-react";
import { Product } from "@/types/product.types";

export default function WishlistPage() {
  const wishlistItems = useAppSelector((state) => state.wishlist?.items || []);

  // Adapt WishlistItem into the full Product structure for ProductCard to render perfectly
  const adaptToProduct = (item: any): Product => {
    return {
      id: item.id,
      title: item.name || item.title || "Premium Apparel",
      srcUrl: item.srcUrl,
      price: item.price,
      rating: item.rating ?? 5.0,
      discount: item.discount ?? { percentage: 0, amount: 0 },
      isTrending: item.isTrending ?? false,
      isNew: item.isNew ?? false,
      fabric: item.fabric,
      availableSizes: item.availableSizes,
      availableColors: item.availableColors,
    };
  };

  return (
    <main className="min-h-[75vh] py-12 md:py-20 px-4 max-w-7xl mx-auto w-full animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-black/5 pb-6 mb-10 gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-neutral-400 font-bold mb-2 block">
            MY COLLECTION
          </span>
          <h1 className={cn([satoshi.className, "text-3xl md:text-5xl font-extrabold uppercase tracking-widest text-black"])}>
            Wishlist
          </h1>
        </div>
        <p className="text-xs md:text-sm text-neutral-400 max-w-xs font-medium">
          Staples and designer garments saved for your custom wardrobe collections.
        </p>
      </div>

      {wishlistItems.length > 0 ? (
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {wishlistItems.map((item) => (
            <div key={item.id} className="h-full">
              <ProductCard data={adaptToProduct(item)} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 md:py-32 flex flex-col items-center justify-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-[#EFEAE2] flex items-center justify-center text-black shadow-sm border border-black/[0.02]">
            <Heart className="w-6 h-6 stroke-[1.5]" />
          </div>
          <h3 className={cn([satoshi.className, "text-lg font-bold uppercase tracking-wider text-black"])}>
            Your Wishlist is Empty
          </h3>
          <p className="text-xs md:text-sm text-neutral-400 max-w-[280px] leading-relaxed mx-auto">
            Save your favorite garments here to track availability and design combinations later.
          </p>
          <div className="pt-4">
            <Link
              href={ROUTES.SHOP}
              className="bg-black hover:bg-neutral-800 text-white text-xs uppercase tracking-widest font-bold px-8 py-4 transition-all inline-block rounded-full shadow-sm hover:shadow-lg"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
