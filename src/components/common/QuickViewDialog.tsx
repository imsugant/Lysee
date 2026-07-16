"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product.types";
import { formatPrice } from "@/lib/utils";
import Rating from "../ui/Rating";
import { useAppDispatch } from "@/lib/hooks/redux";
import { addToCart } from "@/lib/features/carts/cartsSlice";
import { ROUTES } from "@/lib/routes";
import { X, Check } from "lucide-react";

type QuickViewDialogProps = {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
};

const QuickViewDialog = ({ product, isOpen, onClose }: QuickViewDialogProps) => {
  const dispatch = useAppDispatch();
  const [selectedColor, setSelectedColor] = useState<string>(
    product.availableColors?.[0] || "#000000"
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    product.availableSizes?.[0] || "M"
  );
  const [activeImage, setActiveImage] = useState<string>(product.srcUrl);
  const [isAdded, setIsAdded] = useState(false);

  if (!isOpen) return null;

  const handleAddToCart = () => {
    // Add to redux cart slice
    dispatch(
      addToCart({
        id: product.id,
        name: product.title,
        srcUrl: product.srcUrl,
        price: product.price,
        discount: product.discount,
        quantity: 1,
        attributes: [selectedColor === "#000000" ? "Black" : "Default", selectedSize],
      })
    );
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 1200);
  };

  const finalPrice = product.discount.percentage > 0
    ? product.price - (product.price * product.discount.percentage) / 100
    : product.discount.amount > 0
    ? product.price - product.discount.amount
    : product.price;

  const productUrl = `${ROUTES.SHOP}/product/${product.id}/${product.title.split(" ").join("-")}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Content */}
      <div className="relative bg-white w-full max-w-[850px] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-8 animate-in fade-in zoom-in-95 duration-200 z-10">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 border border-black/5 hover:border-black/20 text-black/50 hover:text-black transition-colors rounded-none"
          title="Close Quick View"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Gallery Section */}
        <div className="flex flex-col space-y-4">
          <div className="relative aspect-[4/5] bg-[#F5F5F5] w-full overflow-hidden flex items-center justify-center">
            <Image
              src={activeImage}
              alt={product.title}
              fill
              sizes="(max-w-[425px]) 100vw, 400px"
              className="object-contain p-4"
              priority
            />
          </div>
          {product.gallery && product.gallery.length > 1 && (
            <div className="flex space-x-2 overflow-x-auto pb-1">
              {product.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={`relative w-14 h-16 bg-[#F5F5F5] flex-shrink-0 border-b-2 transition-all ${
                    activeImage === img ? "border-black" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.title} gallery ${i}`}
                    fill
                    sizes="60px"
                    className="object-contain p-1"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details Section */}
        <div className="flex flex-col justify-between py-2 text-black">
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-bold uppercase tracking-wider mb-2">
                {product.title}
              </h3>
              <div className="flex items-center space-x-2">
                <Rating
                  initialValue={product.rating}
                  allowFraction
                  SVGclassName="inline-block"
                  size={15}
                  readonly
                />
                <span className="text-xs text-black/50 pt-0.5">({product.rating.toFixed(1)})</span>
              </div>
            </div>

            <div className="flex items-baseline space-x-2.5">
              <span className="text-xl font-bold text-black">
                {formatPrice(finalPrice)}
              </span>
              {product.discount.percentage > 0 && (
                <span className="text-sm font-medium text-black/30 line-through">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>

            <p className="text-xs md:text-sm text-black/60 leading-relaxed">
              Designed in our studio. Crafted from a soft {product.fabric?.toLowerCase() || "cotton blend"} with a focus on structural lines and clean aesthetics.
            </p>

            {/* Swatch Selection */}
            {product.availableColors && product.availableColors.length > 0 && (
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-black/40 font-bold block">
                  Select Color
                </span>
                <div className="flex space-x-2">
                  {product.availableColors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      style={{ backgroundColor: color }}
                      className={`w-6 h-6 rounded-full border transition-all ${
                        selectedColor === color
                          ? "ring-1 ring-black ring-offset-2 scale-110"
                          : "border-black/10 hover:scale-105"
                      }`}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.availableSizes && product.availableSizes.length > 0 && (
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-black/40 font-bold block">
                  Select Size
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.availableSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 text-xs uppercase font-medium border transition-colors ${
                        selectedSize === size
                          ? "bg-black text-white border-black"
                          : "bg-transparent text-black border-black/10 hover:border-black"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-col space-y-3">
            <button
              onClick={handleAddToCart}
              className={`w-full py-3.5 text-xs uppercase tracking-widest font-semibold flex items-center justify-center space-x-2 transition-all ${
                isAdded
                  ? "bg-green-600 text-white"
                  : "bg-black text-white hover:bg-black/90"
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Cart</span>
                </>
              ) : (
                <span>Add to Cart</span>
              )}
            </button>
            <Link
              href={productUrl}
              onClick={onClose}
              className="w-full py-3.5 text-center text-xs uppercase tracking-widest font-semibold border border-black/10 hover:border-black text-black transition-colors"
            >
              View Full Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewDialog;
