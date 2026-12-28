"use client";

// =====================================================================
// HOME PAGE — every section moves with the scroll:
// headings travel from the center to the side, cards slide in from
// left / right, images zoom gently, reviews glide sideways.
// =====================================================================

import React, { useState } from "react";
import Link from "next/link";
import HeroFramePlayer from "@/components/animation/HeroFramePlayer";
import ScrollMotion, { CenterToSide, WordReveal, ScrollSlide } from "@/components/animation/ScrollMotion";
import ProductCard from "@/components/ui/ProductCard";
import CategoryMotif from "@/components/animation/CategoryMotif";
import { PRODUCTS, CATEGORIES, DEMO_REVIEWS } from "@/data/mockData";
import { Sparkles, ArrowRight, Award, Leaf, PackageCheck, SlidersHorizontal, Star, CheckCircle2 } from "lucide-react";

const PILLARS = [
  { icon: Sparkles, title: "Pure Mineral Pigment", text: "Double-milled botanical dyes and light-reflecting crystals" },
  { icon: Leaf, title: "Cruelty-Free & Clean", text: "Ethically harvested botanicals without parabens or harsh talc" },
  { icon: Award, title: "Gilded Sculpture Cases", text: "Weighted champagne metal cases with magnetic closure" },
  { icon: PackageCheck, title: "Haute Presentation", text: "Unboxing wrapped in silk paper and burgundy velvet" },
];

const UNDERTONES = {
  burgundy: { label: "Burgundy Noir", color: "#540C1A", pick: "No. 01 Bourgogne Impérial", image: "/images/products/lipstick-rouge.jpg" },
  rose: { label: "Rose Petal", color: "#D87687", pick: "Pétale Velouté Rose Damascena", image: "/images/products/blush-petale.jpg" },
  champagne: { label: "Champagne Golden", color: "#E8C87A", pick: "Éclat Céleste Champagne Drops", image: "/images/products/highlighter-eclat.jpg" },
};
type Undertone = keyof typeof UNDERTONES;

// Small reusable label above headings
function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="block text-xs uppercase tracking-[0.3em] text-[#C97A85] font-semibold">{children}</span>;
}

export default function HomePage() {
  const [undertone, setUndertone] = useState<Undertone>("burgundy");
  const featuredProducts = PRODUCTS.slice(0, 4);
  const current = UNDERTONES[undertone];

  return (
    <div className="flex flex-col w-full bg-[#140205] text-[#FAF5EE]">
      {/* 1. SCROLL-CONTROLLED HEADER ANIMATION */}
      <HeroFramePlayer />

      {/* 2. VALUE PILLARS — rise up one after another */}
      <section className="py-16 border-y border-[#D4AF37]/25 bg-gradient-to-b from-[#140205] via-[#1A0307] to-[#140205]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {PILLARS.map((pillar, i) => (
            <ScrollMotion
              key={pillar.title}
              from={{ y: 90, opacity: 0, scale: 0.92 }}
              to={{ y: 0, opacity: 1, scale: 1 }}
              start={0.02 + i * 0.05}
              end={0.3 + i * 0.05}
            >
              <div className="h-full flex flex-col items-center p-5 rounded-2xl bg-[#220409]/60 border border-[#D4AF37]/20">
                <div className="w-12 h-12 rounded-full bg-[#3B0813] border border-[#D4AF37]/30 flex items-center justify-center mb-3 text-[#D4AF37]">
                  <pillar.icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif-luxury text-sm font-semibold uppercase tracking-wider">{pillar.title}</h3>
                <p className="text-xs text-[#FAF5EE]/70 font-light mt-1 max-w-[200px]">{pillar.text}</p>
              </div>
            </ScrollMotion>
          ))}
        </div>
      </section>

      {/* 3. CATEGORIES — heading moves center -> left, cards come from both sides */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full overflow-hidden">
        <CenterToSide side="left" className="mb-14">
          <Eyebrow>The Curated Disciplines</Eyebrow>
          <h2 className="font-serif-luxury text-4xl sm:text-6xl font-normal mt-1">Explore by Cosmetic Ritual</h2>
        </CenterToSide>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {CATEGORIES.slice(0, 8).map((cat, i) => {
            const fromLeft = i % 4 < 2; // left half slides from the left, right half from the right
            return (
              <ScrollMotion
                key={cat.id}
                from={{ x: fromLeft ? -140 : 140, y: 40, opacity: 0, rotate: fromLeft ? -3 : 3 }}
                to={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
                start={0.05 + (i % 4) * 0.03}
                end={0.35 + (i % 4) * 0.03}
              >
                <Link
                  href={`/category/${cat.slug}`}
                  className="group h-full rounded-2xl bg-gradient-to-b from-[#220409] to-[#170205] p-6 border border-[#D4AF37]/25 hover:border-[#D4AF37]/80 shadow-xl transition-colors duration-300 flex flex-col justify-between items-center text-center"
                >
                  <div className="w-24 h-24 mb-4 transition-transform duration-500 group-hover:scale-110">
                    <CategoryMotif type={cat.motifType} color={cat.featuredShadeColor} />
                  </div>
                  <div>
                    <h3 className="font-serif-luxury text-lg font-medium group-hover:text-[#D4AF37] transition-colors">{cat.name}</h3>
                    <p className="text-xs text-[#FAF5EE]/65 font-light mt-1 line-clamp-1">{cat.headline}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#D4AF37]/15 w-full flex justify-between text-[11px] text-[#D4AF37]">
                    <span className="font-mono text-[#FAF5EE]/60">{cat.itemCount} Formulations</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </Link>
              </ScrollMotion>
            );
          })}
        </div>
      </section>

      {/* 4. BIG STATEMENT — words light up while scrolling */}
      <section className="py-28 md:py-40 px-6 bg-[#100104] border-y border-[#D4AF37]/20">
        <WordReveal
          text="Beauty is not worn. It is revealed — slowly, like velvet rose petals opening to golden light."
          className="max-w-5xl mx-auto font-serif-luxury text-3xl sm:text-5xl lg:text-6xl leading-tight text-center"
        />
      </section>

      {/* 5. SIGNATURE PRODUCTS — heading center -> right, cards rise with stagger */}
      <section className="py-24 bg-gradient-to-b from-[#170205] via-[#24040A] to-[#170205] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CenterToSide side="right" className="mb-14">
            <Eyebrow>The Collector&apos;s Sanctuary</Eyebrow>
            <h2 className="font-serif-luxury text-4xl sm:text-6xl font-normal mt-1">Signature Formulations</h2>
            <p className="text-sm text-[#FAF5EE]/75 mt-2 font-light max-w-md ml-auto">
              Small-batch velvets, 24k mica glosses and couture powders.
            </p>
          </CenterToSide>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, i) => (
              <ScrollMotion
                key={product.id}
                from={{ y: 160 + i * 40, opacity: 0 }}
                to={{ y: 0, opacity: 1 }}
                start={0.02}
                end={0.35 + i * 0.04}
              >
                <ProductCard product={product} theme="dark" />
              </ScrollMotion>
            ))}
          </div>

          <ScrollMotion from={{ y: 40, opacity: 0 }} to={{ y: 0, opacity: 1 }} start={0.1} end={0.5} className="text-center mt-14">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#140205] text-xs uppercase tracking-widest font-semibold shadow-xl hover:brightness-110 transition"
            >
              Explore All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollMotion>
        </div>
      </section>

      {/* 6. SHADE FINDER — text from the left, image from the right */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full overflow-hidden">
        <div className="relative rounded-3xl bg-gradient-to-br from-[#24040A] via-[#1A0307] to-[#120104] p-8 md:p-14 border border-[#D4AF37]/35 shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-[#6E1B27]/40 blur-3xl pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <ScrollMotion from={{ x: -160, opacity: 0 }} to={{ x: 0, opacity: 1 }} start={0.05} end={0.4}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B0813] border border-[#D4AF37]/40 text-xs text-[#D4AF37] mb-4">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span className="uppercase tracking-widest font-medium">Bespoke Shade Finder</span>
              </div>
              <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal leading-tight">Harmonize Your Complexion with Pure Light</h2>
              <p className="text-sm text-[#FAF5EE]/80 mt-3 font-light leading-relaxed">
                Warm, cool or neutral — our micro-dispersed pigments adapt to your skin&apos;s natural warmth.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {(Object.keys(UNDERTONES) as Undertone[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setUndertone(key)}
                    className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium transition-all ${
                      undertone === key ? "bg-[#D4AF37] text-[#1A0307] font-semibold shadow-md" : "bg-white/10 hover:bg-white/20"
                    }`}
                  >
                    {UNDERTONES[key].label}
                  </button>
                ))}
              </div>

              <div className="mt-8 p-4 rounded-xl bg-black/50 border border-[#D4AF37]/30 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full border-2 border-[#D4AF37] flex-shrink-0 transition-colors duration-500" style={{ backgroundColor: current.color }} />
                <div>
                  <h4 className="font-serif-luxury text-sm font-semibold">Recommended: {current.pick}</h4>
                  <p className="text-xs text-[#FAF5EE]/70 font-light">Golden mica prevents ashiness on every skin tone.</p>
                </div>
              </div>
            </ScrollMotion>

            <ScrollMotion from={{ x: 160, opacity: 0, scale: 1.1 }} to={{ x: 0, opacity: 1, scale: 1 }} start={0.05} end={0.45}>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-[#D4AF37]/30 shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={current.image} alt={current.pick} className="w-full h-full object-cover transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              </div>
            </ScrollMotion>
          </div>
        </div>
      </section>

      {/* 7. MAISON STORY — image zooms out, text comes from the right */}
      <section className="py-24 bg-gradient-to-b from-[#140205] via-[#1C0307] to-[#140205] border-t border-[#D4AF37]/25 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-square rounded-2xl overflow-hidden border border-[#D4AF37]/35 shadow-2xl">
            <ScrollMotion from={{ scale: 1.35 }} to={{ scale: 1 }} start={0} end={0.6} className="w-full h-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/products/kit-coffret.jpg" alt="Atelier craftsmanship" className="w-full h-full object-cover" />
            </ScrollMotion>
            <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs text-[#D4AF37] border border-[#D4AF37]/40">
              Atelier Privé No. 74
            </div>
          </div>

          <ScrollMotion from={{ x: 180, opacity: 0 }} to={{ x: 0, opacity: 1 }} start={0.08} end={0.45}>
            <div className="space-y-6">
              <div>
                <Eyebrow>Maison Heritage</Eyebrow>
                <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal mt-1 leading-snug">A Renaissance of Burgundy Velvet &amp; Gold</h2>
              </div>
              <p className="text-sm text-[#FAF5EE]/80 leading-relaxed font-light">
                Born where French perfumery meets modern pigment science. Each formula blends wild camellia seed oil, damask rose water and fine mineral mica.
              </p>
              <blockquote className="border-l-2 border-[#D4AF37] pl-4 italic text-lg text-[#D4AF37] font-serif-luxury">
                &ldquo;Cosmetics should never feel like a mask; they must be an intimate jewel that catches candlelight.&rdquo;
              </blockquote>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link href="/about" className="px-8 py-3.5 rounded-full bg-[#4A0E17] text-xs uppercase tracking-widest font-semibold hover:bg-[#6E1B27] border border-[#D4AF37]/40 transition">
                  Our Story
                </Link>
                <Link href="/contact" className="px-8 py-3.5 rounded-full border border-[#D4AF37]/40 text-[#D4AF37] text-xs uppercase tracking-widest font-medium hover:bg-white/10 transition">
                  Book a Consultation
                </Link>
              </div>
            </div>
          </ScrollMotion>
        </div>
      </section>

      {/* 8. REVIEWS — heading center -> left, cards glide sideways */}
      <section className="py-24 bg-[#170205] border-t border-[#D4AF37]/25 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CenterToSide side="left" className="mb-12">
            <Eyebrow>Client Chronicles</Eyebrow>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl font-normal mt-1">Words of the Connoisseurs</h2>
          </CenterToSide>
        </div>

        <ScrollSlide distance={500}>
          <div className="flex gap-6 w-max px-6">
            {[...DEMO_REVIEWS, ...DEMO_REVIEWS].map((rev, i) => (
              <div key={`${rev.id}-${i}`} className="w-[320px] sm:w-[380px] p-6 rounded-2xl bg-[#220409] border border-[#D4AF37]/25 shadow-lg flex flex-col justify-between">
                <div>
                  <div className="flex text-[#D4AF37] mb-3">
                    {Array.from({ length: rev.rating }).map((_, s) => (
                      <Star key={s} className="w-4 h-4 fill-[#D4AF37]" />
                    ))}
                  </div>
                  <h4 className="font-serif-luxury text-base font-semibold">&ldquo;{rev.title}&rdquo;</h4>
                  <p className="text-xs text-[#FAF5EE]/75 mt-2 font-light leading-relaxed">{rev.comment}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#D4AF37]/15 flex justify-between text-xs">
                  <span className="font-medium text-[#D4AF37]">{rev.author}</span>
                  <span className="flex items-center gap-1 text-green-400 text-[11px]">
                    <CheckCircle2 className="w-3 h-3" /> Verified
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollSlide>
      </section>
    </div>
  );
}
