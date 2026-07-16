"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { satoshi } from "@/styles/fonts";
import { BRAND } from "@/lib/brand";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";
import { SearchBar } from "./SearchBar";
import { HeaderActions } from "./HeaderActions";
import { MegaMenu } from "./MegaMenu";
import { ChevronDown } from "lucide-react";
import { LyseeLogo } from "@/components/common/LyseeLogo";

export const Header: React.FC = () => {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setIsScrolled(false);
      return;
    }
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsMegaMenuOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsMegaMenuOpen(false);
    }, 150);
  };

  const handleToggle = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsMegaMenuOpen((prev) => !prev);
  };

  return (
    <header 
      className={cn(
        "w-full transition-all duration-300 ease-out",
        isHome
          ? isScrolled
            ? "fixed top-0 left-0 bg-white/95 backdrop-blur-md border-b border-black/5 z-50 shadow-sm translate-y-0"
            : "absolute top-0 left-0 bg-transparent border-b border-transparent z-40 shadow-none text-black"
          : "sticky top-0 bg-white/95 backdrop-blur-md border-b border-black/5 z-40"
      )}
    >
      <div className="flex relative max-w-frame mx-auto items-center justify-between py-4 md:py-5 px-4 xl:px-0">
        
        {/* Left: Brand Logo & Mobile Trigger */}
        <div className="flex items-center">
          <div className="block md:hidden mr-4">
            <MobileNavigation />
          </div>
          <Link
            href="/"
            className="mr-3 lg:mr-10 flex items-center"
            aria-label="LYSEE Home"
          >
            <LyseeLogo className="h-8 md:h-11 lg:h-12 w-auto transition-opacity hover:opacity-80" />
          </Link>
        </div>
        
        {/* Center-Left: Desktop Luxury Navigation */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 h-full">
          {/* Shared hover container that wraps both the Shop By trigger and the MegaMenu */}
          <div
            className="flex items-center h-full"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              id="shop-by-trigger"
              type="button"
              onClick={handleToggle}
              className={cn([
                satoshi.className,
                "text-xs font-semibold uppercase tracking-[0.2em] text-black/70 hover:text-black transition-colors flex items-center gap-1.5 py-4 cursor-pointer"
              ])}
            >
              Shop By
              <ChevronDown className={cn([
                "w-3.5 h-3.5 transition-transform duration-300",
                isMegaMenuOpen ? "rotate-180 text-black" : "text-black/40"
              ])} />
            </button>

            {/* MegaMenu is placed here, so it is wrapped by the shared hover container! */}
            <MegaMenu 
              isOpen={isMegaMenuOpen}
              onClose={() => setIsMegaMenuOpen(false)}
            />
          </div>

          <DesktopNavigation />
        </div>

        {/* Center-Right: Search Bar */}
        <div className="hidden md:flex flex-1 justify-center mr-6">
          <SearchBar />
        </div>

        {/* Right: Actions (Wishlist, Cart, User) */}
        <HeaderActions />
      </div>
    </header>
  );
};

export default Header;
