"use client";

import React, { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Image from "next/image";
import Link from "next/link";
import { satoshi } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BRAND } from "@/lib/brand";
import { ROUTES } from "@/lib/routes";
import { megaMenuData } from "./megaMenu.data";
import { Menu } from "lucide-react";

export const MobileNavigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Smooth scroll offset calculation for mobile sticky header
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setIsOpen(false);
    if (window.location.pathname === "/") {
      e.preventDefault();
      const element = document.getElementById(targetId);
      if (element) {
        const headerOffset = 70; // Mobile header offset
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        // Brief delay to allow sheet transition to finish before scrolling
        setTimeout(() => {
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        }, 300);
      }
    }
  };

  const menuLinks = [
    { label: "Customize", targetId: "customize-section", url: "/customize" },
    { label: "Blogs", targetId: "blogs-section", url: "/#blogs-section" },
    { label: "About Us", targetId: "footer", url: "/#footer" },
  ];

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <button 
          type="button" 
          aria-label="Open navigation menu"
          className="cursor-pointer p-1 text-black hover:opacity-70 transition-opacity"
        >
          <Menu className="w-5.5 h-5.5" />
        </button>
      </SheetTrigger>
      
      <SheetContent side="left" className="w-[300px] sm:w-[350px] bg-white p-6 overflow-y-auto">
        <SheetHeader className="mb-8 border-b border-black/5 pb-4">
          <SheetTitle asChild>
            <Link 
              href={ROUTES.HOME} 
              onClick={() => setIsOpen(false)}
              className={cn([satoshi.className, "text-xl font-bold tracking-[0.2em] text-black uppercase"])}
            >
              {BRAND.name}
            </Link>
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col items-start gap-4">
          {/* SHOP BY Accordion section */}
          <div className="w-full border-b border-black/5 pb-2">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="shop-by" className="border-none">
                <AccordionTrigger 
                  className={cn([
                    satoshi.className,
                    "text-xs font-bold uppercase tracking-[0.2em] text-black/70 hover:text-black py-2 hover:no-underline text-left"
                  ])}
                >
                  Shop By
                </AccordionTrigger>
                <AccordionContent className="pt-2 pb-0 pl-3 flex flex-col gap-3">
                  <Accordion type="single" collapsible className="w-full">
                    {megaMenuData.map((column, idx) => (
                      <AccordionItem key={idx} value={`col-${idx}`} className="border-b border-black/5 last:border-none">
                        <AccordionTrigger 
                          className={cn([
                            satoshi.className,
                            "text-[10px] font-black uppercase tracking-[0.15em] text-black/60 py-2 hover:no-underline text-left"
                          ])}
                        >
                          {column.title}
                        </AccordionTrigger>
                        <AccordionContent className="pt-2 pb-3 pl-3 flex flex-col gap-2">
                          {column.links.map((link, linkIdx) => (
                            <Link
                              key={linkIdx}
                              href={link.url}
                              onClick={() => setIsOpen(false)}
                              className="text-[10px] font-medium tracking-widest text-black/50 hover:text-black transition-colors uppercase py-0.5 block"
                            >
                              {link.label}
                            </Link>
                          ))}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Editorial Scrollable & Standard Links */}
          {menuLinks.map((link, idx) => (
            <Link
              key={idx}
              href={link.url}
              onClick={(e) => {
                if (link.targetId !== "customize-section") {
                  handleScrollTo(e, link.targetId);
                } else {
                  setIsOpen(false);
                }
              }}
              className={cn([
                satoshi.className,
                "text-xs font-bold uppercase tracking-[0.2em] text-black/70 hover:text-black py-2.5 border-b border-black/5 w-full text-left transition-colors"
              ])}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Footer info inside Mobile Menu */}
        <div className="mt-16 border-t border-black/5 pt-6 text-[9px] font-bold text-black/30 uppercase tracking-[0.2em] flex flex-col gap-1">
          <span>{BRAND.name} STUDIO</span>
          <span>DISPATCH WITHIN 24-48 HOURS</span>
          <span>NO MINIMUM ORDERS</span>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNavigation;
