"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Award, Leaf, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#140205] text-[#FAF5EE] pb-24 selection:bg-[#D4AF37] selection:text-[#140205]">
      {/* Hero Header */}
      <section className="relative bg-gradient-to-b from-[#1C0307] to-[#140205] text-[#FAF5EE] py-20 px-4 border-b border-[#D4AF37]/20 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/15 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
            Maison &amp; Atelier
          </span>
          <h1 className="font-serif-luxury text-4xl sm:text-6xl font-normal text-[#FAF5EE] mt-2">
            The Philosophy of Burgundy &amp; Gold
          </h1>
          <p className="text-base text-[#FAF5EE]/80 mt-4 max-w-2xl mx-auto font-light leading-relaxed">
            An independent beauty house born from reverence for classical fine art, double-milled botanical pigments, and heirloom gilded vanity objects.
          </p>
        </div>
      </section>

      {/* Narrative Section 1 */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl bg-[#1E0409]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/categories/cat-lipstick.jpg"
              alt="Atelier formulation and botanical extraction"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
              The Genesis
            </span>
            <h2 className="font-serif-luxury text-3xl text-[#FAF5EE] leading-snug">
              Beyond Superficial Coatings: True Pigment Mastery
            </h2>
            <p className="text-sm text-[#FAF5EE]/75 font-light leading-relaxed">
              Founded on the belief that makeup should be an intimate sensory pleasure rather than a masking layer. We began our journey experimenting with ancient madder root, crushed rose petals, and pure cold-pressed camellia seed oils.
            </p>
            <p className="text-sm text-[#FAF5EE]/75 font-light leading-relaxed">
              Every lipstick bullet is molded into custom beveled architecture, calibrated to contour the lips in a single fluid gesture without drag or bleeding.
            </p>
          </div>
        </div>

        {/* Narrative Section 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
          <div className="space-y-4 md:order-1">
            <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
              Savoir-Faire
            </span>
            <h2 className="font-serif-luxury text-3xl text-[#FAF5EE] leading-snug">
              Gilded Sustainability &amp; Ethical Alchemy
            </h2>
            <p className="text-sm text-[#FAF5EE]/75 font-light leading-relaxed">
              Luxury must never come at the expense of our living world. Over 90% of our catalogue is certified vegan, and 100% is certified Leaping Bunny cruelty-free.
            </p>
            <p className="text-sm text-[#FAF5EE]/75 font-light leading-relaxed">
              Our cases are engineered from recyclable heavy brass alloys rather than disposable plastics, designed to be treasured on your vanity table for generations.
            </p>
          </div>

          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl bg-[#1E0409] md:order-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/products/kit-coffret.jpg"
              alt="Lustrous glass formulas and clean luxury"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#D4AF37]/20">
          <div className="p-6 rounded-2xl bg-[#1E0409] border border-[#D4AF37]/25 shadow-xl text-center">
            <div className="w-12 h-12 rounded-full bg-[#2D0710] text-[#D4AF37] border border-[#D4AF37]/30 flex items-center justify-center mx-auto mb-3">
              <Sparkles className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h3 className="font-serif-luxury text-lg font-semibold text-[#FAF5EE]">Light Refraction</h3>
            <p className="text-xs text-[#FAF5EE]/70 font-light mt-1">
              Suspended golden mica particles prevent chalkiness across all global skin tones.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#1E0409] border border-[#D4AF37]/25 shadow-xl text-center">
            <div className="w-12 h-12 rounded-full bg-[#2D0710] text-[#D4AF37] border border-[#D4AF37]/30 flex items-center justify-center mx-auto mb-3">
              <Leaf className="w-6 h-6 text-[#C97A85]" />
            </div>
            <h3 className="font-serif-luxury text-lg font-semibold text-[#FAF5EE]">Botanical Actives</h3>
            <p className="text-xs text-[#FAF5EE]/70 font-light mt-1">
              Hyaluronic spheres, wild squalane, and organic rose water comfort the skin all day.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#1E0409] border border-[#D4AF37]/25 shadow-xl text-center">
            <div className="w-12 h-12 rounded-full bg-[#2D0710] text-[#D4AF37] border border-[#D4AF37]/30 flex items-center justify-center mx-auto mb-3">
              <Award className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h3 className="font-serif-luxury text-lg font-semibold text-[#FAF5EE]">Artisan Flacons</h3>
            <p className="text-xs text-[#FAF5EE]/70 font-light mt-1">
              Sculptural magnetic closures with custom filigree crest detailing.
            </p>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="p-10 rounded-3xl bg-gradient-to-r from-[#1C0307] via-[#2A060E] to-[#1C0307] text-[#FAF5EE] border border-[#D4AF37]/30 text-center space-y-4 shadow-2xl">
          <h3 className="font-serif-luxury text-2xl sm:text-3xl font-normal text-[#FAF5EE]">
            Experience the Signature Rouge Bourgogne
          </h3>
          <p className="text-xs text-[#FAF5EE]/80 max-w-md mx-auto font-light">
            Indulge in our exquisite beauty formulation and discover the tactile sensation of pure luxury.
          </p>
          <div className="pt-2">
            <Link
              href="/product/rouge-bourgogne-velvet-lipstick"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] text-[#140205] text-xs uppercase tracking-widest font-semibold shadow-lg hover:brightness-110 transition-all"
            >
              <span>Acquire Creation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
