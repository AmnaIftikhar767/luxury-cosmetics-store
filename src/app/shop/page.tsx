"use client";

import React, { useState, useMemo } from "react";
import ProductCard from "@/components/ui/ProductCard";
import { useStore } from "@/context/StoreContext";
import { CATEGORIES } from "@/data/mockData";
import { SlidersHorizontal, ArrowUpDown, Filter, Sparkles, X } from "lucide-react";

export default function ShopPage() {
  const { productsList } = useStore();

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedFinish, setSelectedFinish] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [maxPrice, setMaxPrice] = useState<number>(250);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState<boolean>(false);

  // Available finishes
  const finishes = ["Matte", "Satin", "Glossy", "Velvet", "Metallic", "Dewy"];

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return productsList
      .filter((product) => {
        if (selectedCategory !== "all" && product.categorySlug !== selectedCategory) {
          return false;
        }
        if (selectedFinish !== "all") {
          const hasFinish = product.variants.some((v) => v.finish?.toLowerCase() === selectedFinish.toLowerCase());
          if (!hasFinish) return false;
        }
        if (product.basePrice > maxPrice) {
          return false;
        }
        if (inStockOnly) {
          const hasStock = product.variants.some((v) => v.inStock);
          if (!hasStock) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.basePrice - b.basePrice;
        if (sortBy === "price-desc") return b.basePrice - a.basePrice;
        if (sortBy === "rating") return b.rating - a.rating;
        return 0; // featured default
      });
  }, [productsList, selectedCategory, selectedFinish, sortBy, maxPrice, inStockOnly]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedFinish("all");
    setMaxPrice(250);
    setInStockOnly(false);
    setSortBy("featured");
  };

  return (
    <div className="min-h-screen bg-[#140205] text-[#FAF5EE] pb-24">
      {/* Editorial Header */}
      <section className="bg-gradient-to-b from-[#1C0307] to-[#140205] text-[#FAF5EE] py-16 px-4 border-b border-[#D4AF37]/30 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3B0813] border border-[#D4AF37]/40 text-xs text-[#D4AF37] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="uppercase tracking-widest font-medium">Boutique Catalogue</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#FAF5EE]">
            The Complete Cosmetic Trousseau
          </h1>
          <p className="text-sm text-[#FAF5EE]/75 mt-3 max-w-xl mx-auto font-light leading-relaxed">
            From iconic burgundy velvets and cushion lacquers to micro-milled cheek flushes and celestial drops.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Category Pills Scroller */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium flex-shrink-0 transition-all ${
              selectedCategory === "all"
                ? "bg-[#D4AF37] text-[#140205] shadow-lg font-bold"
                : "bg-[#220409] text-[#FAF5EE]/80 hover:bg-[#3B0813] border border-[#D4AF37]/25"
            }`}
          >
            All Collections ({productsList.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium flex-shrink-0 transition-all ${
                selectedCategory === cat.slug
                  ? "bg-[#D4AF37] text-[#140205] shadow-lg font-bold"
                  : "bg-[#220409] text-[#FAF5EE]/80 hover:bg-[#3B0813] border border-[#D4AF37]/25"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Filter & Sort Bar */}
        <div className="mt-4 p-4 rounded-xl bg-[#220409] border border-[#D4AF37]/30 shadow-md flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsFilterDrawerOpen(!isFilterDrawerOpen)}
              className="px-4 py-2 rounded-full border border-[#D4AF37]/40 text-[#FAF5EE] hover:border-[#D4AF37] flex items-center gap-2 transition-colors bg-[#170205]"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Refine Attributes</span>
            </button>

            <span className="text-xs text-[#FAF5EE]/70 font-mono">
              Showing {filteredProducts.length} creations
            </span>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 text-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[#FAF5EE]/60 uppercase tracking-wider font-medium">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#170205] border border-[#D4AF37]/30 rounded-lg px-2.5 py-1.5 font-medium text-[#FAF5EE] focus:outline-none cursor-pointer"
            >
              <option value="featured">Maison Curated (Featured)</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Collapsible Filter Panel */}
        {isFilterDrawerOpen && (
          <div className="mt-3 p-6 rounded-xl bg-[#1E0409] border border-[#D4AF37]/40 shadow-xl animate-in slide-in-from-top-2 duration-200">
            <div className="flex justify-between items-center pb-3 border-b border-[#D4AF37]/20 mb-4">
              <h3 className="font-serif-luxury text-base font-semibold text-[#FAF5EE]">
                Refine Formulations
              </h3>
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs text-[#C97A85] hover:underline"
              >
                Reset All Filters
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
              {/* Finish */}
              <div>
                <label className="font-semibold text-[#FAF5EE]/80 uppercase tracking-wider block mb-2">
                  Texture &amp; Finish
                </label>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedFinish("all")}
                    className={`px-3 py-1.5 rounded-lg border ${
                      selectedFinish === "all" ? "bg-[#D4AF37] text-[#140205] font-bold border-[#D4AF37]" : "border-[#D4AF37]/30 bg-black/40"
                    }`}
                  >
                    Any Finish
                  </button>
                  {finishes.map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setSelectedFinish(f)}
                      className={`px-3 py-1.5 rounded-lg border ${
                        selectedFinish.toLowerCase() === f.toLowerCase()
                          ? "bg-[#D4AF37] text-[#140205] font-bold border-[#D4AF37]"
                          : "border-[#D4AF37]/30 bg-black/40 hover:bg-[#3B0813]"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Slider */}
              <div>
                <div className="flex justify-between font-semibold text-[#FAF5EE]/80 uppercase tracking-wider mb-2">
                  <span>Max Price</span>
                  <span className="font-mono text-[#D4AF37]">${maxPrice}</span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={250}
                  step={5}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value, 10))}
                  className="w-full accent-[#D4AF37] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#FAF5EE]/50 mt-1 font-mono">
                  <span>$30</span>
                  <span>$250</span>
                </div>
              </div>

              {/* Stock Toggle */}
              <div className="flex flex-col justify-center">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="w-4 h-4 accent-[#D4AF37] rounded"
                  />
                  <span className="font-semibold text-[#FAF5EE]/90 uppercase tracking-wider">
                    In Stock Creations Only
                  </span>
                </label>
                <p className="text-[11px] text-[#FAF5EE]/60 font-light mt-1 pl-6">
                  Hide items currently undergoing limited atelier replenishment.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid */}
        <div className="mt-8">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-24 bg-[#1E0409] rounded-2xl border border-[#D4AF37]/30">
              <Sparkles className="w-10 h-10 text-[#D4AF37] mx-auto mb-3" />
              <h3 className="font-serif-luxury text-xl text-[#FAF5EE]">No creations match your criteria</h3>
              <p className="text-xs text-[#FAF5EE]/60 mt-1 max-w-sm mx-auto font-light">
                Try widening your price range or clearing texture filters to see more of the catalogue.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 px-6 py-2.5 rounded-full bg-[#4A0E17] text-[#FAF7F2] text-xs uppercase tracking-wider font-semibold border border-[#D4AF37]/40"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} theme="dark" />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
