import React from "react";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { satoshi } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 text-black">
      <div className="flex flex-col items-center space-y-6 max-w-md">
        <AlertCircle className="w-16 h-16 text-black/10" strokeWidth={1} />
        
        <div className="space-y-2">
          <h1 className={cn([satoshi.className, "text-5xl font-black tracking-tighter"])}>
            404
          </h1>
          <h2 className="text-sm font-bold uppercase tracking-widest text-black/50">
            Page Not Found
          </h2>
          <p className="text-xs text-black/45 leading-relaxed pt-2">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full pt-4">
          <Link
            href={ROUTES.HOME}
            className="flex-1 bg-black hover:bg-black/90 text-white text-[10px] uppercase tracking-widest font-bold py-3.5 transition-colors text-center border border-black"
          >
            Go Home
          </Link>
          <Link
            href={ROUTES.SHOP}
            className="flex-1 bg-transparent hover:bg-black/5 text-black text-[10px] uppercase tracking-widest font-bold py-3.5 transition-all text-center border border-black/10 hover:border-black"
          >
            Explore Shop
          </Link>
        </div>
      </div>
    </main>
  );
}
