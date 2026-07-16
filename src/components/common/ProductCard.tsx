"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ArrowUpRight, Star } from "lucide-react";
import { Product } from "@/types/product.types";
import { formatPrice } from "@/lib/utils";
import { ROUTES } from "@/lib/routes";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { toggleWishlist } from "@/lib/features/wishlist/wishlistSlice";

type ProductCardProps = {
  data: Product;
};

// Utility to translate common color names to HEX values for beautiful swatches
const getColorHex = (colorName: string): string => {
  if (colorName.startsWith("#")) return colorName;
  const lower = colorName.toLowerCase().trim();
  const map: Record<string, string> = {
    black: "#121212",
    white: "#F8F9FA",
    grey: "#8E9296",
    gray: "#8E9296",
    navy: "#1A2536",
    blue: "#3B82F6",
    red: "#EF4444",
    green: "#10B981",
    beige: "#E6DFD3",
    cream: "#F5EFE6",
    brown: "#6E5643",
    olive: "#4A5D4E",
    charcoal: "#2A2F35",
    sand: "#E5DEC9",
    camel: "#C19A6B",
    khaki: "#C3B091",
  };
  return map[lower] || "#D1D5DB";
};

export const ProductCard = ({ data }: ProductCardProps) => {
  const dispatch = useAppDispatch();
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredColor, setHoveredColor] = useState<string | null>(null);
  const [toast, setToast] = useState<{ id: string; message: string } | null>(null);

  // Check if this product is currently in wishlist from Redux store
  const wishlistItems = useAppSelector((state) => state.wishlist?.items || []);
  const isWishlisted = wishlistItems.some((item) => item.id === data.id);

  // Auto-dismiss custom micro-toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Calculate price and savings
  const finalPrice =
    data.discount.percentage > 0
      ? data.price - (data.price * data.discount.percentage) / 100
      : data.discount.amount > 0
      ? data.price - data.discount.amount
      : data.price;

  const hasDiscount = data.price > finalPrice;
  const discountPercentage =
    data.discount.percentage > 0
      ? data.discount.percentage
      : hasDiscount
      ? Math.round(((data.price - finalPrice) / data.price) * 100)
      : 0;

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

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

    // Show high-end premium toast feedback
    setToast({
      id: Math.random().toString(),
      message: !isWishlisted ? "Added to Wishlist ❤️" : "Removed from Wishlist",
    });
  };

  // Safe fallback arrays
  const secondaryImage = data.gallery?.[1] || data.images?.[1] || null;
  const productUrl = `${ROUTES.SHOP}/product/${data.id}/${data.title.split(" ").join("-")}`;
  const displaySubtitle = data.fabric || data.shortDescription || "Premium 240 GSM Combed Cotton";

  const allSizes = ["XS", "S", "M", "L", "XL"];
  const availableSizes = data.availableSizes || data.sizes || ["S", "M", "L"];
  const colors = data.availableColors || data.colors || [];
  const visibleColors = colors.slice(0, 4);
  const extraColorsCount = colors.length > 4 ? colors.length - 4 : 0;

  return (
    <>
      <div className="relative h-full w-full">
        {/* Main Product Card Container */}
        <motion.div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            setHoveredColor(null);
          }}
          className="group relative flex flex-col justify-between w-full h-full bg-white rounded-[26px] p-3 border border-neutral-200/90 shadow-[0_12px_40px_rgba(0,0,0,0.04)] transition-all duration-300 transform-gpu overflow-hidden"
          whileHover={{
            y: -6,
            boxShadow: "0px 24px 50px rgba(0, 0, 0, 0.08)",
          }}
          transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
        >
          {/* 1. Large Image Section (75% relative weight) */}
          <div className="relative w-full aspect-[4/5] bg-[#EFEAE2] rounded-[20px] overflow-hidden flex items-center justify-center border border-black/[0.01]">
            {/* Clickable Image Layer linking to Product Page */}
            <Link href={productUrl} className="absolute inset-0 z-0 w-full h-full">
              {/* Primary Image */}
              <motion.div
                className="absolute inset-0 w-full h-full flex items-center justify-center p-6"
                animate={{ scale: isHovered ? 1.05 : 1 }}
                transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
              >
                <Image
                  src={data.srcUrl}
                  alt={data.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 350px"
                  className="object-contain p-2 select-none pointer-events-none"
                  priority
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Secondary/Hover Image Crossfade */}
              {secondaryImage && (
                <motion.div
                  className="absolute inset-0 w-full h-full flex items-center justify-center p-6 bg-[#EFEAE2]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                >
                  <motion.div
                    className="relative w-full h-full"
                    animate={{ scale: isHovered ? 1.05 : 1 }}
                    transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                  >
                    <Image
                      src={secondaryImage}
                      alt={data.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 350px"
                      className="object-contain p-2 select-none pointer-events-none"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                </motion.div>
              )}
            </Link>

            {/* Floating Top Left: Trending Badge */}
            {data.isTrending && (
              <div className="absolute top-4 left-4 z-10">
                <span className="inline-flex items-center justify-center px-3 py-1.5 rounded-full text-[9px] font-semibold tracking-wider text-black bg-white/75 backdrop-blur-md border border-white/40 shadow-sm leading-none uppercase">
                  TRENDING
                </span>
              </div>
            )}

            {/* Floating Top Right: Premium Glassmorphic Wishlist Button */}
            <motion.button
              onClick={handleWishlistClick}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-4 right-4 z-10 w-11 h-11 bg-white/70 backdrop-blur-md rounded-full text-black hover:bg-white border border-white/50 shadow-[0_4px_12px_rgba(0,0,0,0.03)] flex items-center justify-center transition-colors duration-200"
              title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
              aria-label={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
            >
              <motion.div
                animate={{ scale: isWishlisted ? [1, 1.25, 1] : 1 }}
                transition={{ type: "spring", stiffness: 450, damping: 15 }}
              >
                <Heart
                  className={`w-[18px] h-[18px] stroke-[1.5px] transition-all duration-300 ${
                    isWishlisted ? "fill-black stroke-black text-black scale-105" : "text-black/80 hover:text-black"
                  }`}
                />
              </motion.div>
            </motion.button>

            {/* Floating Bottom Left: Rating Badge */}
            <div className="absolute bottom-4 left-4 z-10">
              <div className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[10px] font-semibold text-black bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-neutral-100/50">
                <Star className="w-3 h-3 fill-black stroke-black text-black" />
                <span>{data.rating.toFixed(1)}</span>
              </div>
            </div>
          </div>

          {/* 2. Information Section (25% relative weight) */}
          <div className="flex flex-col gap-2 mt-4 px-1.5 pb-1">
            <div className="flex justify-between items-start gap-3">
              {/* Title, Subtitle, Price Block */}
              <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                {/* Title */}
                <Link href={productUrl} className="group/title block">
                  <h3 className="text-base font-bold text-black tracking-tight leading-snug line-clamp-2 uppercase group-hover/title:text-neutral-700 transition-colors">
                    {data.title}
                  </h3>
                </Link>

                {/* Subtitle */}
                <p className="text-[11px] text-neutral-400 font-medium tracking-normal truncate">
                  {displaySubtitle}
                </p>

                {/* Price block */}
                <div className="flex flex-wrap items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-black">
                    {formatPrice(finalPrice)}
                  </span>
                  {hasDiscount && (
                    <>
                      <span className="text-xs text-neutral-300 line-through font-semibold">
                        {formatPrice(data.price)}
                      </span>
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50/70 px-2 py-0.5 rounded-md">
                        Save {discountPercentage}%
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Quick Action Button - Bottom Right */}
              <Link href={productUrl} aria-label={`View ${data.title} details`}>
                <motion.div
                  className="w-12 h-12 rounded-full bg-neutral-50 hover:bg-black text-black hover:text-white border border-neutral-100 flex items-center justify-center shadow-sm cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    animate={{ rotate: isHovered ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                  >
                    <ArrowUpRight className="w-5 h-5 stroke-[1.75]" />
                  </motion.div>
                </motion.div>
              </Link>
            </div>

            {/* Premium Extra: Sizing and Colors drawer triggered on card hover */}
            <motion.div
              initial={false}
              animate={{
                height: isHovered ? "auto" : 0,
                opacity: isHovered ? 1 : 0,
              }}
              transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
              className="overflow-hidden flex flex-col gap-2 mt-1 border-t border-neutral-100/50 pt-2"
            >
              {/* Color swatches with names */}
              {colors.length > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-neutral-400 uppercase tracking-wider font-bold">Colors:</span>
                  <div className="flex items-center gap-1.5">
                    {visibleColors.map((colorName) => (
                      <div
                        key={colorName}
                        onMouseEnter={() => setHoveredColor(colorName)}
                        onMouseLeave={() => setHoveredColor(null)}
                        className="relative p-[2px] rounded-full border border-neutral-200 hover:border-black transition-colors cursor-pointer"
                        title={colorName}
                      >
                        <div
                          className="w-3.5 h-3.5 rounded-full shadow-inner"
                          style={{ backgroundColor: getColorHex(colorName) }}
                        />
                        {/* Elegant Tooltip overlay */}
                        <AnimatePresence>
                          {hoveredColor === colorName && (
                            <motion.span
                              initial={{ opacity: 0, y: 4, scale: 0.9 }}
                              animate={{ opacity: 1, y: -24, scale: 1 }}
                              exit={{ opacity: 0, y: 4, scale: 0.9 }}
                              className="absolute left-1/2 -translate-x-1/2 bg-black text-white text-[8px] font-bold px-1.5 py-0.5 rounded shadow-lg whitespace-nowrap z-30 tracking-wider uppercase pointer-events-none"
                            >
                              {colorName}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                    {extraColorsCount > 0 && (
                      <span className="text-[10px] font-extrabold text-neutral-400 ml-0.5">
                        +{extraColorsCount}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Sizes pills */}
              <div className="flex items-center gap-2">
                <span className="text-[9px] text-neutral-400 uppercase tracking-wider font-bold">Sizes:</span>
                <div className="flex flex-wrap gap-1">
                  {allSizes.map((size) => {
                    const isAvailable = availableSizes.includes(size);
                    return (
                      <span
                        key={size}
                        className={`text-[9px] min-w-[22px] h-[18px] flex items-center justify-center rounded border font-semibold tracking-wider transition-all leading-none ${
                          isAvailable
                            ? "border-neutral-200 text-black hover:bg-black hover:text-white hover:border-black cursor-pointer"
                            : "border-neutral-100 text-neutral-300 line-through cursor-not-allowed"
                        }`}
                      >
                        {size}
                      </span>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Modern sliding micro-toast for wishlist action */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-[9999] bg-black text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-2.5 font-bold tracking-wider text-[11px] uppercase border border-neutral-800"
            style={{ pointerEvents: "none" }}
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProductCard;
