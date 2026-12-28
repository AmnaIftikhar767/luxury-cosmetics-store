"use client";

import React from "react";
import Link from "next/link";
import { STORE_CONFIG } from "@/data/config";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#1C0307] to-[#140205] text-[#FAF7F2] py-16 px-4 border-b border-[#D4AF37]/30 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C97A85] font-semibold">
            Maison Terms
          </span>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#FAF7F2] mt-1">
            Terms &amp; Conditions of Service
          </h1>
          <p className="text-sm text-[#FAF7F2]/75 max-w-xl mx-auto font-light mt-2">
            Governing your acquisition of boutique formulations, salon appointments, and digital interactions.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-white p-8 sm:p-12 rounded-2xl border border-gray-200 shadow-sm space-y-8 text-xs text-gray-700 font-light leading-relaxed">
          
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-amber-900 mb-0.5">Configurable Legal Documentation</h4>
              <p>
                All company names, dispute resolution venues, and pricing guarantees are configurable placeholders for store owners.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-serif-luxury text-lg text-gray-900 font-medium mb-2">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing, browsing, or placing a consignment through {STORE_CONFIG.brandName}, you agree to abide by these Terms and Conditions and our Privacy Charter.
            </p>
          </div>

          <div>
            <h2 className="font-serif-luxury text-lg text-gray-900 font-medium mb-2">
              2. Product Descriptions &amp; Small-Batch Variation
            </h2>
            <p>
              Due to the presence of natural botanicals and cold-pressed floral waxes, subtle hue fluctuations between seasonal batches may occur. We make every effort to display high-fidelity photography and 29-frame animation sequences accurately.
            </p>
          </div>

          <div>
            <h2 className="font-serif-luxury text-lg text-gray-900 font-medium mb-2">
              3. Order Acceptance &amp; Price Verification
            </h2>
            <p>
              Receipt of an order confirmation reference does not signify final acceptance. We reserve the statutory right to cancel or limit orders in the event of stock exhaustion or obvious typographical errors.
            </p>
          </div>

          <div>
            <h2 className="font-serif-luxury text-lg text-gray-900 font-medium mb-2">
              4. Intellectual Property
            </h2>
            <p>
              The 29 original burgundy beauty frames, photographic assets, typography systems, and vector motifs are the exclusive property of the brand owner and protected under international copyright law.
            </p>
          </div>

          <div className="pt-6 border-t border-gray-100 flex justify-between items-center">
            <Link href="/" className="text-xs text-[#4A0E17] hover:underline flex items-center gap-1 font-semibold">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Boutique</span>
            </Link>
            <span className="font-mono text-[11px] text-gray-400">
              Valid as of: October 2026
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
