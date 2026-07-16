"use client";

import { Product } from "@/types/product.types";
import Image from "next/image";
import React, { useState } from "react";

const PhotoSection = ({ data }: { data: Product }) => {
  const [selected, setSelected] = useState<string>(data.srcUrl);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isZoomed, setIsZoomed] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setCoords({ x, y });
  };

  return (
    <div className="flex flex-col-reverse lg:flex-row lg:space-x-4">
      {/* Thumbnails Gallery */}
      {data?.gallery && data.gallery.length > 0 && (
        <div className="flex lg:flex-col space-x-2 md:space-x-3 lg:space-x-0 lg:space-y-3 w-full lg:w-fit items-center lg:justify-start justify-center mt-3 lg:mt-0">
          {data.gallery.map((photo, index) => (
            <button
              key={index}
              type="button"
              className={`bg-[#F5F5F5] border rounded-[6px] w-[70px] sm:w-[90px] aspect-square overflow-hidden transition-all duration-300 ${
                selected === photo ? "border-black" : "border-black/5 hover:border-black/30"
              }`}
              onClick={() => setSelected(photo)}
            >
              <Image
                src={photo}
                width={90}
                height={90}
                className="w-full h-full object-contain"
                alt={`${data.title} thumbnail ${index + 1}`}
                priority
              />
            </button>
          ))}
        </div>
      )}

      {/* Main Image with Premium Interactive Hover Zoom */}
      <div 
        className="flex items-center justify-center bg-[#F5F5F5] border border-black/5 rounded-[8px] w-full aspect-[4/5] max-h-[530px] overflow-hidden relative cursor-zoom-in"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
      >
        <div className="w-full h-full relative overflow-hidden flex items-center justify-center">
          <Image
            src={selected}
            width={444}
            height={530}
            className="w-full h-full object-contain transition-transform duration-100 ease-out"
            alt={data.title}
            priority
            unoptimized
            style={{
              transformOrigin: `${coords.x}% ${coords.y}%`,
              transform: isZoomed ? "scale(2.2)" : "scale(1)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default PhotoSection;
