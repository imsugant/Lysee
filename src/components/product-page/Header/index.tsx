"use client";

import React, { useState, useEffect } from "react";
import PhotoSection from "./PhotoSection";
import { Product } from "@/types/product.types";
import { satoshi } from "@/styles/fonts";
import { cn, formatPrice } from "@/lib/utils";
import Rating from "@/components/ui/Rating";
import ColorSelection from "./ColorSelection";
import SizeSelection from "./SizeSelection";
import AddToCardSection from "./AddToCardSection";
import { Share2, CheckCircle2, ShieldCheck, Truck, RefreshCw, Scissors, Sparkles } from "lucide-react";
import { FaWhatsapp, FaLink } from "react-icons/fa";
import { BRAND } from "@/lib/brand";
import { useAppDispatch } from "@/lib/hooks/redux";
import { addToCart } from "@/lib/features/carts/cartsSlice";
import SizeGuideModal from "../SizeGuideModal";
import FindMySizeWidget from "../FindMySizeWidget";
import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Header = ({ data }: { data: Product }) => {
  const dispatch = useAppDispatch();
  const [pinCode, setPinCode] = useState("");
  const [pinMessage, setPinMessage] = useState("");
  const [pinSuccess, setPinSuccess] = useState<boolean | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isFindMySizeOpen, setIsFindMySizeOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 450) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const checkDelivery = () => {
    if (/^\d{6}$/.test(pinCode)) {
      setPinSuccess(true);
      setPinMessage("Delivery available. Standard shipping takes 3-5 business days. Cash on Delivery is supported.");
    } else {
      setPinSuccess(false);
      setPinMessage("Please enter a valid 6-digit PIN code.");
    }
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const finalPrice = data.discount.percentage > 0
    ? data.price - (data.price * data.discount.percentage) / 100
    : data.discount.amount > 0
    ? data.price - data.discount.amount
    : data.price;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
        <div>
          <PhotoSection data={data} />
        </div>
        <div className="flex flex-col space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h1
                className={cn([
                  satoshi.className,
                  "text-2xl md:text-3xl font-bold uppercase tracking-wider text-black capitalize",
                ])}
              >
                {data.title}
              </h1>
              
              {/* Share Product */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleCopyLink}
                  className="p-2 border border-black/5 hover:border-black/20 rounded-none transition-all flex items-center justify-center"
                  title="Copy Product Link"
                >
                  <FaLink className="w-3.5 h-3.5 text-black/60" />
                </button>
                <a
                  href={`https://api.whatsapp.com/send?text=Check out ${data.title} on ${BRAND.name}: ${typeof window !== "undefined" ? encodeURIComponent(window.location.href) : ""}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 border border-black/5 hover:border-[#25D366] hover:bg-[#25D366]/5 rounded-none transition-all flex items-center justify-center"
                  title="Share on WhatsApp"
                >
                  <FaWhatsapp className="w-3.5 h-3.5 text-[#25D366]" />
                </a>
                {copied && <span className="text-[10px] uppercase text-black/60 font-semibold">Copied</span>}
              </div>
            </div>

            <div className="flex items-center mb-4">
              <Rating
                initialValue={data.rating}
                allowFraction
                SVGclassName="inline-block"
                emptyClassName="fill-gray-100"
                size={16}
                readonly
              />
              <span className="text-black/40 text-xs ml-2 pt-0.5">
                {data.rating.toFixed(1)} Rating
              </span>
            </div>

            <div className="flex items-center space-x-3">
              <span className="font-bold text-black text-2xl">
                {formatPrice(finalPrice)}
              </span>
              {data.discount.percentage > 0 && (
                <span className="font-medium text-black/30 line-through text-lg">
                  {formatPrice(data.price)}
                </span>
              )}
              {data.discount.percentage > 0 && (
                <span className="font-semibold text-[9px] py-1 px-3 bg-black text-white uppercase tracking-widest font-mono">
                  -{data.discount.percentage}%
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-black/60 leading-relaxed">
            Designed in our studio. Crafted from a soft {data.fabric?.toLowerCase() || "cotton blend"} with a focus on structured lines and clean, comfortable styling.
          </p>

          <hr className="border-t-black/5" />

          {/* Color Selection */}
          <ColorSelection product={data} />

          <hr className="border-t-black/5" />

          {/* Size Selection with Size Guide Trigger */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[10px] uppercase tracking-widest text-black/40 font-bold">Choose Size</span>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="text-[10px] uppercase tracking-wider font-semibold text-black/60 hover:text-black underline transition-colors flex items-center space-x-1"
                >
                  <Scissors className="w-3 h-3" />
                  <span>Size Guide</span>
                </button>
                <span className="text-black/20 text-xs">|</span>
                <button
                  type="button"
                  onClick={() => setIsFindMySizeOpen(true)}
                  className="text-[10px] uppercase tracking-wider font-semibold text-black/60 hover:text-black underline transition-colors flex items-center space-x-1"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Find My Size</span>
                </button>
              </div>
            </div>
            <SizeSelection product={data} />
          </div>

          <hr className="border-t-black/5" />

          {/* Cart & Checkout options */}
          <AddToCardSection data={data} />

          <hr className="border-t-black/5" />

          {/* Local Indian PIN Code Checker */}
          <div className="border border-black/10 rounded-none p-5 bg-[#FAF9F6] text-black">
            <span className="text-[10px] uppercase tracking-widest text-black/40 font-bold block mb-2">Delivery Estimator</span>
            <div className="flex space-x-2">
              <input
                type="text"
                maxLength={6}
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ""))}
                placeholder="Enter 6-digit PIN code"
                className="bg-white border border-black/15 text-xs px-3.5 py-3 w-full focus:outline-none focus:border-black rounded-none"
              />
              <button
                type="button"
                onClick={checkDelivery}
                className="bg-black hover:bg-black/90 text-white text-xs uppercase tracking-widest font-semibold px-6 py-3 transition-colors rounded-none"
              >
                Check
              </button>
            </div>
            {pinMessage && (
              <span
                className={cn([
                  "text-xs font-semibold block mt-3",
                  pinSuccess ? "text-black" : "text-red-600",
                ])}
              >
                {pinMessage}
              </span>
            )}
          </div>

          {/* Specifications Accordion Layout */}
          <Accordion type="single" collapsible className="w-full border-t border-black/10">
            <AccordionItem value="specs" className="border-b border-black/10">
              <AccordionTrigger className="text-[10px] uppercase tracking-widest font-bold text-black/80 py-4 hover:no-underline">
                Product Specifications
              </AccordionTrigger>
              <AccordionContent className="text-xs text-black/60 space-y-2">
                {data.fabric && (
                  <div className="flex justify-between py-1 border-b border-black/5 last:border-b-0">
                    <span className="font-semibold uppercase tracking-wider text-[10px] text-black/45">Fabric</span>
                    <span className="text-black font-medium">{data.fabric}</span>
                  </div>
                )}
                {data.gsm && (
                  <div className="flex justify-between py-1 border-b border-black/5 last:border-b-0">
                    <span className="font-semibold uppercase tracking-wider text-[10px] text-black/45">Weight</span>
                    <span className="text-black font-medium">{data.gsm} GSM</span>
                  </div>
                )}
                {data.fit && (
                  <div className="flex justify-between py-1 border-b border-black/5 last:border-b-0">
                    <span className="font-semibold uppercase tracking-wider text-[10px] text-black/45">Fit</span>
                    <span className="text-black font-medium">{data.fit}</span>
                  </div>
                )}
                {data.material && (
                  <div className="flex justify-between py-1 border-b border-black/5 last:border-b-0">
                    <span className="font-semibold uppercase tracking-wider text-[10px] text-black/45">Material</span>
                    <span className="text-black font-medium">{data.material}</span>
                  </div>
                )}
                {data.printType && (
                  <div className="flex justify-between py-1 border-b border-black/5 last:border-b-0">
                    <span className="font-semibold uppercase tracking-wider text-[10px] text-black/45">Print Details</span>
                    <span className="text-black font-medium">{data.printType}</span>
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="care" className="border-b border-black/10">
              <AccordionTrigger className="text-[10px] uppercase tracking-widest font-bold text-black/80 py-4 hover:no-underline">
                Wash & Care Instructions
              </AccordionTrigger>
              <AccordionContent className="text-xs text-black/60 leading-relaxed">
                <p>{data.washCare || "Wash cold with like colors. Do not bleach. Dry in shade."}</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="origin" className="border-b border-black/10">
              <AccordionTrigger className="text-[10px] uppercase tracking-widest font-bold text-black/80 py-4 hover:no-underline">
                Origin & Policy
              </AccordionTrigger>
              <AccordionContent className="text-xs text-black/60 space-y-2">
                <div className="flex justify-between py-1 border-b border-black/5 last:border-b-0">
                  <span className="font-semibold uppercase tracking-wider text-[10px] text-black/45">Country of Origin</span>
                  <span className="text-black font-medium">{data.countryOfOrigin || "India"}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-black/5 last:border-b-0">
                  <span className="font-semibold uppercase tracking-wider text-[10px] text-black/45">Returns</span>
                  <span className="text-black font-medium">{data.returnWindow ? `${data.returnWindow}-Day Easy Return Policy` : "Easy Returns"}</span>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Policy Badges */}
          <div className="grid grid-cols-2 gap-4 pt-4 text-xs text-black/60">
            <div className="flex items-center space-x-2.5">
              <ShieldCheck className="w-5 h-5 text-black/35" />
              <span>Easy Returns Policy</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <CheckCircle2 className="w-5 h-5 text-black/35" />
              <span>GST Inclusive Billing</span>
            </div>
          </div>
        </div>
      </div>

      {/* Size Guide Modal Overlay */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

      {/* Find My Size Widget */}
      <FindMySizeWidget
        isOpen={isFindMySizeOpen}
        onClose={() => setIsFindMySizeOpen(false)}
      />

      {/* Mobile Sticky Add to Cart Bar */}
      {showStickyBar && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-black/10 p-4 md:hidden flex items-center justify-between animate-in slide-in-from-bottom duration-300">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-11 relative bg-[#F5F5F5] flex-shrink-0 flex items-center justify-center">
              <Image src={data.srcUrl} alt={data.title} fill className="object-contain p-1" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-bold uppercase tracking-wider truncate max-w-[140px] text-black">{data.title}</span>
              <span className="text-[10px] font-semibold text-black/50">{formatPrice(finalPrice)}</span>
            </div>
          </div>
          <button
            onClick={() => {
              dispatch(
                addToCart({
                  id: data.id,
                  name: data.title,
                  srcUrl: data.srcUrl,
                  price: data.price,
                  discount: data.discount,
                  quantity: 1,
                  attributes: ["Default", "M"],
                })
              );
            }}
            className="bg-black hover:bg-black/90 text-white text-[10px] uppercase tracking-widest font-bold px-6 py-3 rounded-none"
          >
            Add to Cart
          </button>
        </div>
      )}
    </>
  );
};

export default Header;
