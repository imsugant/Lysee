"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { satoshi } from "@/styles/fonts";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import ProductCard from "./ProductCard";
import { Product } from "@/types/product.types";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

type ProductListSecProps = {
  title: string;
  data: Product[];
  viewAllLink?: string;
  id?: string;
};

const ProductListSec = ({ title, data, viewAllLink, id }: ProductListSecProps) => {
  const [api, setApi] = useState<any>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  // Handle scroll events to update button disabled state
  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    };

    api.on("select", onSelect);
    onSelect(); // Initial check

    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  // Keyboard navigation when hovering/interacting with the carousel
  useEffect(() => {
    if (!api) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        api.scrollPrev();
      } else if (e.key === "ArrowRight") {
        api.scrollNext();
      }
    };

    const container = api.rootNode();
    if (container) {
      container.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      if (container) {
        container.removeEventListener("keydown", handleKeyDown);
      }
    };
  }, [api]);

  // Gentle, high-performance horizontal mouse-wheel swiping
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!api) return;
    
    // Only intercept horizontal scrolls to prevent interfering with main page vertical scroll
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      if (e.deltaX > 8) {
        api.scrollNext();
      } else if (e.deltaX < -8) {
        api.scrollPrev();
      }
    }
  };

  return (
    <section id={id} className="max-w-frame mx-auto px-4 xl:px-0 py-16 md:py-24 border-b border-black/[0.03]">
      <div className="w-full flex flex-col">
        
        {/* Header containing Title & Elegant Navigation Buttons */}
        <div className="flex items-end justify-between mb-10 md:mb-14">
          
          {/* Section Title */}
          <div className="flex flex-col gap-2.5 text-left">
            <h2
              className={cn([
                satoshi.className,
                "text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-black uppercase",
              ])}
            >
              {title}
            </h2>
          </div>

          {/* Premium Minimalist Controls & View All */}
          <div className="flex items-center gap-6 sm:gap-8">
            {viewAllLink && (
              <Link 
                href={viewAllLink}
                className="group flex items-center gap-1.5 text-xs sm:text-sm font-black uppercase tracking-[0.2em] text-black hover:text-[#8C7662] transition-colors"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            )}

            <div className="flex items-center gap-3">
              <button
                onClick={() => api?.scrollPrev()}
                disabled={!canScrollPrev}
                className={cn([
                  "w-11 h-11 border rounded-full flex items-center justify-center transition-all duration-300",
                  canScrollPrev 
                    ? "border-black/10 hover:border-black text-black hover:bg-black hover:text-[#FAF9F6] cursor-pointer" 
                    : "border-black/5 text-black/20 cursor-not-allowed"
                ])}
                aria-label="Previous Products"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => api?.scrollNext()}
                disabled={!canScrollNext}
                className={cn([
                  "w-11 h-11 border rounded-full flex items-center justify-center transition-all duration-300",
                  canScrollNext 
                    ? "border-black/10 hover:border-black text-black hover:bg-black hover:text-[#FAF9F6] cursor-pointer" 
                    : "border-black/5 text-black/20 cursor-not-allowed"
                ])}
                aria-label="Next Products"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Carousel Content Track with mouse wheel support */}
        <div onWheel={handleWheel} className="w-full relative">
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
              dragFree: false,
            }}
            className="w-full"
          >
            <CarouselContent className="ml-0 mr-4 xl:mr-0 gap-4 md:gap-6">
              {data.map((product) => (
                <CarouselItem
                  key={product.id}
                  className="w-full max-w-[220px] sm:max-w-[280px] md:max-w-[320px] pl-0 select-none cursor-grab active:cursor-grabbing flex-shrink-0"
                >
                  <div className="h-full">
                    <ProductCard data={product} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

      </div>
    </section>
  );
};

export default ProductListSec;
