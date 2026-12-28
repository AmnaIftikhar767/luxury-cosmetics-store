"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ui/ProductCard";
import { Heart, ArrowRight } from "lucide-react";

export default function WishlistPage() {
  const { wishlist } = useStore();

  return (
    <div className="min-h-screen bg-[#140205] text-[#FAF5EE] pb-24 selection:bg-[#D4AF37] selection:text-[#140205]">
      {/* Editorial Header */}
      <section className="bg-gradient-to-b from-[#1C0307] to-[#140205] text-[#FAF5EE] py-14 px-4 border-b border-[#D4AF37]/20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E0409] border border-[#D4AF37]/30 text-xs text-[#D4AF37] mb-3">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span className="uppercase tracking-widest font-medium">Bespoke Vanity Desires</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#FAF5EE]">
            Your Saved Formulations
          </h1>
          <p className="text-sm text-[#FAF5EE]/75 mt-2 max-w-lg mx-auto font-light">
            An intimate sanctuary preserving your selected shades, collector compacts, and upcoming acquisitions.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {wishlist.length === 0 ? (
          <div className="text-center py-24 bg-[#1E0409] rounded-2xl border border-[#D4AF37]/25 shadow-xl max-w-2xl mx-auto p-8">
            <div className="w-16 h-16 rounded-full bg-[#2D0710] text-[#D4AF37] border border-[#D4AF37]/30 flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8" />
            </div>
            <h2 className="font-serif-luxury text-2xl text-[#FAF5EE]">Your Vanity Desires List is Empty</h2>
            <p className="text-sm text-[#FAF5EE]/70 mt-2 font-light max-w-sm mx-auto leading-relaxed">
              Explore our catalogue and click the heart icon on any creation to save shades and collector editions for later consideration.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link
                href="/shop"
                className="px-7 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] text-[#140205] text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-md hover:brightness-110 transition-all"
              >
                <span>Discover Formulations</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-center mb-8 pb-3 border-b border-[#D4AF37]/20">
              <h2 className="font-serif-luxury text-xl text-[#FAF5EE]">
                Saved Creations ({wishlist.length})
              </h2>
              <span className="text-xs text-[#D4AF37] font-mono">
                Items preserved in your atelier session
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlist.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
