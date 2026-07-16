"use client";

import React from "react";
import Image from "next/image";
import { satoshi } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/brand";

const BrandStory = () => {
  return (
    <section 
      id="brand-story" 
      className="bg-[#FAF9F6] border-y border-black/5 py-24 md:py-36 overflow-hidden"
    >
      <div className="max-w-frame mx-auto px-6 xl:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Brand Narrative & Quote */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            
            {/* Eyebrow tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-[1px] bg-[#8C7662]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8C7662]">
                OUR HERITAGE
              </span>
            </div>

            {/* Oversized Heading */}
            <h3
              className={cn([
                satoshi.className,
                "text-4xl md:text-6xl font-bold uppercase tracking-tight text-black leading-[1.05] mb-8"
              ])}
            >
              Quiet Luxury.<br />
              <span className="text-[#8C7662] italic font-serif font-light tracking-wide">Structured Form.</span>
            </h3>

            {/* Elegant thin divider line */}
            <div className="w-full h-[1px] bg-black/10 my-6 origin-left" />

            {/* Animated Brand Quote block */}
            <div className="border-l-2 border-[#8C7662] pl-6 py-1 my-6">
              <p className="font-serif italic text-lg md:text-xl text-black/85 leading-relaxed font-light">
                &ldquo;We do not make garments to fill wardrobes. We design silhouettes to declare presence through pure understatement.&rdquo;
              </p>
            </div>

            {/* Descriptive Body Paragraphs */}
            <div className="space-y-6 text-black/60 text-sm md:text-base leading-relaxed font-light">
              <p>
                Founded in our workshop, {BRAND.name} is a creative study in architectural silhouettes, premium natural textiles, and monochromatic rigor. We design for the modern individual who seeks elegance without the noise of loud logomania.
              </p>
              <p>
                Every fabric is ethically sourced and meticulously engineered in limited-run collection drops, reducing waste while maintaining exceptional exclusivity. Our signature 180+ GSM combed knits are structured to withstand time, season, and trends.
              </p>
            </div>

            {/* Brand Signature Detail */}
            <div className="mt-8 pt-6 border-t border-black/5 flex items-center justify-between">
              <div>
                <span className="block text-xs font-black text-black uppercase tracking-widest font-mono">COLLECTION DROP I</span>
                <span className="block text-[10px] text-black/40 uppercase font-semibold mt-0.5">LIMITED PRODUCTION &bull; STUDIO DESIGN</span>
              </div>
              <div className="text-right">
                <span className="block text-xs font-serif italic text-[#8C7662]">Designed in India</span>
                <span className="block text-[9px] text-black/40 uppercase font-mono mt-0.5">DELIVERED GLOBAL</span>
              </div>
            </div>

          </div>

          {/* Right Column: Layered Editorial Image Composition */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[450px] md:min-h-[580px] w-full mt-10 lg:mt-0">
            
            {/* Background Decorative Frame / Textured Plate */}
            <div className="absolute inset-4 bg-[#EFECE7] border border-black/[0.03] -rotate-[2deg] pointer-events-none" />

            {/* Primary Large Overlapping Image (Back) */}
            <div className="absolute left-6 top-6 w-[70%] aspect-[3/4] bg-neutral-200 overflow-hidden shadow-2xl z-10 border border-white/40">
              <Image
                src="/images/pic11.png"
                alt="Studio Fabric Detail"
                fill
                sizes="(max-w-768px) 50vw, 400px"
                className="object-cover object-center grayscale hover:scale-105 hover:grayscale-0 transition-all duration-[1.5s]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Secondary Small Overlapping Image (Front) */}
            <div className="absolute right-6 bottom-6 w-[55%] aspect-[3/4] bg-neutral-300 overflow-hidden shadow-[0_24px_48px_rgba(0,0,0,0.15)] z-20 border-4 border-white">
              <Image
                src="/images/pic12.png"
                alt="Premium Minimalist Garment Tailoring"
                fill
                sizes="(max-w-768px) 40vw, 300px"
                className="object-cover object-center hover:scale-105 transition-all duration-[1.5s]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating Technical Stamp Tag */}
            <div className="absolute right-12 top-10 bg-black text-white px-4 py-2 font-mono text-[9px] uppercase tracking-[0.25em] shadow-lg z-30 select-none pointer-events-none">
              PURE ORGANIC
            </div>

          </div>

         </div>
      </div>
    </section>
  );
};

export default BrandStory;
