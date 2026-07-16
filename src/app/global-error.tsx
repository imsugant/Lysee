"use client";

import React from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col items-center justify-center min-h-screen bg-white text-black p-6 font-sans">
        <div className="max-w-md w-full text-center space-y-6">
          <h1 className="text-3xl font-black uppercase tracking-wider text-[#8C7662]">
            Studio Error
          </h1>
          <p className="text-sm text-black/60 leading-relaxed">
            An unexpected error occurred in our digital atelier. We apologize for the inconvenience.
          </p>
          {error?.message && (
            <div className="p-4 bg-[#FAF9F6] border border-black/5 text-left rounded-none font-mono text-xs text-black/70 overflow-auto max-h-40">
              {error.message}
            </div>
          )}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => reset()}
              className="bg-black hover:bg-black/90 text-white text-xs uppercase tracking-widest font-bold py-3 px-8 transition-colors rounded-none"
            >
              Retry
            </button>
            <a
              href="/"
              className="border border-black/15 hover:border-black text-black text-xs uppercase tracking-widest font-bold py-3 px-8 transition-colors rounded-none inline-block text-center"
            >
              Return Home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
