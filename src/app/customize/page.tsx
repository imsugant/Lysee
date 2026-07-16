"use client";

import React, { useState } from "react";
import { satoshi } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import { HeroPreview } from "@/components/homepage/Hero/HeroPreview";
import { HeroCustomizer } from "@/components/homepage/Hero/HeroCustomizer";
import { HeroStats } from "@/components/homepage/Hero/HeroStats";
import { TShirtColor, FontStyle } from "@/components/homepage/Hero/HeroTypes";
import { Sparkles, Layers, Truck, CheckCircle2 } from "lucide-react";

const TSHIRT_COLORS: TShirtColor[] = [
  { name: "Cream White", hex: "#F5F2EB", textClass: "text-[#1C1917]" },
  { name: "Soot Charcoal", hex: "#2A2825", textClass: "text-[#F5F2EB]" },
  { name: "Sage Forest", hex: "#7F8E72", textClass: "text-[#1C1917]" },
  { name: "Warm Terracotta", hex: "#B88A75", textClass: "text-[#1C1917]" },
  { name: "Pure Sand", hex: "#DECBB5", textClass: "text-[#1C1917]" }
];

const FONT_STYLES: FontStyle[] = [
  { id: "handwritten", name: "Handwritten", className: "font-serif italic font-medium tracking-tight text-center" },
  { id: "streetwear", name: "Streetwear", className: "font-mono font-black uppercase tracking-widest text-center" },
  { id: "minimal", name: "Minimal", className: "font-sans uppercase tracking-[0.25em] font-light text-center" },
  { id: "luxury", name: "Luxury Serif", className: "font-serif font-semibold tracking-wide text-center" }
];

const PRESETS = [
  "make your own T-SHIRT!",
  "DESIGN YOUR STORY",
  "STAY MINIMAL.",
  "LYSEE D2C"
];

export default function CustomizePage() {
  const [customText, setCustomText] = useState("make\nyour\nOWN\nT-SHIRT!");
  const [selectedColor, setSelectedColor] = useState<TShirtColor>(TSHIRT_COLORS[0]);
  const [selectedFont, setSelectedFont] = useState<FontStyle>(FONT_STYLES[0]);

  return (
    <main className="min-h-screen bg-[#FAF9F6] py-12 md:py-20 animate-in fade-in duration-500">
      <div className="max-w-frame mx-auto px-6 xl:px-0">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#8C7662]">
            LYSEE STUDIO / BESPOKE COUTURE
          </span>
          <h1 
            className={cn([
              satoshi.className,
              "text-3xl md:text-5xl font-bold tracking-tight text-black mt-3 mb-4 uppercase"
            ])}
          >
            Bespoke Customizer Studio
          </h1>
          <div className="w-16 h-[1.5px] bg-[#8C7662]/40 mx-auto my-4" />
          <p className="text-black/60 text-sm leading-relaxed max-w-2xl mx-auto">
            Design your custom heavy-weight tee using our interactive luxury customizer. Choose premium fabrics, select shades, and tailor typography. Shipped with no minimum orders.
          </p>
        </div>

        {/* Two-Column Studio Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Column: Specs, Value Props & Process Explainer */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            <div className="bg-white border border-black/5 p-8 shadow-sm">
              <h3 className="text-xs font-black tracking-[0.2em] uppercase text-[#8C7662] mb-6 border-b border-black/5 pb-3">
                Craftsmanship Specifications
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 p-2 bg-[#FAF9F6] border border-black/5 h-fit text-[#8C7662]">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-black uppercase tracking-wider mb-1">
                      180-240 GSM Fabrics
                    </h4>
                    <p className="text-[11px] text-black/50 leading-relaxed">
                      Sourced combed ring-spun cotton and heavyweight organic terry fleece, built for elegant drape and lasting structure.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 p-2 bg-[#FAF9F6] border border-black/5 h-fit text-[#8C7662]">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-black uppercase tracking-wider mb-1">
                      High-Definition Prints
                    </h4>
                    <p className="text-[11px] text-black/50 leading-relaxed">
                      Choose photorealistic DTF, 3D puff print, or dense bespoke embroidery matching your tailored designs perfectly.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 p-2 bg-[#FAF9F6] border border-black/5 h-fit text-[#8C7662]">
                    <Truck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-black uppercase tracking-wider mb-1">
                      Nationwide Express
                    </h4>
                    <p className="text-[11px] text-black/50 leading-relaxed">
                      Every piece is printed on-demand with stringent quality control and dispatched within 24 to 48 hours.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 p-2 bg-[#FAF9F6] border border-black/5 h-fit text-[#8C7662]">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-black uppercase tracking-wider mb-1">
                      Zero Minimum Orders
                    </h4>
                    <p className="text-[11px] text-black/50 leading-relaxed">
                      Whether you are printing a single bespoke gift or setting up thousands of brand jerseys, we support you.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Spec Table */}
            <div className="bg-white border border-black/5 p-8 shadow-sm">
              <h3 className="text-xs font-black tracking-[0.2em] uppercase text-[#8C7662] mb-5 border-b border-black/5 pb-3">
                Order Technical Details
              </h3>
              <div className="flex flex-col gap-3.5">
                {[
                  { label: "Material Composition", value: "100% Cotton / Combed Ring-Spun" },
                  { label: "Printable Dimensions", value: "Up to 12\" x 16\" Standard A3" },
                  { label: "Ink Durability", value: "Guaranteed up to 50+ Domestic Washes" },
                  { label: "Bulk Discount", value: "Applicable starting at 10+ Pieces" },
                  { label: "Dispatch Channels", value: "Bluedart Air / Premium Couriers" }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs">
                    <span className="text-black/40 font-medium">{item.label}</span>
                    <span className="text-black font-semibold text-right">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Customizer Canvas Preview & Controls */}
          <div className="lg:col-span-6 relative w-full flex flex-col items-center">
            {/* Interactive Preview Canvas */}
            <HeroPreview 
              selectedColor={selectedColor}
              selectedFont={selectedFont}
              customText={customText}
            />

            {/* Interactive Customizer Toolbelt */}
            <HeroCustomizer 
              customText={customText}
              setCustomText={setCustomText}
              selectedColor={selectedColor}
              setSelectedColor={setSelectedColor}
              selectedFont={selectedFont}
              setSelectedFont={setSelectedFont}
              tshirtColors={TSHIRT_COLORS}
              fontStyles={FONT_STYLES}
              presets={PRESETS}
            />

            {/* Add to Cart Custom CTA */}
            <button
              onClick={() => {
                alert(`Bespoke design "${customText.replace(/\n/g, " ")}" in ${selectedColor.name} is saved! We've added this tailored request to your active designer desk.`);
              }}
              className="mt-6 w-full inline-flex items-center justify-center bg-black hover:bg-[#8C7662] text-white py-4 text-xs uppercase tracking-[0.25em] font-bold transition-all duration-300"
            >
              Add Custom Tee to Bag
            </button>
          </div>

        </div>

        {/* Low profile bottom stats */}
        <div className="mt-16">
          <HeroStats />
        </div>

      </div>
    </main>
  );
}
