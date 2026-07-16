import React from "react";
import Link from "next/link";
import { satoshi } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import { MegaMenuColumn } from "./megaMenu.data";

interface CategoryColumnProps {
  column: MegaMenuColumn;
  onLinkClick?: () => void;
}

export const CategoryColumn: React.FC<CategoryColumnProps> = ({ 
  column, 
  onLinkClick 
}) => {
  return (
    <div className="flex flex-col gap-6 text-left">
      {/* Title */}
      <h3 
        className={cn([
          satoshi.className,
          "text-[11px] font-bold tracking-[0.25em] text-[#8C7662] uppercase"
        ])}
      >
        {column.title}
      </h3>
      
      {/* Links list */}
      <ul className="flex flex-col gap-3.5">
        {column.links.map((link, idx) => (
          <li key={idx} className="overflow-hidden">
            <Link
              href={link.url}
              onClick={onLinkClick}
              className="text-[14px] font-medium text-black hover:text-[#8C7662] transition-all duration-200 hover:translate-x-[3px] inline-block py-0.5"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryColumn;
