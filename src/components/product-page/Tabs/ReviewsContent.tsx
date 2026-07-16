import { Button } from "@/components/ui/button";
import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ReviewCard from "@/components/common/ReviewCard";
import { reviewsData } from "@/lib/productData";
import Rating from "@/components/ui/Rating";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { satoshi } from "@/styles/fonts";

const ReviewsContent = () => {
  return (
    <section className="text-black">
      {/* Visual Stars Breakdown & Summary */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8 pb-8 border-b border-black/10">
        <div className="md:col-span-4 flex flex-col items-center justify-center p-6 bg-[#FAF9F6] border border-black/5 text-center">
          <span className="text-5xl font-bold tracking-tight text-black mb-2">4.8</span>
          <div className="flex items-center space-x-1 mb-2">
            <Rating initialValue={4.8} allowFraction SVGclassName="inline-block" size={16} readonly />
          </div>
          <span className="text-[10px] text-black/50 uppercase tracking-widest font-semibold">Based on 451 Verified Purchases</span>
        </div>
        
        <div className="md:col-span-8 flex flex-col justify-center space-y-2 max-w-md w-full">
          {[
            { stars: 5, pct: 85 },
            { stars: 4, pct: 10 },
            { stars: 3, pct: 3 },
            { stars: 2, pct: 1 },
            { stars: 1, pct: 1 }
          ].map((row) => (
            <div key={row.stars} className="flex items-center text-[10px] uppercase tracking-wider text-black/60">
              <span className="w-14 font-semibold">{row.stars} Stars</span>
              <div className="flex-1 bg-black/5 h-1.5 mx-3 rounded-none overflow-hidden">
                <div className="bg-black h-full" style={{ width: `${row.pct}%` }} />
              </div>
              <span className="w-8 text-right font-bold text-black">{row.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between flex-col sm:flex-row mb-6">
        <div className="flex items-center mb-4 sm:mb-0">
          <h3 className="text-sm font-bold uppercase tracking-widest text-black mr-2">
            All Reviews
          </h3>
          <span className="text-xs text-black/50">(451)</span>
        </div>
        <div className="flex items-center space-x-2.5">
          <Select defaultValue="latest">
            <SelectTrigger className="min-w-[130px] font-semibold text-xs px-4 py-3 text-black bg-[#F5F5F5] border border-black/5 rounded-none h-11">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-none">
              <SelectItem value="latest">Latest</SelectItem>
              <SelectItem value="most-relevant">Most Relevant</SelectItem>
              <SelectItem value="oldest">Oldest</SelectItem>
            </SelectContent>
          </Select>

          <Button
            type="button"
            className="px-5 py-3 rounded-none bg-black font-semibold text-xs uppercase tracking-widest h-11 hover:bg-black/90 transition-colors"
          >
            Write a Review
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
        {reviewsData.map((review) => (
          <ReviewCard key={review.id} data={review} isAction isDate className="rounded-none" />
        ))}
      </div>
      
      <div className="w-full text-center">
        <Link
          href="#"
          className="inline-block w-[240px] px-8 py-4 border rounded-none hover:bg-black hover:text-white text-black transition-all font-semibold text-xs uppercase tracking-widest border-black/10"
        >
          Load More Reviews
        </Link>
      </div>
    </section>
  );
};

export default ReviewsContent;
