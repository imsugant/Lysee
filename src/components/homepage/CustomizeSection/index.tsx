"use client";

import React from "react";
import { satoshi, playfair } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import { 
  Shirt, 
  Pencil, 
  Printer, 
  Truck, 
  Award, 
  Clock, 
  ArrowRight 
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export const CustomizeSection: React.FC = () => {
  return (
    <section 
      id="customize-section" 
      className="bg-[#FAF7F2] border-y border-black/5 py-16 md:py-24 overflow-hidden relative"
    >
      <div className="max-w-frame mx-auto px-6 xl:px-0 relative z-10">
        
        {/* TWO-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16">
          
          {/* Left Column: Premium Brand Text & CTA */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Category / Small Subtext */}
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-[#8C7662]">
              LYSEE STUDIO
            </span>
            
            {/* Editorial Heading */}
            <h2 
              className={cn([
                playfair.className,
                "text-4xl sm:text-5xl md:text-6xl font-normal leading-[1.1] text-black tracking-tight mt-4 mb-6"
              ])}
            >
              Made for Everyone.<br />
              <span className="text-[#8C7662] italic">Designed by You.</span>
            </h2>
            
            {/* Catchy Bold Brand Motto */}
            <div className={cn([satoshi.className, "text-lg sm:text-xl font-bold tracking-wide text-black mb-5 flex gap-2.5"])}>
              <span>Create.</span>
              <span className="text-[#8C7662]">Wear.</span>
              <span>Repeat.</span>
            </div>
            
            {/* Subtext description */}
            <p className="text-black/60 text-sm md:text-base leading-relaxed mb-8 max-w-lg">
              From one-of-one creations to bulk orders, we bring your ideas to life with premium quality and fast turnaround.
            </p>
            
            {/* Start Customizing Rounded Pill CTA */}
            <div className="mb-10">
              <Link
                href="/customize"
                className="group inline-flex items-center gap-3 bg-black hover:bg-[#8C7662] text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 rounded-full shadow-lg hover:shadow-xl hover:translate-y-[-1px]"
              >
                <span>Start Customizing</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </div>
            
            {/* Muted Left Features bar */}
            <div className="pt-6 border-t border-black/10 flex flex-wrap items-center gap-y-3 gap-x-5 text-[10px] sm:text-[11px] font-extrabold tracking-widest text-black/60 uppercase">
              <div className="flex items-center gap-2">
                <Shirt className="w-4 h-4 text-[#8C7662]" />
                <span>No Minimum Order</span>
              </div>
              <div className="w-[1.5px] h-3.5 bg-black/10 hidden sm:block" />
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#8C7662]" />
                <span>24-48 Hour Dispatch</span>
              </div>
              <div className="w-[1.5px] h-3.5 bg-black/10 hidden sm:block" />
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#8C7662]" />
                <span>Premium Quality</span>
              </div>
            </div>
          </div>
          
          {/* Right Column: High-Fidelity Layered T-Shirts Showcase (Exact arrangement as attached image) */}
          <div className="lg:col-span-7 relative h-[380px] sm:h-[460px] md:h-[500px] w-full flex items-center justify-center">
            
            {/* Artistic Paint Brushstroke Swash Background */}
            <div className="absolute inset-0 z-0 flex items-center justify-center opacity-95 pointer-events-none overflow-hidden">
              <svg viewBox="0 0 800 400" className="w-[130%] h-[130%] text-[#EAE4DB]">
                {/* Horizontal long sweeping paint brush texture */}
                <path 
                  d="M 60,195 C 180,145 380,165 520,145 C 650,125 730,155 770,195 C 730,245 590,225 490,235 C 390,245 160,245 60,195 Z" 
                  fill="currentColor" 
                  opacity="0.65"
                  filter="blur(16px)"
                />
                <path 
                  d="M 100,185 C 220,135 440,135 560,155 C 680,175 750,145 795,185 C 755,225 630,215 520,215 C 410,215 220,215 100,185 Z" 
                  fill="currentColor" 
                  opacity="0.5"
                  filter="blur(8px)"
                />
                {/* Splatter texture detailing */}
                <circle cx="150" cy="130" r="15" fill="currentColor" opacity="0.3" filter="blur(12px)" />
                <circle cx="650" cy="220" r="25" fill="currentColor" opacity="0.25" filter="blur(18px)" />
                <circle cx="480" cy="110" r="30" fill="currentColor" opacity="0.35" filter="blur(22px)" />
              </svg>
            </div>
            
            {/* Real T-Shirts Image (Exact artwork uploaded by user) */}
            <div className="relative w-[96%] sm:w-[92%] md:w-[88%] aspect-[3/2] z-10 select-none pointer-events-none drop-shadow-[0_16px_36px_rgba(40,30,20,0.08)]">
              <Image
                src="/images/customize-preview.png?v=3"
                alt="Custom Apparel Preview"
                fill
                unoptimized
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                className="object-contain"
                priority
              />
            </div>
            
            {/* Elegant Circular Stamp Badge (Overlapping bottom right of brown shirt) */}
            <div className="absolute bottom-1 right-[-1%] sm:right-[4%] md:right-[6%] z-30 bg-[#FAF7F2]/95 backdrop-blur-sm rounded-full p-1 border border-black/5 shadow-xl">
              <svg viewBox="0 0 120 120" className="w-22 h-22 sm:w-26 sm:h-26 md:w-30 md:h-30 animate-[spin_55s_linear_infinite]">
                <path id="badgePath" d="M 60,60 m -45,0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0" fill="none" />
                <text className="text-[6.2px] font-black tracking-[0.15em] uppercase font-mono fill-black/65">
                  <textPath href="#badgePath">
                    • PREMIUM QUALITY • LYSEE STUDIO • CUSTOM MADE
                  </textPath>
                </text>
              </svg>
              {/* Logo center - remains static while circle rotates */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <div className="w-[56px] h-[56px] sm:w-[64px] sm:h-[64px] rounded-full border border-dashed border-black/10 flex flex-col items-center justify-center bg-[#FAF7F2]">
                  <span className="text-[8px] sm:text-[9.5px] font-extrabold tracking-widest text-black font-mono leading-none">LYSEE</span>
                  <div className="w-5.5 h-[0.5px] bg-black/20 my-0.5 sm:my-1" />
                  <span className="text-[6.5px] sm:text-[7.5px] font-bold tracking-[0.2em] text-[#8C7662] font-mono leading-none">STUDIO</span>
                </div>
              </div>
            </div>

          </div>
          
        </div>
        
        {/* PROCESS TIMELINE SECTION */}
        <div className="border-t border-black/[0.06] pt-20 md:pt-28 mt-20 md:mt-28">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8C7662]">
              OUR PROCESS
            </span>
            <h3 
              className={cn([
                playfair.className,
                "text-2xl sm:text-3xl md:text-4xl font-normal leading-tight text-black tracking-tight mt-2"
              ])}
            >
              Simple Steps. <span className="text-[#8C7662] italic">Exceptional</span> Results.
            </h3>
          </div>
          
          {/* Horizontal Grid Cards with Thin dividers */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8 md:gap-x-12 mt-12">
            
            {/* Step 01 */}
            <div className="flex items-start gap-4 lg:pr-4">
              <div className="flex-shrink-0 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#8C7662]/10 border border-[#8C7662]/20 flex items-center justify-center text-[10px] font-bold text-[#8C7662] font-mono">
                  01
                </div>
                <Shirt className="w-7 h-7 text-[#8C7662]/80 stroke-[1.25]" />
              </div>
              <div className="flex flex-col">
                <h4 className="text-xs font-black text-black tracking-widest uppercase">Choose</h4>
                <p className="text-[11px] sm:text-xs text-black/50 mt-1 leading-relaxed">
                  Select your product, fabric, color and size.
                </p>
              </div>
            </div>
            
            {/* Step 02 */}
            <div className="flex items-start gap-4 lg:px-4 lg:border-l lg:border-black/[0.08]">
              <div className="flex-shrink-0 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#8C7662]/10 border border-[#8C7662]/20 flex items-center justify-center text-[10px] font-bold text-[#8C7662] font-mono">
                  02
                </div>
                <Pencil className="w-6 h-6 text-[#8C7662]/80 stroke-[1.25]" />
              </div>
              <div className="flex flex-col">
                <h4 className="text-xs font-black text-black tracking-widest uppercase">Customize</h4>
                <p className="text-[11px] sm:text-xs text-black/50 mt-1 leading-relaxed">
                  Add text, upload your logo or create your design.
                </p>
              </div>
            </div>
            
            {/* Step 03 */}
            <div className="flex items-start gap-4 lg:px-4 lg:border-l lg:border-black/[0.08]">
              <div className="flex-shrink-0 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#8C7662]/10 border border-[#8C7662]/20 flex items-center justify-center text-[10px] font-bold text-[#8C7662] font-mono">
                  03
                </div>
                <Printer className="w-6 h-6 text-[#8C7662]/80 stroke-[1.25]" />
              </div>
              <div className="flex flex-col">
                <h4 className="text-xs font-black text-black tracking-widest uppercase">We Craft</h4>
                <p className="text-[11px] sm:text-xs text-black/50 mt-1 leading-relaxed">
                  Printed with precision using the best method for your design.
                </p>
              </div>
            </div>
            
            {/* Step 04 */}
            <div className="flex items-start gap-4 lg:pl-4 lg:border-l lg:border-black/[0.08]">
              <div className="flex-shrink-0 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#8C7662]/10 border border-[#8C7662]/20 flex items-center justify-center text-[10px] font-bold text-[#8C7662] font-mono">
                  04
                </div>
                <Truck className="w-7 h-7 text-[#8C7662]/80 stroke-[1.25]" />
              </div>
              <div className="flex flex-col">
                <h4 className="text-xs font-black text-black tracking-widest uppercase">We Deliver</h4>
                <p className="text-[11px] sm:text-xs text-black/50 mt-1 leading-relaxed">
                  Quality checked and shipped fast, across India.
                </p>
              </div>
            </div>
            
          </div>
        </div>

      </div>
    </section>
  );
};

export default CustomizeSection;
