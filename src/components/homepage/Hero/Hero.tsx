"use client";

import React from "react";
import { HeroContent } from "./HeroContent";
import { HeroImage } from "./HeroImage";

export const Hero: React.FC = () => {
  return (
    <section 
      className="relative bg-[#FAF9F6] h-[720px] lg:h-[780px] xl:h-[860px] w-full overflow-hidden border-b border-black/5 select-none"
      id="hero-section"
    >
      {/* Editorial Hero Background Image */}
      <HeroImage />

      {/* Main Structural Container */}
      <div className="max-w-frame mx-auto px-6 xl:px-0 h-full w-full relative z-10 flex items-center pt-[90px] lg:pt-[110px]">
        {/* Left column text container - occupies 50-55% max width on desktop to guarantee zero overlap */}
        <div className="w-full lg:max-w-[55%] xl:max-w-[50%] flex flex-col justify-center h-full">
          <HeroContent />
        </div>
      </div>
    </section>
  );
};

export default Hero;
