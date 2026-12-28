"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { ProductVariant } from "@/types";
import { X, Star, Heart, Check, ShoppingBag, ArrowRight } from "lucide-react";

export default function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart, isInWishlist, toggleWishlist } = useStore();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  if (!quickViewProduct) return null;

  const activeVariant = selectedVariant || quickViewProduct.variants[0];
  const currentPrice = quickViewProduct.basePrice + (activeVariant.priceDelta || 0);
  const isFavorited = isInWishlist(quickViewProduct.id);

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(quickViewProduct, activeVariant, quantity);
    setTimeout(() => {
      setIsAdding(false);
      closeQuickView();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={closeQuickView} />

      <div className="min-h-full flex items-center justify-center p-4">
        <div className="relative bg-[#1C0307] text-[#FAF5EE] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#D4AF37]/40 flex flex-col md:flex-row animate-in zoom-in-95 duration-200">
          
          {/* Close button */}
          <button
            type="button"
            onClick={closeQuickView}
            className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 text-[#FAF5EE]/70 hover:text-[#D4AF37] z-10 transition-colors border border-[#D4AF37]/30"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Product Image */}
          <div className="md:w-1/2 aspect-[4/5] bg-[#140205] relative overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeVariant.swatchImageUrl || quickViewProduct.featuredImage}
              alt={quickViewProduct.name}
              className="w-full h-full object-cover"
            />
            {quickViewProduct.isDemoPlaceholder && (
              <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded text-[10px] font-mono tracking-wider bg-black/80 text-[#D4AF37] border border-[#D4AF37]/40 uppercase">
                Demo
              </span>
            )}
          </div>

          {/* Right: Details */}
          <div className="md:w-1/2 p-6 flex flex-col justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#C97A85] font-semibold">
                {quickViewProduct.categoryName}
              </p>
              <h2 className="font-serif-luxury text-xl font-normal text-[#FAF5EE] mt-1">
                {quickViewProduct.name}
              </h2>
              <p className="text-xs text-[#FAF5EE]/60 font-light mt-0.5">{quickViewProduct.subtitle}</p>

              {/* Price & Rating */}
              <div className="flex items-center justify-between mt-3">
                <span className="font-serif-luxury text-xl font-semibold text-[#D4AF37]">
                  ${currentPrice.toFixed(2)}
                </span>
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                  <span className="text-xs font-semibold">{quickViewProduct.rating}</span>
                  <span className="text-xs text-[#FAF5EE]/50">({quickViewProduct.reviewCount})</span>
                </div>
              </div>

              <p className="text-xs text-[#FAF5EE]/75 mt-3 font-light leading-relaxed">
                {quickViewProduct.shortDescription}
              </p>

              {/* Shade Selector */}
              {quickViewProduct.variants.length > 0 && (
                <div className="mt-4">
                  <label className="text-[11px] uppercase tracking-wider text-[#FAF5EE]/80 block mb-1.5 font-medium">
                    Shade: <span className="text-[#D4AF37] font-semibold">{activeVariant.name}</span>
                  </label>
                  <div className="flex items-center gap-2 flex-wrap">
                    {quickViewProduct.variants.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariant(v)}
                        className={`w-6 h-6 rounded-full border transition-all ${
                          activeVariant.id === v.id
                            ? "ring-2 ring-[#D4AF37] ring-offset-2 ring-offset-[#1C0307] scale-110 border-white"
                            : "border-black/50 hover:scale-105"
                        }`}
                        style={{ backgroundColor: v.shadeHex || "#D4AF37" }}
                        title={v.name}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="mt-6 pt-4 border-t border-[#D4AF37]/20 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                {/* Quantity */}
                <div className="flex items-center border border-[#D4AF37]/35 rounded-full px-3 py-1 bg-[#140205]">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-[#FAF5EE]/70 hover:text-white font-semibold px-1"
                  >
                    -
                  </button>
                  <span className="px-3 text-xs font-mono text-[#D4AF37]">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-[#FAF5EE]/70 hover:text-white font-semibold px-1"
                  >
                    +
                  </button>
                </div>

                {/* Add to Bag */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!activeVariant.inStock || isAdding}
                  className="flex-1 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#140205] text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  {isAdding ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Bag</span>
                    </>
                  )}
                </button>

                {/* Wishlist */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct)}
                  className={`p-3 rounded-full border border-[#D4AF37]/35 transition-colors ${
                    isFavorited ? "bg-[#4A0E17] text-[#D4AF37]" : "bg-black/50 text-[#FAF5EE]/80 hover:text-[#D4AF37]"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? "fill-current" : ""}`} />
                </button>
              </div>

              {/* View Full Page Link */}
              <Link
                href={`/product/${quickViewProduct.slug}`}
                onClick={closeQuickView}
                className="text-center text-xs text-[#D4AF37] hover:underline flex items-center justify-center gap-1 font-medium"
              >
                <span>Inspect Full Formulation &amp; Ritual Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
