"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { satoshi } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import { megaMenuData } from "./megaMenu.data";
import { CategoryColumn } from "./CategoryColumn";
import { ArrowRight } from "lucide-react";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ 
  isOpen, 
  onClose
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        // Prevent closing if the user clicked the trigger button itself
        const trigger = document.getElementById("shop-by-trigger");
        if (trigger && trigger.contains(e.target as Node)) {
          return;
        }
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  return (
    <div
      ref={menuRef}
      className={cn([
        "absolute top-full left-1/2 -translate-x-1/2 w-full max-w-[1240px] bg-white border border-[#00000008] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.06)] z-50 py-12 px-12 hidden md:block",
        "transition-all duration-200 ease-out transform origin-top",
        isOpen 
          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto visible" 
          : "opacity-0 -translate-y-2 scale-[0.98] pointer-events-none invisible"
      ])}
    >
      {/* Invisible hover bridge to close the gap between the trigger button and the mega menu */}
      <div className="absolute top-[-30px] left-0 right-0 h-[30px] bg-transparent pointer-events-auto" />

      {/* 7-Column Grid Layout */}
      <div className="grid grid-cols-7 gap-x-8 gap-y-10 items-start">
        
        {/* Category Columns (1 to 6) */}
        {megaMenuData.map((column, idx) => (
          <CategoryColumn 
            key={idx} 
            column={column} 
            onLinkClick={onClose}
          />
        ))}

        {/* Column 7: Editorial Panel */}
        <div className="flex flex-col gap-4 text-left h-full">
          {/* Image Container */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF9F6] border border-black/5">
            <Image
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=600"
              alt="Architectural Silhouettes"
              fill
              sizes="250px"
              className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Editorial Text content */}
          <div className="flex flex-col gap-2 mt-1">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#8C7662]">
              VOLUME I
            </span>
            <h4 className={cn([satoshi.className, "text-sm font-bold text-black uppercase tracking-tight"])}>
              Architectural Silhouettes
            </h4>
            <p className="text-[11px] text-black/50 leading-relaxed font-light">
              Designed for everyday expression through premium fabrics, clean tailoring and timeless silhouettes.
            </p>
            <div className="mt-2">
              <Link
                href="/shop?sort=newest"
                onClick={onClose}
                className="text-[11px] font-bold uppercase tracking-widest text-black hover:text-[#8C7662] transition-colors border-b border-black pb-0.5 inline-flex items-center gap-1 group"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* Footer/Accent inside the Mega Menu */}
      <div className="mt-12 pt-5 border-t border-black/5 flex justify-between items-center text-[9px] font-bold text-black/30 uppercase tracking-[0.2em]">
        <span>LYSEE Bespoke Studio / Volume I</span>
        <span>Crafted with Integrity / Shipped within 24-48 Hours</span>
      </div>
    </div>
  );
};

export default MegaMenu;
