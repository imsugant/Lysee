"use client";

import React from "react";
import { X } from "lucide-react";
import { satoshi } from "@/styles/fonts";
import { cn } from "@/lib/utils";

type SizeGuideModalProps = {
  isOpen: boolean;
  onClose: () => void;
  productType?: string;
};

const SizeGuideModal = ({ isOpen, onClose, productType }: SizeGuideModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div 
        className="absolute inset-0" 
        onClick={onClose} 
      />
      <div className="bg-white max-w-lg w-full rounded-none border border-black/10 p-6 md:p-8 flex flex-col space-y-6 shadow-2xl relative z-10 text-black">
        <div className="flex justify-between items-center pb-4 border-b border-black/10">
          <h3 className={cn([satoshi.className, "text-xl font-bold uppercase tracking-wider"])}>
            Size Chart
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

        {/* Tabular Size Data */}
        <div className="overflow-x-auto border border-black/10">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#FAF9F6] border-b border-black/10">
                <th className="p-3 font-bold uppercase tracking-wider border-r border-black/5">Size</th>
                <th className="p-3 font-bold uppercase tracking-wider border-r border-black/5">Chest (in)</th>
                <th className="p-3 font-bold uppercase tracking-wider border-r border-black/5">Length (in)</th>
                <th className="p-3 font-bold uppercase tracking-wider">Sleeve (in)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-black/5">
                <td className="p-3 font-semibold border-r border-black/5 bg-[#FAF9F6]/20">S</td>
                <td className="p-3 border-r border-black/5">38</td>
                <td className="p-3 border-r border-black/5">27</td>
                <td className="p-3">8.0</td>
              </tr>
              <tr className="border-b border-black/5">
                <td className="p-3 font-semibold border-r border-black/5 bg-[#FAF9F6]/20">M</td>
                <td className="p-3 border-r border-black/5">40</td>
                <td className="p-3 border-r border-black/5">28</td>
                <td className="p-3">8.5</td>
              </tr>
              <tr className="border-b border-black/5">
                <td className="p-3 font-semibold border-r border-black/5 bg-[#FAF9F6]/20">L</td>
                <td className="p-3 border-r border-black/5">42</td>
                <td className="p-3 border-r border-black/5">29</td>
                <td className="p-3">9.0</td>
              </tr>
              <tr className="border-b border-black/5">
                <td className="p-3 font-semibold border-r border-black/5 bg-[#FAF9F6]/20">XL</td>
                <td className="p-3 border-r border-black/5">44</td>
                <td className="p-3 border-r border-black/5">30</td>
                <td className="p-3">9.5</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold border-r border-black/5 bg-[#FAF9F6]/20">XXL</td>
                <td className="p-3 border-r border-black/5">46</td>
                <td className="p-3 border-r border-black/5">31</td>
                <td className="p-3">10.0</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Guidelines */}
        <div className="space-y-4 text-xs leading-relaxed text-black/60">
          <div>
            <strong className="text-black uppercase tracking-wider block mb-1">How to Measure</strong>
            <p>
              <strong>Chest:</strong> Measure around the fullest part of your chest, keeping the tape horizontal.
            </p>
            <p>
              <strong>Length:</strong> Measure from the highest point of the shoulder down to the hem.
            </p>
          </div>
          <div className="bg-[#FAF9F6] p-3.5 border border-black/5">
            <strong className="text-black uppercase tracking-wider block mb-1">Model & Fit Reference</strong>
            <p>
              Our streetwear items feature an intentional <strong>oversized relaxed drop shoulder</strong>. If you prefer a standard fit, we recommend ordering one size down.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SizeGuideModal;
