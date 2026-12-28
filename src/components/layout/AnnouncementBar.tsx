"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { STORE_CONFIG } from "@/data/config";
import { Sparkles, Truck, Phone } from "lucide-react";

export default function AnnouncementBar() {
  const { subtotal, freeShippingProgress } = useStore();
  const threshold = STORE_CONFIG.shipping.freeShippingThreshold;
  const remaining = Math.max(0, threshold - subtotal);

  return (
    <aside aria-label="Store Announcements" className="bg-[#1A0206] text-[#FAF7F2] text-xs border-b border-[#D4AF37]/20 py-2 px-4 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        {/* Left: Concierge Info */}
        <div className="hidden lg:flex items-center gap-3 text-[11px] text-[#F2E4B8]/70">
          <span className="flex items-center gap-1">
            <Phone className="w-3 h-3 text-[#D4AF37]" />
            <span>Concierge: {STORE_CONFIG.contact.supportPhone}</span>
          </span>
          <span className="text-[#D4AF37]/40">|</span>
          <span>Complimentary Gift Packaging &amp; Samples</span>
        </div>

        {/* Center: Dynamic Free Shipping Progress Notice */}
        <div className="flex items-center gap-2 text-center">
          <Truck className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
          {subtotal >= threshold ? (
            <span className="text-[#F2E4B8] font-medium tracking-wide">
              Complimentary Haute Delivery Unlocked! ✨
            </span>
          ) : (
            <span className="text-[#FAF7F2]/90 tracking-wide">
              Add <span className="font-semibold text-[#D4AF37]">${remaining.toFixed(2)}</span> for Complimentary Shipping
            </span>
          )}

          {/* Mini progress bar */}
          <div className="w-16 h-1.5 bg-[#4A0E17] rounded-full overflow-hidden hidden sm:block">
            <div
              className="h-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] transition-all duration-300"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Right: Demo Notice & Code */}
        <div className="flex items-center gap-3 text-[11px]">
          <span className="px-2 py-0.5 rounded bg-[#4A0E17] text-[#D4AF37] font-mono border border-[#D4AF37]/30">
            Code: GOLDEN15
          </span>
          <Link
            href="/admin"
            className="text-[#FAF7F2]/60 hover:text-[#D4AF37] underline transition-colors"
          >
            Admin Portal
          </Link>
        </div>
      </div>
    </aside>
  );
}
