"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { satoshi } from "@/styles/fonts";

export const DesktopNavigation: React.FC = () => {
  // Smooth scroll offset calculation for sticky header
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      const element = document.getElementById(targetId);
      if (element) {
        const headerOffset = 85; // Account for sticky navbar height
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
  };

  const navLinks = [
    { label: "Customize", targetId: "customize-section", url: "/customize" },
    { label: "Blogs", targetId: "blogs-section", url: "/#blogs-section" },
    { label: "About Us", targetId: "footer", url: "/#footer" },
  ];

  return (
    <nav className="flex items-center gap-6 lg:gap-8 h-full">
      {navLinks.map((link, idx) => (
        <Link
          key={idx}
          href={link.url}
          onClick={(e) => {
            if (link.targetId !== "customize-section") {
              handleScrollTo(e, link.targetId);
            }
          }}
          className={cn([
            satoshi.className,
            "text-xs font-semibold uppercase tracking-[0.2em] text-black/70 hover:text-black transition-colors py-4 relative group"
          ])}
        >
          {link.label}
          <span className="absolute bottom-3.5 left-0 w-full h-[1px] bg-[#8C7662] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
        </Link>
      ))}
    </nav>
  );
};

export default DesktopNavigation;
