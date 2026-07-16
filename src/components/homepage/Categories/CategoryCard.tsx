import React from "react";
import { satoshi } from "@/styles/fonts";
import { cn } from "@/lib/utils";

interface CategoryCardProps {
  name: string;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ name }) => {
  return (
    <span
      className={cn([
        satoshi.className,
        "text-white/60 hover:text-white transition-all text-xs md:text-sm uppercase tracking-widest font-semibold border-r last:border-r-0 border-white/15 pr-6 last:pr-0 md:border-r-0 md:pr-0 text-center"
      ])}
    >
      {name}
    </span>
  );
};
