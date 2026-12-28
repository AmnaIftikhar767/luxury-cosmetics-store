"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Product, ProductVariant } from "@/types";
import { useStore } from "@/context/StoreContext";
import { Heart, Star, ShoppingBag, Eye, Check } from "lucide-react";

interface ProductCardProps {
  product: Product;
  className?: string;
  theme?: "dark" | "light";
}

export default function ProductCard({ product, className = "", theme = "dark" }: ProductCardProps) {
  const { toggleWishlist, isInWishlist, addToCart, openQuickView } = useStore();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0]);
  const [isAdding, setIsAdding] = useState(false);
  const [heartPulsing, setHeartPulsing] = useState(false);

  const isFavorited = isInWishlist(product.id);
  const currentPrice = product.basePrice + (selectedVariant.priceDelta || 0);

  const handleHeartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setHeartPulsing(true);
    toggleWishlist(product);
    setTimeout(() => setHeartPulsing(false), 600);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    addToCart(product, selectedVariant, 1);
    setTimeout(() => setIsAdding(false), 800);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView(product);
  };

  return (
    <div
      className={`group relative rounded-2xl overflow-hidden border border-[#D4AF37]/25 hover:border-[#D4AF37]/70 shadow-xl transition-all duration-300 flex flex-col justify-between ${
        theme === "dark" ? "bg-[#1E0409] text-[#FAF5EE]" : "bg-[#25060C] text-[#FAF5EE]"
      } ${className}`}
    >
      {/* Top Media & Badges Area */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#160205]">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.featuredImage}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 items-start z-10 pointer-events-none">
          {product.isDemoPlaceholder && (
            <span className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wider bg-black/80 text-[#D4AF37] border border-[#D4AF37]/40 uppercase backdrop-blur-sm">
              Demo
            </span>
          )}
          {product.isBestSeller && (
            <span className="px-2.5 py-0.5 rounded text-[10px] uppercase tracking-wider font-semibold bg-[#6E1B27] text-[#FAF5EE] border border-[#D4AF37]/30">
              Best Seller
            </span>
          )}
          {product.isNewArrival && (
            <span className="px-2.5 py-0.5 rounded text-[10px] uppercase tracking-wider font-semibold bg-[#C97A85] text-white">
              New
            </span>
          )}
        </div>

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={handleHeartClick}
          aria-label={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all z-10 border border-[#D4AF37]/30 ${
            isFavorited
              ? "bg-[#4A0E17] text-[#D4AF37]"
              : "bg-black/60 hover:bg-black text-[#FAF5EE]/80 hover:text-[#D4AF37]"
          } ${heartPulsing ? "scale-125 transition-transform" : "scale-100"}`}
        >
          <Heart className={`w-4 h-4 ${isFavorited ? "fill-current" : ""}`} />
        </button>

        {/* Quick View Hover Button */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2 z-10">
          <button
            type="button"
            onClick={handleQuickView}
            className="flex-1 py-2 px-3 rounded-lg bg-black/85 hover:bg-black text-[#FAF5EE] text-xs font-medium tracking-wider uppercase backdrop-blur-md flex items-center justify-center gap-1.5 transition-colors border border-[#D4AF37]/40"
          >
            <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Details Section */}
      <div className="p-5 flex flex-col flex-1 justify-between bg-gradient-to-b from-[#1E0409] to-[#150205]">
        <div>
          {/* Category breadcrumb */}
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#C97A85] font-semibold">
            {product.categoryName}
          </p>

          {/* Title */}
          <Link href={`/product/${product.slug}`} className="block mt-1">
            <h3 className="font-serif-luxury text-base font-normal text-[#FAF5EE] group-hover:text-[#D4AF37] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          {/* Subtitle / Configurable Label */}
          <p className="text-xs text-[#FAF5EE]/60 line-clamp-1 mt-0.5 font-light">
            {product.subtitle}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex text-[#D4AF37]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(product.rating) ? "fill-[#D4AF37]" : "stroke-[#D4AF37] fill-transparent"
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] text-[#FAF5EE]/60 font-mono">({product.reviewCount})</span>
          </div>

          {/* Shade / Variant Swatch Selector */}
          {product.variants.length > 1 && (
            <div className="mt-3 pt-2 border-t border-[#D4AF37]/15">
              <div className="flex items-center justify-between text-[11px] text-[#FAF5EE]/80 mb-1.5">
                <span className="truncate max-w-[170px] text-[10px] uppercase tracking-wider">{selectedVariant.name}</span>
                <span className="text-[10px] text-[#D4AF37] font-mono">
                  {product.variants.length} shades
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedVariant(v);
                    }}
                    title={`${v.name} (${v.finish || "Matte"})`}
                    aria-label={`Select shade ${v.name}`}
                    className={`w-4 h-4 rounded-full transition-all border ${
                      selectedVariant.id === v.id
                        ? "ring-2 ring-[#D4AF37] ring-offset-1 ring-offset-[#1E0409] scale-110 border-white"
                        : "border-black/40 hover:scale-110"
                    }`}
                    style={{ backgroundColor: v.shadeHex || "#D4AF37" }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Pricing & Add to Cart Action */}
        <div className="mt-4 pt-3 border-t border-[#D4AF37]/20 flex items-center justify-between">
          <div>
            <span className="font-serif-luxury text-base font-semibold text-[#D4AF37]">
              ${currentPrice.toFixed(2)}
            </span>
            {product.compareAtPrice && (
              <span className="text-xs text-[#FAF5EE]/40 line-through ml-1.5 font-mono">
                ${product.compareAtPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!selectedVariant.inStock || isAdding}
            className={`px-3.5 py-1.5 rounded-full text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5 transition-all shadow-md ${
              isAdding
                ? "bg-green-800 text-white"
                : selectedVariant.inStock
                ? "bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#140205] hover:brightness-110"
                : "bg-gray-800 text-gray-500 cursor-not-allowed"
            }`}
          >
            {isAdding ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : selectedVariant.inStock ? (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Bag</span>
              </>
            ) : (
              <span>Sold Out</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
