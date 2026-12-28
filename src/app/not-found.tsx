"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] bg-[#FAF7F2] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-8 sm:p-12 rounded-3xl border border-[#D4AF37]/30 shadow-xl text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-[#4A0E17]/10 text-[#4A0E17] flex items-center justify-center mx-auto">
          <Compass className="w-8 h-8 text-[#D4AF37] animate-spin" style={{ animationDuration: "12s" }} />
        </div>

        <div>
          <span className="text-xs font-mono tracking-widest uppercase text-[#C97A85] font-semibold">
            Error 404 • Elusive Formulation
          </span>
          <h1 className="font-serif-luxury text-3xl font-normal text-gray-900 mt-2">
            Lost in the Atelier
          </h1>
          <p className="text-xs text-gray-500 font-light mt-2 leading-relaxed">
            The page or formulation you seek has been archived or relocated to another salon wing.
          </p>
        </div>

        <div className="pt-2 flex flex-col gap-2.5">
          <Link
            href="/"
            className="w-full py-3 rounded-full bg-[#4A0E17] hover:bg-[#6E1B27] text-[#FAF7F2] text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 shadow-md transition-all"
          >
            <span>Return to Boutique Entrance</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/shop"
            className="w-full py-2.5 rounded-full border border-gray-300 hover:bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-700 block transition-colors"
          >
            Explore All Collections
          </Link>
        </div>
      </div>
    </div>
  );
}
