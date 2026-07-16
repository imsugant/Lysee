import React from "react";
import { Star, RefreshCw, Heart } from "lucide-react";

export const HeroStats: React.FC = () => {
  return (
    <div className="mt-20 bg-white border border-black/[0.04] p-6 rounded-none shadow-[0_12px_40px_rgba(0,0,0,0.01)] flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 max-w-5xl mx-auto">
      {/* Stat 1 */}
      <div className="flex items-center gap-3.5 w-full md:w-auto justify-center md:justify-start">
        <div className="p-2.5 bg-[#F5F2EB] border border-black/5 text-[#8C7662]">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <div>
          <span className="block text-xs font-black text-black uppercase tracking-widest">12K+ COMPLETED</span>
          <span className="block text-[10px] text-black/40 uppercase font-semibold mt-0.5">CUSTOM DESIGNS</span>
        </div>
      </div>

      <div className="hidden md:block w-[1px] h-8 bg-black/10" />

      {/* Stat 2 */}
      <div className="flex items-center gap-3.5 w-full md:w-auto justify-center md:justify-start">
        <div className="p-2.5 bg-[#F5F2EB] border border-black/5 text-[#8C7662]">
          <Star className="w-5 h-5 fill-current" />
        </div>
        <div>
          <span className="block text-xs font-black text-black uppercase tracking-widest">4.8 / 5.0 RATING</span>
          <span className="block text-[10px] text-black/40 uppercase font-semibold mt-0.5">EXCEPTIONAL SERVICE</span>
        </div>
      </div>

      <div className="hidden md:block w-[1px] h-8 bg-black/10" />

      {/* Stat 3 */}
      <div className="flex items-center gap-3.5 w-full md:w-auto justify-center md:justify-start">
        <div className="p-2.5 bg-[#F5F2EB] border border-black/5 text-[#8C7662]">
          <RefreshCw className="w-5 h-5" />
        </div>
        <div>
          <span className="block text-xs font-black text-black uppercase tracking-widest">15-DAY EXCHANGE</span>
          <span className="block text-[10px] text-black/40 uppercase font-semibold mt-0.5">HASSLE-FREE RETURNS</span>
        </div>
      </div>

      <div className="hidden md:block w-[1px] h-8 bg-black/10" />

      {/* Stat 4 */}
      <div className="flex items-center gap-3.5 w-full md:w-auto justify-center md:justify-start">
        <div className="p-2.5 bg-[#F5F2EB] border border-black/5 text-[#8C7662]">
          <Heart className="w-5 h-5" />
        </div>
        <div>
          <span className="block text-xs font-black text-black uppercase tracking-widest">PROUDLY LOCAL</span>
          <span className="block text-[10px] text-black/40 uppercase font-semibold mt-0.5">MADE WITH CARE IN INDIA</span>
        </div>
      </div>
    </div>
  );
};
