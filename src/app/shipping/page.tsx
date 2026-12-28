"use client";

import React from "react";
import Link from "next/link";
import { STORE_CONFIG } from "@/data/config";
import { Truck, ShieldCheck, Globe, Clock, PackageCheck, ArrowRight } from "lucide-react";

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#1C0307] to-[#140205] text-[#FAF7F2] py-16 px-4 border-b border-[#D4AF37]/30 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C97A85] font-semibold">
            Consignment Dispatch
          </span>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#FAF7F2] mt-1">
            Shipping &amp; Haute Delivery Policy
          </h1>
          <p className="text-sm text-[#FAF7F2]/75 max-w-xl mx-auto font-light mt-2">
            Every creation is inspected by our atelier team, swaddled in custom tissue, and packed in reinforced protective trousseau cases.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-10">
        
        {/* Tier Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#D4AF37]/30 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#4A0E17]/10 text-[#4A0E17] flex items-center justify-center">
              <Truck className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <h3 className="font-serif-luxury text-lg font-semibold text-gray-900">
              Maison Standard Courier
            </h3>
            <p className="text-xs text-gray-600 font-light leading-relaxed">
              Delivery within {STORE_CONFIG.shipping.estimatedStandardDays}. Dispatched via climate-controlled couriers to protect delicate wax bullets from temperature spikes.
            </p>
            <div className="pt-2 text-xs font-mono font-semibold text-[#4A0E17]">
              Complimentary on orders &gt; ${STORE_CONFIG.shipping.freeShippingThreshold} (or ${STORE_CONFIG.shipping.standardShippingFee.toFixed(2)})
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#D4AF37]/30 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#4A0E17]/10 text-[#4A0E17] flex items-center justify-center">
              <Clock className="w-5 h-5 text-[#4A0E17]" />
            </div>
            <h3 className="font-serif-luxury text-lg font-semibold text-gray-900">
              Atelier Express Priority Overnight
            </h3>
            <p className="text-xs text-gray-600 font-light leading-relaxed">
              Delivery within {STORE_CONFIG.shipping.estimatedExpressDays}. Same-day assembly for orders confirmed before 1:00 PM EST.
            </p>
            <div className="pt-2 text-xs font-mono font-semibold text-[#4A0E17]">
              Fixed Rate: ${STORE_CONFIG.shipping.expressShippingFee.toFixed(2)}
            </div>
          </div>
        </div>

        {/* Detailed Guidelines */}
        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6 text-xs text-gray-700 font-light leading-relaxed">
          <div>
            <h3 className="font-serif-luxury text-base text-gray-900 font-medium mb-1">
              Climate-Regulated Dispatch Protection
            </h3>
            <p>
              Cosmetic formulations comprising organic oils, plant waxes, and liquid pigments are susceptible to high heat. During summer months, orders are packed with biodegradable thermal insulation liners to guarantee pristine bullet texture upon unboxing.
            </p>
          </div>

          <div>
            <h3 className="font-serif-luxury text-base text-gray-900 font-medium mb-1">
              Tracking &amp; Signature Release
            </h3>
            <p>
              Once your consignment departs our boutique atelier, you will receive an automated tracking transmission with door-to-door carrier updates. Orders exceeding $200 are subject to signature confirmation.
            </p>
          </div>

          <div>
            <h3 className="font-serif-luxury text-base text-gray-900 font-medium mb-1">
              Worldwide Delivery &amp; Customs
            </h3>
            <p>
              We ship to over 45 international territories including Canada, the United Kingdom, the European Union, Australia, and Japan. International duties and local import VAT are calculated transparently at checkout.
            </p>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#4A0E17] hover:bg-[#6E1B27] text-[#FAF7F2] text-xs uppercase tracking-widest font-semibold shadow-md transition-all"
          >
            <span>Return to Boutique</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
