"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Product } from "@/types/product.types";
import { formatPrice } from "@/lib/utils";
import { allProducts } from "@/lib/productData";
import { ROUTES } from "@/lib/routes";

const productsCatalog: Product[] = allProducts;

const trendingSearches = [
  "Oversized Tees",
  "Linen Shirts",
  "Festive Kurtas",
  "Slim Fit Denim",
  "Cropped Jackets",
];

export const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("lysee_recent_searches");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setTimeout(() => setRecentSearches(parsed), 0);
      } catch (e) {
        setTimeout(() => setRecentSearches([]), 0);
      }
    }
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    // Save to recent
    const updated = [
      query.trim(),
      ...recentSearches.filter((item) => item !== query.trim()),
    ].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("lysee_recent_searches", JSON.stringify(updated));

    setIsOpen(false);
    router.push(`${ROUTES.SHOP}?search=${encodeURIComponent(query.trim())}`);
  };

  const handleSuggestionClick = (term: string) => {
    setQuery(term);
    const updated = [
      term,
      ...recentSearches.filter((item) => item !== term),
    ].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("lysee_recent_searches", JSON.stringify(updated));
    setIsOpen(false);
    router.push(`${ROUTES.SHOP}?search=${encodeURIComponent(term)}`);
  };

  const clearRecent = (e: React.MouseEvent) => {
    e.stopPropagation();
    setRecentSearches([]);
    localStorage.removeItem("lysee_recent_searches");
  };

  // Filter catalog based on query
  const filteredProducts = query.trim()
    ? productsCatalog.filter((product) =>
        product.title.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div ref={containerRef} className="relative flex-1 max-w-[240px]">
      <form onSubmit={handleSearchSubmit} className="flex items-center gap-2.5 w-full">
        <div className="flex-1 flex bg-transparent border border-black rounded-full px-4 py-1.5 items-center w-full focus-within:ring-1 focus-within:ring-black transition-all">
          <input
            type="search"
            name="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsOpen(true)}
            placeholder="Search..."
            className="bg-transparent placeholder:text-black/60 text-sm w-full focus:outline-none py-0 text-black"
            autoComplete="off"
          />
        </div>
        <button 
          type="submit" 
          className="flex-shrink-0 cursor-pointer p-1 text-black opacity-75 hover:opacity-100 transition-all flex items-center justify-center" 
          aria-label="Search"
        >
          <Search className="w-5.5 h-5.5" />
        </button>
      </form>

      {/* Popover suggestions */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-black/10 shadow-2xl rounded-none p-5 z-50 flex flex-col space-y-5 max-h-[420px] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Instant catalog matches */}
          {query.trim().length > 0 ? (
            <div>
              <span className="text-[10px] uppercase tracking-widest text-black/40 font-bold block mb-3">
                Products Match ({filteredProducts.length})
              </span>
              {filteredProducts.length > 0 ? (
                <div className="flex flex-col space-y-2">
                  {filteredProducts.slice(0, 4).map((product) => (
                    <Link
                      href={`${ROUTES.SHOP}/product/${product.id}/${product.title.split(" ").join("-")}`}
                      key={product.id}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center space-x-3 p-1.5 hover:bg-[#F5F5F5] rounded-none transition-all"
                    >
                      <div className="w-10 h-12 relative bg-[#F5F5F5] rounded-none overflow-hidden flex-shrink-0 flex items-center justify-center">
                        <Image
                          src={product.srcUrl}
                          alt={product.title}
                          fill
                          className="object-contain p-1"
                        />
                      </div>
                      <div className="flex flex-col flex-1 text-left">
                        <span className="text-xs font-bold uppercase tracking-wider text-black truncate">
                          {product.title}
                        </span>
                        <span className="text-xs text-black/50">
                          {formatPrice(product.price)}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="py-4 text-center border border-dashed border-black/10">
                  <span className="text-xs text-black/50 block font-medium">
                    No matching products found.
                  </span>
                  <span className="text-[10px] text-black/40 block mt-1">
                    Try searching for &quot;Minimalist&quot;, &quot;Denim&quot;, or &quot;Linen&quot;.
                  </span>
                </div>
              )}
            </div>
          ) : null}

          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] uppercase tracking-widest text-black/40 font-bold">
                  Recent Searches
                </span>
                <button
                  type="button"
                  onClick={clearRecent}
                  className="text-[10px] uppercase tracking-wider font-semibold text-black/50 hover:text-black transition-colors underline"
                >
                  Clear All
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((term, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleSuggestionClick(term)}
                    className="bg-[#F5F5F5] hover:bg-black hover:text-white transition-colors text-[10px] uppercase tracking-widest px-3.5 py-2 rounded-none text-black/80 font-bold"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Trending Searches */}
          <div>
            <span className="text-[10px] uppercase tracking-widest text-black/40 font-bold block mb-2">
              Trending Searches
            </span>
            <div className="flex flex-wrap gap-2">
              {trendingSearches.map((term, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleSuggestionClick(term)}
                  className="bg-[#F5F5F5] hover:bg-black hover:text-white transition-colors text-[10px] uppercase tracking-widest px-3.5 py-2 rounded-none text-black/80 font-bold"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
