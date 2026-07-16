"use client";

import React from "react";
import Image from "next/image";
import { satoshi } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import { ArrowUpRight, BookOpen, Clock, Heart, Award } from "lucide-react";
import Link from "next/link";

export const BlogPreview: React.FC = () => {
  const categories = [
    { name: "Style Guides", count: 12 },
    { name: "Printing Knowledge", count: 8 },
    { name: "Behind The Scenes", count: 15 },
    { name: "Manufacturing Stories", count: 6 },
    { name: "Customer Stories", count: 19 },
    { name: "Product Launches", count: 4 }
  ];

  const featuredPost = {
    category: "Style Guides",
    title: "The Silhouette Guide: Mastering Oversized Garment Proportions",
    desc: "Luxury oversized knitwear demands deliberate pairing. In this volume of the LYSEE Journal, our design team breaks down the visual geometry of heavy-weight cotton drapes.",
    date: "July 15, 2026",
    readTime: "5 min read",
    imageUrl: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=1000"
  };

  const secondaryPosts = [
    {
      category: "Printing Knowledge",
      title: "Puff Print vs. Embroidery: Deciding Your Artwork's Medium",
      desc: "An in-depth chemical and textural comparison of high-density expander inks versus custom silk threading.",
      date: "June 28, 2026",
      readTime: "4 min read",
      imageUrl: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&q=80&w=600"
    },
    {
      category: "Manufacturing Stories",
      title: "Inside Our Cotton Mill: Sustainable Yarn Spin Sourcing in Tiruppur",
      desc: "Tracing the route of our long-staple combed cotton from raw seed harvest to the high-gauge spinning machines.",
      date: "June 12, 2026",
      readTime: "6 min read",
      imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600"
    }
  ];

  const quickLinks = [
    { title: "Essential Care: How to Wash Heavy-Weight DTF Printed Tees", tag: "Care Guide" },
    { title: "Bespoke Branding: Corporate Merchandising Done Honestly", tag: "Business" },
    { title: "The Rise of Streetwear in Luxury Contemporary Spaces", tag: "Editorial" },
    { title: "Soot Charcoal: The Technical Formulation of Our Signature Tint", tag: "Behind the Scenes" }
  ];

  return (
    <section 
      id="blogs-section" 
      className="bg-white border-b border-black/5 py-20 md:py-28 overflow-hidden relative"
    >
      <div className="max-w-frame mx-auto px-6 xl:px-0 relative z-10">
        
        {/* Title Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-black/5 pb-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#8C7662]">
              LYSEE JOURNAL / CONTEMPORARY INSIGHTS
            </span>
            <h2 
              className={cn([
                satoshi.className,
                "text-3xl md:text-5xl font-bold tracking-tight text-black mt-3 uppercase"
              ])}
            >
              The Editorial Desk
            </h2>
          </div>
          <p className="text-black/50 text-xs md:text-sm max-w-sm mt-4 md:mt-0 leading-relaxed font-light">
            Insights on bespoke apparel, textile sourcing, printing science, contemporary style guides, and local production narratives.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14">
          
          {/* Column 1: Large Featured Article (Col-Span 6) */}
          <div className="lg:col-span-6 flex flex-col gap-6 group">
            <div className="relative aspect-[16/10] bg-[#F5F2EB] border border-black/5 overflow-hidden">
              <Image 
                src={featuredPost.imageUrl}
                alt={featuredPost.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-w-768px) 100vw, 50vw"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-4 left-4 bg-white px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-black border border-black/5">
                {featuredPost.category}
              </span>
            </div>
            
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-4 text-[10px] text-black/40 uppercase font-bold tracking-wider">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {featuredPost.readTime}
                </span>
                <span>•</span>
                <span>{featuredPost.date}</span>
              </div>
              
              <h3 
                className={cn([
                  satoshi.className,
                  "text-xl md:text-2xl font-bold text-black uppercase tracking-tight group-hover:text-[#8C7662] transition-colors"
                ])}
              >
                <Link href="#" className="flex items-start justify-between gap-4">
                  {featuredPost.title}
                  <ArrowUpRight className="w-5 h-5 flex-shrink-0 mt-1 opacity-40 group-hover:opacity-100 transition-opacity" />
                </Link>
              </h3>
              
              <p className="text-xs md:text-sm text-black/60 leading-relaxed font-light">
                {featuredPost.desc}
              </p>
              
              <div className="mt-2">
                <Link 
                  href="#"
                  className="text-xs font-black uppercase tracking-widest text-black hover:text-[#8C7662] transition-colors border-b border-black pb-0.5"
                >
                  Read Investigation
                </Link>
              </div>
            </div>
          </div>

          {/* Column 2: Secondary Articles (Col-Span 3) */}
          <div className="lg:col-span-3 flex flex-col gap-8">
            {secondaryPosts.map((post, idx) => (
              <div key={idx} className="flex flex-col gap-4 group">
                <div className="relative aspect-[16/10] bg-[#F5F2EB] border border-black/5 overflow-hidden">
                  <Image 
                    src={post.imageUrl}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    sizes="(max-w-768px) 100vw, 25vw"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-white px-2 py-0.5 text-[8px] font-bold uppercase tracking-widest text-black border border-black/5">
                    {post.category}
                  </span>
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <span className="text-[9px] text-black/40 uppercase font-semibold tracking-wider">
                    {post.date}
                  </span>
                  <h4 className="text-xs font-bold text-black uppercase tracking-wider leading-snug group-hover:text-[#8C7662] transition-colors">
                    <Link href="#">{post.title}</Link>
                  </h4>
                  <p className="text-[11px] text-black/50 line-clamp-2 leading-relaxed">
                    {post.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Column 3: Categories & Micro-briefs (Col-Span 3) */}
          <div className="lg:col-span-3 flex flex-col gap-8">
            
            {/* Journal Topics */}
            <div className="bg-[#FAF9F6] border border-black/5 p-5">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-black mb-4 flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-[#8C7662]" /> Journal Topics
              </h4>
              <div className="flex flex-col gap-2.5">
                {categories.map((cat, idx) => (
                  <Link 
                    key={idx} 
                    href="#" 
                    className="flex justify-between items-center text-xs text-black/60 hover:text-black transition-colors"
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] font-mono text-black/40 bg-white border border-black/5 px-1.5 py-0.5">
                      {cat.count}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Briefs List */}
            <div className="flex flex-col gap-4">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-black flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-[#8C7662]" /> Trending Guides
              </h4>
              <div className="flex flex-col gap-4">
                {quickLinks.map((item, idx) => (
                  <div key={idx} className="border-b border-black/[0.04] pb-3 last:border-0 last:pb-0">
                    <span className="text-[8px] font-bold text-[#8C7662] uppercase tracking-widest block mb-1">
                      {item.tag}
                    </span>
                    <Link 
                      href="#" 
                      className="text-xs font-semibold text-black hover:text-[#8C7662] leading-snug transition-colors block"
                    >
                      {item.title}
                    </Link>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Global CTA */}
        <div className="text-center mt-16 md:mt-20 border-t border-black/5 pt-10">
          <Link
            href="/blogs"
            className="inline-block border border-black/20 text-black px-12 py-4.5 text-xs uppercase tracking-[0.25em] font-bold hover:border-black hover:bg-black hover:text-[#FAF9F6] transition-all duration-500 rounded-none relative overflow-hidden group"
          >
            <span className="relative z-10">View All Articles</span>
            <span className="absolute inset-0 bg-black scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-500 ease-out z-0" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default BlogPreview;
