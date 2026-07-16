"use client";

import { cn } from "@/lib/utils";
import { satoshi } from "@/styles/fonts";
import React from "react";
import DressStyleCard from "./DressStyleCard";
import { ROUTES } from "@/lib/routes";

const DressStyle = () => {
  return (
    <div className="px-6 xl:px-0">
      <section className="max-w-frame mx-auto bg-[#FAF9F6] border border-black/5 px-8 pb-8 pt-12 md:p-[80px] rounded-none text-center">
        <h2
          className={cn([
            satoshi.className,
            "text-[28px] leading-[32px] md:text-4xl font-bold tracking-widest text-black uppercase mb-8 md:mb-16",
          ])}
        >
          Shop By Collection
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-5">
          <div className="md:col-span-5">
            <DressStyleCard
              title="Oversized Drops"
              url={`${ROUTES.SHOP}?fit=Oversized+Fit`}
              imageUrl="/images/dress-style-1.png"
            />
          </div>
          <div className="md:col-span-7">
            <DressStyleCard
              title="Minimal Basics"
              url={`${ROUTES.SHOP}?style=Minimalist`}
              imageUrl="/images/dress-style-2.png"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-7">
            <DressStyleCard
              title="Graphic Streetwear"
              url={`${ROUTES.SHOP}?printType=Screen+print`}
              imageUrl="/images/dress-style-3.png"
            />
          </div>
          <div className="md:col-span-5">
            <DressStyleCard
              title="Limited Editions"
              url={`${ROUTES.SHOP}?collection=limited`}
              imageUrl="/images/dress-style-4.png"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default DressStyle;
