"use client";

import React, { useState } from "react";
import ProductCard from "@/components/ui/ProductCard";
import { useStore } from "@/context/StoreContext";
import { Search, Sparkles, X } from "lucide-react";

export default function SearchPage() {
  const { productsList } = useStore();
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = productsList.filter((p) => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.variants.some((v) => v.name.toLowerCase().includes(q) || v.finish?.toLowerCase().includes(q))
    );
  });

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#1C0307] to-[#140205] text-[#FAF7F2] py-14 px-4 border-b border-[#D4AF37]/30 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C97A85] font-semibold">
            Boutique Search
          </span>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-normal text-[#FAF7F2] mt-1">
            Discover Bespoke Formulations
          </h1>

          {/* Search Bar Input */}
          <div className="mt-6 relative max-w-lg mx-auto">
            <input
              type="text"
              autoFocus
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by shade, category, pigment (e.g. Bourgogne, Gloss, Palette)..."
              className="w-full pl-12 pr-10 py-3.5 rounded-full bg-black/40 border border-[#D4AF37]/40 text-xs text-[#FAF7F2] placeholder-gray-400 focus:outline-none focus:border-[#D4AF37] shadow-xl"
            />
            <Search className="w-4 h-4 text-[#D4AF37] absolute left-4.5 top-4" />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="absolute right-4 top-3.5 text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex justify-between items-center mb-6 pb-3 border-b border-gray-200">
          <span className="text-xs font-mono text-gray-500">
            {searchTerm.trim() ? `Search results for "${searchTerm}"` : "Catalogue Index"} ({filtered.length} found)
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-200">
            <Sparkles className="w-8 h-8 text-[#D4AF37] mx-auto mb-2 opacity-50" />
            <h3 className="font-serif-luxury text-xl text-gray-800">No matching creations found</h3>
            <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
              Please check your spelling or explore our curated collections by category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
