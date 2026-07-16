"use client";

import React, { useEffect, useState } from "react";
import { Product } from "@/types/product.types";
import ProductListSec from "@/components/common/ProductListSec";

import { allProducts } from "@/lib/productData";

const catalog: Product[] = allProducts;

export default function RecentlyViewed({ currentProductId }: { currentProductId: number }) {
  const [recentProducts, setRecentProducts] = useState<Product[]>([]);

  useEffect(() => {
    // 1. Get existing from localStorage
    const saved = localStorage.getItem("lysee_recently_viewed");
    let ids: number[] = [];

    if (saved) {
      try {
        ids = JSON.parse(saved);
      } catch (e) {
        ids = [];
      }
    }

    // 2. Add current product to the front, filter out duplicate
    const updatedIds = [
      currentProductId,
      ...ids.filter((id) => id !== currentProductId),
    ].slice(0, 8); // Keep last 8 products

    // 3. Save back
    localStorage.setItem("lysee_recently_viewed", JSON.stringify(updatedIds));

    // 4. Map ids to product data, exclude current product for display
    const displayProducts = updatedIds
      .filter((id) => id !== currentProductId)
      .map((id) => catalog.find((p) => p.id === id))
      .filter((p): p is Product => !!p);

    setTimeout(() => {
      setRecentProducts(displayProducts);
    }, 0);
  }, [currentProductId]);

  if (recentProducts.length === 0) return null;

  return (
    <div className="border-t border-black/5 pt-12 mt-12 mb-16">
      <ProductListSec title="Recently Viewed" data={recentProducts} />
    </div>
  );
}
