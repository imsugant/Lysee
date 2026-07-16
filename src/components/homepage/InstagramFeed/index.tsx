"use client";

import React from "react";
import Image from "next/image";
import { satoshi } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import { Heart, MessageCircle, Play, Instagram } from "lucide-react";

const INSTAGRAM_POSTS = [
  {
    id: 1,
    src: "/images/pic1.png",
    likes: "1,428",
    comments: "84",
    type: "image",
    ratio: "aspect-[3/4]"
  },
  {
    id: 2,
    src: "/images/pic2.png",
    likes: "2,104",
    comments: "142",
    type: "reel",
    ratio: "aspect-[3/4]"
  },
  {
    id: 3,
    src: "/images/pic3.png",
    likes: "894",
    comments: "56",
    type: "image",
    ratio: "aspect-[4/5]"
  },
  {
    id: 4,
    src: "/images/pic4.png",
    likes: "3,485",
    comments: "211",
    type: "reel",
    ratio: "aspect-[3/4]"
  },
  {
    id: 5,
    src: "/images/pic5.png",
    likes: "1,118",
    comments: "72",
    type: "image",
    ratio: "aspect-[4/5]"
  },
  {
    id: 6,
    src: "/images/pic6.png",
    likes: "1,732",
    comments: "109",
    type: "image",
    ratio: "aspect-[3/4]"
  }
];

const InstagramFeed = () => {
  return (
    <section className="bg-[#FAF9F6] py-16 md:py-24 border-t border-black/5">
      <div className="max-w-frame mx-auto px-6 xl:px-0">
        
        {/* Editorial Heading */}
        <div className="flex flex-col items-center text-center mb-10 md:mb-14">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#8C7662] mb-3 block">
            SOCIAL GALLERY
          </span>
          <h2 className={cn([
            satoshi.className,
            "text-3xl md:text-5xl font-bold uppercase tracking-tight text-black mb-4"
          ])}>
            On Instagram @LYSEE.Studio
          </h2>
          <p className="text-black/50 text-xs uppercase tracking-[0.15em] font-semibold flex items-center gap-2">
            <Instagram className="w-4 h-4 text-[#8C7662]" /> Follow our design journey
          </p>
          <div className="w-12 h-[1px] bg-black/15 mt-6" />
        </div>

        {/* Masonry-Style Staggered Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {INSTAGRAM_POSTS.map((post, index) => (
            <div
              key={post.id}
              className={cn([
                post.ratio,
                "relative bg-white border border-black/[0.04] overflow-hidden group shadow-md hover:shadow-xl transition-all duration-500 rounded-[20px] cursor-pointer"
              ])}
            >
              {/* Product Image */}
              <div className="absolute inset-0 w-full h-full p-2 bg-[#FAF9F6]">
                <Image
                  src={post.src}
                  alt={`Instagram Showcase ${post.id}`}
                  fill
                  sizes="(max-w-768px) 50vw, 200px"
                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-[1.2s] ease-out"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Reels icon indicator */}
              {post.type === "reel" && (
                <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-sm p-1.5 rounded-full z-10 text-white">
                  <Play className="w-3 h-3 fill-current" />
                </div>
              )}

              {/* Luxury Overlapping Glass Hover Overlay with handles & metrics */}
              <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-between p-4 z-20">
                
                {/* Top: Handle */}
                <span className="text-[10px] font-bold text-white/90 uppercase tracking-widest font-mono">
                  @LYSEE.STUDIO
                </span>

                {/* Bottom: Metrics with Heart & Message Icons */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-4 text-white">
                    <div className="flex items-center gap-1.5">
                      <Heart className="w-4 h-4 fill-current text-[#FAF9F6]" />
                      <span className="text-[11px] font-bold tracking-wider font-mono">{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MessageCircle className="w-4 h-4 fill-current text-[#FAF9F6]" />
                      <span className="text-[11px] font-bold tracking-wider font-mono">{post.comments}</span>
                    </div>
                  </div>
                  <span className="text-[8px] text-white/50 uppercase tracking-[0.15em] font-medium">
                    CLICK TO VIEW POST
                  </span>
                </div>

              </div>

              {/* Decorative faint shadow box inside */}
              <div className="absolute inset-0 border border-black/5 pointer-events-none" />

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default InstagramFeed;
