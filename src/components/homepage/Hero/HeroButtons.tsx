"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/lib/routes";

export const HeroButtons: React.FC = () => {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8 sm:mt-10 mb-12">
      {/* Primary Shop Button: Dark elegant pill */}
      <div className="h-12 transition-transform duration-300 hover:-translate-y-0.5 active:scale-98">
        <Link
          href={ROUTES.SHOP}
          className="inline-flex h-full w-full sm:w-auto items-center justify-center bg-black text-white hover:bg-[#8C7662] px-8 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors duration-300 group shadow-none"
        >
          <span>Shop Collection</span>
          <ArrowRight className="w-[18px] h-[18px] ml-2.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Secondary Customize Button: Transparent border pill */}
      <div className="h-12 transition-transform duration-300 hover:-translate-y-0.5 active:scale-98">
        <Link
          href="/customize"
          className="inline-flex h-full w-full sm:w-auto items-center justify-center bg-transparent border border-black/15 hover:border-black text-black px-8 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors duration-300"
        >
          Customize Yours
        </Link>
      </div>
    </div>
  );
};

export default HeroButtons;
