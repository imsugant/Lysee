"use client";

import React from "react";
import Image from "next/image";
import HeroBg from "../../../../public/images/Hero_Background.png";

export const HeroImage: React.FC = () => {
  return (
    <div className="absolute inset-0 w-full h-full z-0 select-none pointer-events-none">
      <div className="relative w-full h-full">
        <Image
          src={HeroBg}
          alt="LYSEE Luxury Editorial Background"
          fill
          priority
          quality={100}
          className="object-cover object-center lg:object-right select-none pointer-events-none"
          sizes="100vw"
          referrerPolicy="no-referrer"
        />
        
        {/* Subtle vignette / overlay as requested by the user:
            linear-gradient(rgba(0,0,0,0.30), rgba(0,0,0,0.15)) but subtle so the image is not too dark
         */}
        <div 
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.04) 0%, rgba(0, 0, 0, 0.08) 100%)",
          }}
        />
      </div>
    </div>
  );
};

export default HeroImage;
