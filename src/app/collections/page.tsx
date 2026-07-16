import React from "react";
import { satoshi } from "@/styles/fonts";
import { cn } from "@/lib/utils";

export default function CollectionsPage() {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 animate-in fade-in duration-700">
      <span className="text-xs uppercase tracking-widest text-black/40 font-bold mb-4">Volume I</span>
      <h1 className={cn([satoshi.className, "text-3xl md:text-5xl font-bold uppercase tracking-widest mb-6 text-black"])}>
        Collections
      </h1>
      <p className="max-w-[400px] text-sm md:text-base text-black/60 leading-relaxed font-normal mb-8">
        Our curated design concepts are currently in preparation.
      </p>
      <div className="text-xs uppercase tracking-widest font-bold border border-black/10 py-3 px-8 text-black/50">
        Coming Soon
      </div>
    </main>
  );
}
