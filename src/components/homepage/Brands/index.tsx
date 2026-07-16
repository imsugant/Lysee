import React from "react";
import { satoshi } from "@/styles/fonts";
import { cn } from "@/lib/utils";

const partnerBrands = [
  "Versace",
  "Zara",
  "Gucci",
  "Prada",
  "Calvin Klein"
];

const Brands = () => {
  return (
    <div className="bg-black py-8 md:py-10 border-b border-white/5">
      <div className="max-w-frame mx-auto flex flex-wrap items-center justify-center md:justify-between px-4 xl:px-0 gap-y-4 md:gap-y-0 gap-x-6 md:gap-x-12">
        {partnerBrands.map((brand, idx) => (
          <span
            key={idx}
            className={cn([
              satoshi.className,
              "text-white hover:text-white/80 transition-all text-xl md:text-2xl font-bold uppercase tracking-widest text-center opacity-70"
            ])}
          >
            {brand}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Brands;
