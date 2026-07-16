"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { satoshi } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/routes";
import { ArrowUpRight } from "lucide-react";

const Lookbook = () => {
  return (
    <section className="bg-white py-24 md:py-32 overflow-hidden border-b border-black/[0.03]">
      <div className="max-w-frame mx-auto px-6 xl:px-0">
        
        {/* Header Title with Subtitle */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#8C7662] mb-3 block">
            EDITORIAL CAPSULE
          </span>
          <h2 className={cn([
            satoshi.className,
            "text-3xl md:text-5xl font-bold uppercase tracking-tight text-black max-w-xl leading-tight"
          ])}>
            Volume I: Monochromatic Silhouettes
          </h2>
          <div className="w-12 h-[1px] bg-[#8C7662]/40 mt-6" />
        </div>

        {/* Magazine Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Massive Layered Photo Card (7 columns) */}
          <div className="lg:col-span-7 relative group cursor-pointer overflow-hidden aspect-[4/5] sm:aspect-[16/10] lg:aspect-[4/5] w-full bg-[#151515]">
            
            {/* Dark vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent z-10 opacity-80 group-hover:opacity-90 transition-opacity duration-700" />

            {/* High definition background image */}
            <div className="absolute inset-0 w-full h-full scale-100 group-hover:scale-105 transition-transform duration-[2s] ease-out">
              <Image
                src="/images/pic10.png"
                alt="Minimalist Tailoring"
                fill
                sizes="(max-w-[1024px]) 100vw, 700px"
                className="object-cover object-center opacity-60 grayscale group-hover:grayscale-0 transition-all duration-[1.5s]"
                priority
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Layered Typography over the photograph */}
            <div className="absolute bottom-10 left-10 right-10 z-20 flex flex-col items-start text-left">
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#FAF9F6]/60 mb-2 block">
                01 / HIGH SUMMER KNIT
              </span>
              <h3 className="font-serif italic font-light text-3xl sm:text-4xl text-white leading-tight mb-4 tracking-wide max-w-md">
                Tailored lines, designed to breathe during the warmest Indian afternoons.
              </h3>
              <p className="text-white/60 text-xs uppercase tracking-[0.2em] font-medium border-b border-white/20 pb-1 group-hover:border-white/60 transition-colors">
                VIEW SEWING SPECIFICATIONS
              </p>
            </div>

            {/* Cinematic Floating Badge */}
            <div className="absolute top-8 left-8 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 text-white text-[9px] font-mono uppercase tracking-[0.25em] z-20">
              LIMITED RELEASE
            </div>

          </div>

          {/* Right Column: Layered typography, description, and secondary offset photo (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-center text-left">
            
            {/* Story text block */}
            <div className="mb-10 lg:pl-6">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#8C7662] mb-3 block">
                THE SPECIFICATION
              </span>
              <h4 className={cn([
                satoshi.className,
                "text-2xl font-bold uppercase tracking-wide text-black mb-6"
              ])}>
                Monochromatic Simplicity
              </h4>
              <p className="text-black/60 text-sm md:text-base leading-relaxed font-light mb-6">
                Discover lightweight tailoring, structural seams, and engineered drapes crafted from premium 100% natural organic cotton fibers. No heavy padding, no synthetic blends—just sheer structural form.
              </p>
              <p className="text-black/60 text-sm leading-relaxed font-light mb-8">
                Every detail in Volume I has been calculated for functional utility and effortless aesthetic pairing. From the neck rib height to the drop-shoulder slope, we celebrate absolute minimalism.
              </p>

              {/* Luxury CTA Button */}
              <Link 
                href={ROUTES.SHOP}
                className="inline-flex items-center gap-3 border-b border-black text-black pb-2 text-xs uppercase tracking-[0.25em] font-bold hover:text-[#8C7662] hover:border-[#8C7662] transition-colors group"
              >
                Explore Volume I
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Secondary offset overlapping image composition */}
            <div
              className="relative w-[85%] aspect-[4/3] bg-neutral-100 shadow-xl overflow-hidden self-end lg:mt-10 border border-black/5"
            >
              <div className="absolute inset-0 hover:scale-105 transition-transform duration-[1.5s]">
                <Image
                  src="/images/pic13.png"
                  alt="Summer Collection Studio Shoot"
                  fill
                  sizes="(max-w-768px) 50vw, 350px"
                  className="object-cover object-center filter grayscale contrast-[1.05]"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Overlay with image title */}
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 border border-black/5">
                <span className="text-[8px] font-mono text-black uppercase tracking-widest">FIG. 04 / BACK DETAIL</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Lookbook;
