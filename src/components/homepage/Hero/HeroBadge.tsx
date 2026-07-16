"use client";

import React from "react";
import { satoshi } from "@/styles/fonts";
import { cn } from "@/lib/utils";

export const HeroBadge: React.FC = () => {
  return (
    <div className="mb-6 flex items-center gap-4">
      <span className={cn([
        satoshi.className,
        "text-[11px] lg:text-[12px] font-semibold uppercase tracking-[0.2em] text-[#8C7662]"
      ])}>
        Custom Apparel, Made for You
      </span>
      <div className="h-[1.5px] w-16 lg:w-24 bg-[#8C7662]/30" />
    </div>
  );
};

export default HeroBadge;
