import React from "react";
import { cn } from "@/lib/utils";
import { TShirtColor, FontStyle } from "./HeroTypes";
import { Type, Check } from "lucide-react";

interface HeroCustomizerProps {
  customText: string;
  setCustomText: (text: string) => void;
  selectedColor: TShirtColor;
  setSelectedColor: (color: TShirtColor) => void;
  selectedFont: FontStyle;
  setSelectedFont: (font: FontStyle) => void;
  tshirtColors: TShirtColor[];
  fontStyles: FontStyle[];
  presets: string[];
}

export const HeroCustomizer: React.FC<HeroCustomizerProps> = ({
  customText,
  setCustomText,
  selectedColor,
  setSelectedColor,
  selectedFont,
  setSelectedFont,
  tshirtColors,
  fontStyles,
  presets
}) => {
  return (
    <div className="w-full bg-white border border-black/5 shadow-[0_16px_40px_rgba(0,0,0,0.03)] p-5 mt-4 flex flex-col gap-4 rounded-none">
      {/* Custom text Input */}
      <div className="flex flex-col gap-1.5">
        <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-black/40">1. ENTER INSCRIPTION</span>
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-[#FAF9F6] text-black/50 border border-black/5 rounded-none">
            <Type className="w-4 h-4" />
          </div>
          <input 
            type="text" 
            value={customText.replace(/\n/g, " ")} 
            onChange={(e) => {
              const words = e.target.value.split(" ");
              if (words.length > 2) {
                setCustomText(words.slice(0, 2).join(" ") + "\n" + words.slice(2).join(" "));
              } else {
                setCustomText(e.target.value);
              }
            }}
            placeholder="Type your custom print here..."
            maxLength={30}
            className="flex-1 bg-[#FAF9F6] border border-black/5 rounded-none px-3.5 py-2 text-xs text-black placeholder:text-black/30 focus:outline-none focus:border-[#8C7662] transition-colors"
          />
        </div>
      </div>

      {/* Color Selection Buttons */}
      <div className="flex items-center justify-between border-t border-black/5 pt-3">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-black/40">2. KNIT SHADE</span>
          <span className="text-[9px] text-black/60 font-semibold tracking-wider uppercase mt-0.5">{selectedColor.name}</span>
        </div>
        <div className="flex items-center gap-2">
          {tshirtColors.map((color) => (
            <button
              key={color.name}
              onClick={() => setSelectedColor(color)}
              title={color.name}
              style={{ backgroundColor: color.hex }}
              className={cn([
                "w-6 h-6 rounded-full border border-black/10 transition-all duration-300 hover:scale-110 relative",
                selectedColor.name === color.name ? "ring-1 ring-[#8C7662] ring-offset-2 scale-115" : ""
              ])}
            >
              {selectedColor.name === color.name && (
                <Check className={cn([
                  "w-3 h-3 absolute inset-0 m-auto",
                  color.name === "Soot Charcoal" ? "text-white" : "text-black"
                ])} />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Font Selection Buttons */}
      <div className="flex flex-col gap-1.5 border-t border-black/5 pt-3">
        <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-black/40">3. TYPOGRAPHY STYLE</span>
        <div className="grid grid-cols-4 gap-1.5">
          {fontStyles.map((font) => (
            <button
              key={font.id}
              onClick={() => setSelectedFont(font)}
              className={cn([
                "py-1.5 text-[9px] font-bold uppercase tracking-widest border transition-colors",
                selectedFont.id === font.id 
                  ? "bg-black text-white border-black" 
                  : "bg-transparent text-black/60 border-black/10 hover:border-black/30"
              ])}
            >
              {font.name.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Preset suggestion tags */}
      <div className="flex items-center gap-1.5 flex-wrap border-t border-black/5 pt-3">
        <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-black/40">PRESETS:</span>
        {presets.map((preset) => (
          <button
            key={preset}
            onClick={() => {
              if (preset.includes("OWN")) {
                setCustomText("make\nyour\nOWN\nT-SHIRT!");
              } else {
                setCustomText(preset);
              }
            }}
            className="text-[9px] font-semibold px-2.5 py-1 bg-[#FAF9F6] text-black/60 rounded-none border border-black/5 hover:border-black/20 transition-all uppercase tracking-wider"
          >
            {preset.replace(/\n/g, " ")}
          </button>
        ))}
      </div>
    </div>
  );
};
