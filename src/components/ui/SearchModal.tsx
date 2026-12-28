"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { Search, X, ArrowRight, Sparkles } from "lucide-react";

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, productsList } = useStore();
  const [query, setQuery] = useState("");

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSearchOpen(false);
    };
    if (isSearchOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const filteredProducts = query.trim()
    ? productsList.filter((p) => {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.variants.some((v) => v.name.toLowerCase().includes(q))
        );
      })
    : [];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/70 backdrop-blur-md" onClick={() => setIsSearchOpen(false)} />

      <div className="min-h-full flex items-start justify-center p-4 pt-16 sm:pt-24">
        <div className="relative bg-[#FAF7F2] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#D4AF37]/40 animate-in fade-in slide-in-from-top-4 duration-200">
          
          {/* Search Header Input */}
          <div className="p-4 sm:p-6 border-b border-gray-200 flex items-center gap-3 bg-white/70">
            <Search className="w-5 h-5 text-[#D4AF37]" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by product, shade, formulation (e.g. Burgundy, Satin, Palette)..."
              className="flex-1 bg-transparent text-sm sm:text-base text-[#181414] placeholder-gray-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="p-1 text-gray-400 hover:text-black text-xs"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              className="p-1 rounded-full text-gray-400 hover:text-[#4A0E17]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Suggestions or Results */}
          <div className="p-4 sm:p-6 max-h-[60vh] overflow-y-auto">
            {query.trim() === "" ? (
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold mb-3">
                  Trending Formulations
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Rouge Bourgogne", "Champagne Drops", "Palais Royal", "Waterproof Liner", "Silk Blush", "Kohl"].map(
                    (tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setQuery(tag)}
                        className="px-3 py-1.5 rounded-full bg-white hover:bg-[#4A0E17] text-gray-700 hover:text-[#FAF7F2] text-xs border border-gray-200 transition-colors"
                      >
                        {tag}
                      </button>
                    )
                  )}
                </div>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-8">
                <Sparkles className="w-8 h-8 text-[#D4AF37] mx-auto mb-2 opacity-50" />
                <p className="font-serif-luxury text-base text-gray-700">No matching creations found</p>
                <p className="text-xs text-gray-400 mt-1">
                  Try searching for lipstick, gloss, liner, eyeshadow, or blush.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-gray-500 mb-2 font-mono">
                  {filteredProducts.length} creations discovered
                </p>
                {filteredProducts.map((p) => (
                  <Link
                    key={p.id}
                    href={`/product/${p.slug}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="p-3 rounded-xl bg-white hover:bg-[#4A0E17]/5 border border-gray-100 flex items-center justify-between gap-4 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-14 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.featuredImage} alt={p.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#C97A85] font-semibold">
                          {p.categoryName}
                        </span>
                        <h4 className="font-serif-luxury text-sm font-medium text-[#181414] group-hover:text-[#4A0E17] transition-colors">
                          {p.name}
                        </h4>
                        <p className="text-xs text-gray-500 font-mono">${p.basePrice.toFixed(2)}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#4A0E17] group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
