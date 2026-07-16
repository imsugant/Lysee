import React from "react";
import { cn } from "@/lib/utils";
import { TShirtColor, FontStyle } from "./HeroTypes";

interface HeroPreviewProps {
  selectedColor: TShirtColor;
  selectedFont: FontStyle;
  customText: string;
}

export const HeroPreview: React.FC<HeroPreviewProps> = ({
  selectedColor,
  selectedFont,
  customText
}) => {
  return (
    <div className="relative w-full aspect-square md:aspect-[4/5] bg-gradient-to-br from-[#EFECE7] via-[#F4F1EA] to-[#E5E1D8] rounded-none overflow-hidden flex flex-col items-center justify-center p-6 border border-black/[0.03] shadow-[0_32px_64px_rgba(0,0,0,0.05)] group/canvas">
      {/* Luxury Backlighting Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.85)_0%,transparent_75%)] opacity-80 pointer-events-none mix-blend-overlay" />

      {/* Soft Ambient Fabric Folds (SVG Overlays) */}
      <div className="absolute inset-0 opacity-[0.12] mix-blend-multiply pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M-10,30 Q30,60 70,40 T110,70" fill="none" stroke="#A8A395" strokeWidth="12" />
          <path d="M-10,70 Q40,40 90,80 T110,100" fill="none" stroke="#A8A395" strokeWidth="8" />
        </svg>
      </div>

      {/* Eucalyptus foliage overlay for COS / Aesop vibe */}
      <div className="absolute right-0 top-12 w-24 h-48 pointer-events-none opacity-25">
        <svg className="w-full h-full" viewBox="0 0 100 200" fill="none">
          <path d="M100,0 Q60,80 80,200" stroke="#717C64" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M80,30 C60,25 50,40 70,50 C80,45 85,35 80,30 Z" fill="#87957A" opacity="0.8" />
          <path d="M75,70 C50,65 40,80 60,95 C75,90 80,80 75,70 Z" fill="#818E74" opacity="0.75" />
          <path d="M82,110 C62,105 52,120 72,135 C82,130 87,120 82,110 Z" fill="#8D9D81" opacity="0.8" />
        </svg>
      </div>

      {/* Wood & Craftsmanship Stamp at bottom-left */}
      <div className="absolute bottom-4 left-4 border border-black/10 px-3 py-1.5 bg-white/70 backdrop-blur-sm shadow-sm flex flex-col pointer-events-none">
        <span className="text-[7px] text-black/40 uppercase tracking-widest font-mono">D2C COLLECTION</span>
        <span className="text-[8px] text-black font-black uppercase tracking-wider">STUDIO LYSEE</span>
      </div>

      {/* Cardboard Packaging Box at Bottom Right */}
      <div className="absolute bottom-4 right-4 bg-white/95 border border-black/5 p-4 rounded-none shadow-lg rotate-[-4deg] max-w-[150px] hidden md:block select-none pointer-events-none z-10">
        <span className="block text-[10px] font-black tracking-widest text-black uppercase">LYSEE</span>
        <span className="block text-[7px] text-black/50 tracking-wider uppercase mt-1">MADE FOR YOU</span>
        <div className="w-full h-[1px] bg-black/5 my-2" />
        <span className="block text-[6px] text-black/40 uppercase font-mono">100% ORGANIC COTTON</span>
      </div>

      {/* Interactive Mockup - Large T-Shirt */}
      <div className="relative w-[85%] h-[85%] flex items-center justify-center">
        
        {/* SVG T-Shirt with shading */}
        <svg viewBox="0 0 400 450" className="w-full h-full drop-shadow-[0_25px_40px_rgba(0,0,0,0.1)] overflow-visible">
          <defs>
            <linearGradient id="fabric-shading" x1="0" y1="0" x2="1" y2="0.5">
              <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
              <stop offset="45%" stopColor="rgba(0,0,0,0.01)" />
              <stop offset="65%" stopColor="rgba(0,0,0,0.08)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.18)" />
            </linearGradient>
          </defs>

          {/* Wooden Hanger */}
          {/* Hook */}
          <path d="M 200,45 C 205,10 180,10 185,25 C 190,40 200,45 200,55" fill="none" stroke="#4B5563" strokeWidth="4" strokeLinecap="round" />
          {/* Wooden shoulders */}
          <path d="M 120,102 Q 200,68 280,102" fill="none" stroke="#A78BFA" strokeWidth="1" />
          <path d="M 110,108 Q 200,74 290,108" fill="none" stroke="#9A7550" strokeWidth="14" strokeLinecap="round" />
          {/* Center hanger detail */}
          <path d="M 200,75 L 200,92" stroke="#7A5333" strokeWidth="8" strokeLinecap="round" />

          {/* T-Shirt Body */}
          <g>
            <path 
              d="M 135,105 
                 C 155,124 245,124 265,105 
                 L 335,142 
                 C 346,147 348,158 335,174 
                 L 305,204 
                 C 296,212 288,206 288,194 
                 L 293,172 
                 L 298,390 
                 C 298,405 292,412 270,412 
                 L 130,412 
                 C 108,412 102,405 102,390 
                 L 107,172 
                 L 112,194 
                 C 112,206 104,212 95,204 
                 L 65,174 
                 C 52,158 54,147 65,142 
                 Z" 
              fill={selectedColor.hex} 
              className="transition-colors duration-500"
              stroke="rgba(0,0,0,0.06)"
              strokeWidth="1.5"
            />
            
            {/* Fabric shading overlay */}
            <path 
              d="M 135,105 
                 C 155,124 245,124 265,105 
                 L 335,142 
                 C 346,147 348,158 335,174 
                 L 305,204 
                 C 296,212 288,206 288,194 
                 L 293,172 
                 L 298,390 
                 C 298,405 292,412 270,412 
                 L 130,412 
                 C 108,412 102,405 102,390 
                 L 107,172 
                 L 112,194 
                 C 112,206 104,212 95,204 
                 L 65,174 
                 C 52,158 54,147 65,142 
                 Z" 
              fill="url(#fabric-shading)" 
              style={{ mixBlendMode: "multiply", pointerEvents: "none" }}
            />

            {/* Collar inner stitching */}
            <path d="M 142,106 C 158,124 242,124 258,106" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="2.5" />
            
            {/* Wrinkles and fold detailing */}
            <path d="M 115,140 Q 140,165 160,185" fill="none" stroke="rgba(0,0,0,0.03)" strokeWidth="2" strokeLinecap="round" />
            <path d="M 285,140 Q 260,165 240,185" fill="none" stroke="rgba(0,0,0,0.03)" strokeWidth="2" strokeLinecap="round" />
            <path d="M 170,220 Q 200,280 180,360" fill="none" stroke="rgba(0,0,0,0.02)" strokeWidth="3" strokeLinecap="round" />
            <path d="M 230,200 Q 200,270 215,350" fill="none" stroke="rgba(0,0,0,0.02)" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>

        {/* Inside-Collar Brand Tag */}
        <div className="absolute top-[26%] left-1/2 -translate-x-1/2 text-[9px] tracking-[0.25em] font-bold text-black/30 pointer-events-none uppercase select-none">
          LYSEE
        </div>

        {/* CUSTOM USER TEXT PRINT PREVIEW */}
        <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55%] text-center select-none pointer-events-none">
          <p 
            className={cn([
              selectedFont.className,
              selectedColor.hex === "#2A2825" ? "text-white/95" : "text-black/90",
              "text-sm md:text-base leading-tight whitespace-pre-line drop-shadow-sm transition-colors duration-300 uppercase font-medium"
            ])}
          >
            {customText || "DESIGN HERE"}
          </p>
        </div>

      </div>
    </div>
  );
};
