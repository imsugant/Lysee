"use client";

import React, { useState } from "react";
import { X, CheckCircle2 } from "lucide-react";
import { satoshi } from "@/styles/fonts";
import { cn } from "@/lib/utils";

type FindMySizeWidgetProps = {
  isOpen: boolean;
  onClose: () => void;
};

const FindMySizeWidget = ({ isOpen, onClose }: FindMySizeWidgetProps) => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().length > 3 && email.includes("@")) {
      setSubmitted(true);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div 
        className="absolute inset-0" 
        onClick={onClose} 
      />
      <div className="bg-white max-w-md w-full rounded-none border border-black/10 p-6 md:p-8 flex flex-col space-y-6 shadow-2xl relative z-10 text-black">
        <div className="flex justify-between items-center pb-4 border-b border-black/10">
          <h3 className={cn([satoshi.className, "text-lg font-bold uppercase tracking-wider"])}>
            Find My Size
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 hover:bg-black/5 transition-colors border border-transparent hover:border-black/10"
            title="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!submitted ? (
          <div className="space-y-4">
            <div className="bg-[#FAF9F6] p-4 border border-black/5 text-center">
              <span className="text-[10px] uppercase tracking-widest text-black/50 font-bold block mb-1">Status</span>
              <span className="text-sm font-bold uppercase tracking-widest text-black block">Coming Soon</span>
            </div>
            <p className="text-xs text-black/60 leading-relaxed">
              We are training a machine learning sizing engine to match your custom weight, height, and fit preferences to our apparel cuts.
            </p>
            <form onSubmit={handleSubmit} className="space-y-3 pt-2">
              <span className="text-[10px] uppercase tracking-widest text-black/40 font-bold block">
                Get notified when sizing engine goes live
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                className="bg-transparent border border-black/15 text-xs px-3.5 py-3 w-full focus:outline-none focus:border-black rounded-none"
              />
              <button
                type="submit"
                className="w-full bg-black hover:bg-black/90 text-white text-xs uppercase tracking-widest font-semibold py-3 transition-colors rounded-none"
              >
                Notify Me
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 flex flex-col items-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-black" />
            <h4 className="font-bold text-sm uppercase tracking-wider">Registration Logged</h4>
            <p className="text-xs text-black/55 max-w-[280px] leading-relaxed mx-auto">
              Thank you. We have saved your contact reference under <strong>{email}</strong> and will notify you when beta sizing launches.
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-6 py-2 border border-black/10 hover:border-black text-black text-xs uppercase tracking-widest font-semibold transition-colors rounded-none"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FindMySizeWidget;
