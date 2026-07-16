"use client";

import React, { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { IoMdCheckmark } from "react-icons/io";
import { cn } from "@/lib/utils";

const ColorsSection = () => {
  const [selected, setSelected] = useState<string>("#000000");

  return (
    <Accordion type="single" collapsible defaultValue="filter-colors">
      <AccordionItem value="filter-colors" className="border-none">
        <AccordionTrigger className="text-black font-bold text-xl hover:no-underline p-0 py-0.5">
          Colors
        </AccordionTrigger>
        <AccordionContent className="pt-4 pb-0">
          <div className="flex space-2.5 flex-wrap md:grid grid-cols-5 gap-2.5">
            {[
              "#000000", // Black
              "#FFFFFF", // White
              "#E0E0E0", // Grey
              "#E5D9C4", // Beige
              "#1C2430", // Navy
              "#4E5D4C", // Olive
              "#3E4A56", // Denim
              "#2F3E46", // Slate
              "#D4E2D4", // Sage
              "#E8D8C8", // Oatmeal
            ].map((color, index) => (
              <button
                key={index}
                type="button"
                style={{ backgroundColor: color }}
                className={cn([
                  "rounded-full w-8 h-8 flex items-center justify-center border border-black/10 transition-all",
                  selected === color ? "ring-1 ring-black ring-offset-2 scale-105" : "hover:scale-105"
                ])}
                onClick={() => setSelected(color)}
                title={color}
              >
                {selected === color && (
                  <IoMdCheckmark className={`text-xs ${
                    color === "#FFFFFF" || color === "#FAF3F0" || color === "#E0F2FE" 
                      ? "text-black" 
                      : "text-white"
                  }`} />
                )}
              </button>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default ColorsSection;
