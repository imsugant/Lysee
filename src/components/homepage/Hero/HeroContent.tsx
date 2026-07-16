"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { satoshi, playfair } from "@/styles/fonts";
import { HeroBadge } from "./HeroBadge";
import { HeroButtons } from "./HeroButtons";
import { Sparkles, Palette, ShieldCheck, Truck } from "lucide-react";

export const HeroContent: React.FC = () => {
  const featureItems = [
    {
      icon: Sparkles,
      title: "Premium Cotton",
      desc: "180 GSM KNIT",
    },
    {
      icon: Palette,
      title: "DTF Precision",
      desc: "CRISP PRINTS",
    },
    {
      icon: ShieldCheck,
      title: "Sustainable",
      desc: "ORGANIC KNITS",
    },
    {
      icon: Truck,
      title: "Fast Shipping",
      desc: "PAN INDIA",
    },
  ];

  return (
    <div className="flex flex-col justify-center h-full relative z-10 text-left gap-4 md:gap-5">
      {/* Eyebrow */}
      <div>
        <HeroBadge />
      </div>

      {/* Heading */}
      <h1
        className={cn([
          playfair.className,
          "font-normal text-black tracking-[-0.01em] lg:tracking-[-0.02em] mt-2"
        ])}
        style={{
          fontSize: "clamp(2.5rem, 5.2vw, 4.2rem)",
          lineHeight: "1.15",
        }}
      >
        Wear Your Story.<br />
        Designed Your Way.
      </h1>

      {/* Editorial Subheading */}
      <p className={cn(playfair.className, "text-[#8C7662] text-[20px] lg:text-[24px] font-medium tracking-normal")}>
        Design. Print. Wear.
      </p>

      {/* Description paragraph */}
      <p className="text-black/65 text-[14px] lg:text-[15px] max-w-[46ch] font-light leading-[1.8]">
        Personalized T-shirts, sportswear, corporate uniforms, and event apparel made with premium fabrics and precision printing.
      </p>

      {/* CTA Pill Buttons */}
      <div className="pt-2">
        <HeroButtons />
      </div>

      {/* Feature Cards Grid: 4 columns desktop, 2 columns tablet/mobile */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-8 mt-4 border-t border-black/5">
        {featureItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="flex items-start gap-3 p-4 bg-transparent border border-black/5 hover:border-black/10 transition-colors rounded-[12px]"
            >
              {/* Only 1 accent color used for icons - #8C7662 */}
              <div className="text-[#8C7662] mt-0.5 shrink-0">
                <Icon className="w-[18px] h-[18px]" />
              </div>
              <div className="flex flex-col gap-0.5">
                <h4 className="text-[11px] font-bold text-black uppercase tracking-wider leading-none">
                  {item.title}
                </h4>
                <p className="text-[9px] text-black/40 font-semibold uppercase tracking-wider leading-none mt-1">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HeroContent;
