"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { CATEGORIES } from "@/data/mockData";
import ProductCard from "@/components/ui/ProductCard";
import CategoryMotif from "@/components/animation/CategoryMotif";
import { ArrowLeft, Sparkles } from "lucide-react";

function CategoryContent() {
  const params = useParams();
  const slug = params?.slug as string;
  const { productsList } = useStore();

  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = productsList.filter((p) => p.categorySlug === category.slug);

  return (
    <div className="min-h-screen bg-[#140205] text-[#FAF5EE] pb-24">
      {/* Category Hero Header with Unique Animated Vector Motif */}
      <section className="relative bg-gradient-to-b from-[#1C0307] to-[#120104] text-[#FAF7F2] py-16 sm:py-24 px-4 border-b border-[#D4AF37]/30 overflow-hidden">
        {/* Soft Background Accent */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none blur-3xl"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${category.featuredShadeColor}, transparent 70%)`,
          }}
        />

        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center md:text-left">
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] hover:underline uppercase tracking-wider mb-4"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Catalogue</span>
            </Link>

            <span className="block text-xs uppercase tracking-[0.25em] text-[#C97A85] font-semibold">
              Category Collection
            </span>

            <h1 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#FAF7F2] mt-1">
              {category.name}
            </h1>

            <p className="text-base font-serif-luxury italic text-[#D4AF37] mt-1">
              {category.headline}
            </p>

            <p className="text-sm text-[#FAF7F2]/80 mt-3 font-light leading-relaxed">
              {category.description}
            </p>
          </div>

          {/* Animated Category Motif Treatment */}
          <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-2xl bg-[#220409]/80 border border-[#D4AF37]/40 backdrop-blur-md p-4 flex items-center justify-center shadow-2xl flex-shrink-0 animate-float">
            <CategoryMotif type={category.motifType} color={category.featuredShadeColor} />
          </div>
        </div>
      </section>

      {/* Product List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#D4AF37]/20">
          <div>
            <h2 className="font-serif-luxury text-2xl text-[#FAF5EE]">
              {category.name} Formulations
            </h2>
            <p className="text-xs text-[#FAF5EE]/60 font-light mt-0.5">
              Curated items crafted for high impact and comfort.
            </p>
          </div>
          <span className="text-xs font-mono text-[#D4AF37]">
            {categoryProducts.length} items
          </span>
        </div>

        {categoryProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#1E0409] rounded-2xl border border-[#D4AF37]/30">
            <Sparkles className="w-8 h-8 text-[#D4AF37] mx-auto mb-2" />
            <p className="font-serif-luxury text-lg text-[#FAF5EE]">Currently awaiting limited atelier release</p>
            <p className="text-xs text-[#FAF5EE]/60 mt-1">Check back shortly or explore our full catalogue.</p>
            <Link
              href="/shop"
              className="mt-4 inline-block px-6 py-2 rounded-full bg-[#4A0E17] text-[#FAF7F2] text-xs uppercase tracking-wider font-semibold border border-[#D4AF37]/40"
            >
              Browse All Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categoryProducts.map((p) => (
              <ProductCard key={p.id} product={p} theme="dark" />
            ))}
          </div>
        )}

        {/* Other Categories Carousel */}
        <div className="mt-20 pt-12 border-t border-[#D4AF37]/20">
          <h3 className="font-serif-luxury text-xl text-[#FAF5EE] mb-6 text-center">
            Explore Other Rituals
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {CATEGORIES.filter((c) => c.slug !== category.slug).slice(0, 4).map((other) => (
              <Link
                key={other.id}
                href={`/category/${other.slug}`}
                className="p-4 rounded-xl bg-[#1C0307] border border-[#D4AF37]/25 hover:border-[#D4AF37] text-center transition-all group"
              >
                <div className="w-16 h-16 mx-auto mb-2">
                  <CategoryMotif type={other.motifType} color={other.featuredShadeColor} />
                </div>
                <h4 className="font-serif-luxury text-sm font-medium text-[#FAF5EE] group-hover:text-[#D4AF37]">
                  {other.name}
                </h4>
                <span className="text-[10px] text-[#FAF5EE]/50 uppercase tracking-wider font-mono">
                  {other.itemCount} Formulations
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CategoryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#140205] flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-[#D4AF37] border-t-transparent animate-spin" /></div>}>
      <CategoryContent />
    </Suspense>
  );
}
