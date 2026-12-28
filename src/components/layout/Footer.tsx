"use client";

import React, { useState } from "react";
import Link from "next/link";
import { STORE_CONFIG } from "@/data/config";
import { CATEGORIES } from "@/data/mockData";
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <footer className="bg-[#140205] text-[#FAF7F2] border-t border-[#D4AF37]/30">
      {/* Newsletter Atelier Section */}
      <div className="border-b border-[#D4AF37]/20 py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#1C0307] to-[#140205]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4A0E17]/60 border border-[#D4AF37]/30 text-xs text-[#D4AF37] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="uppercase tracking-[0.2em] font-medium">Bespoke Correspondence</span>
          </div>

          <h2 className="font-serif-luxury text-2xl sm:text-3xl lg:text-4xl font-normal text-[#FAF7F2]">
            The Salon Privé Journal
          </h2>

          <p className="text-sm text-[#FAF7F2]/70 mt-2 max-w-lg mx-auto font-light">
            Receive private previews of limited seasonal burgundy coffrets, private atelier invitations, and complimentary formulation consultations.
          </p>

          {isSubscribed ? (
            <div className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#4A0E17] text-[#D4AF37] border border-[#D4AF37]/40 text-xs tracking-wider uppercase animate-in zoom-in duration-300">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
              <span>Compliments of the Maison — Welcome to our Salon Privé</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="w-full px-5 py-3 rounded-full bg-black/40 border border-[#D4AF37]/40 text-xs text-[#FAF7F2] placeholder-gray-400 focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#A58421] text-[#1A0206] text-xs uppercase tracking-widest font-semibold hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-md flex-shrink-0"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main Footer Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Col 1 & 2: Brand Story */}
          <div className="lg:col-span-2">
            <h3 className="font-serif-luxury text-xl sm:text-2xl tracking-[0.15em] text-[#D4AF37] uppercase">
              {STORE_CONFIG.brandName}
            </h3>
            <p className="text-xs text-[#C97A85] tracking-widest uppercase mt-0.5 font-light">
              {STORE_CONFIG.brandTagline}
            </p>
            <p className="text-xs text-[#FAF7F2]/70 mt-4 leading-relaxed font-light max-w-sm">
              An atelier dedicated to the poetic art of deep burgundy pigments, luminous botanical waxes, and sculptural gold-embossed vanity treasures.
            </p>

            <div className="mt-6 p-3.5 rounded-xl bg-black/40 border border-[#D4AF37]/20 text-[11px] text-[#FAF7F2]/60 font-mono">
              <div className="flex items-center gap-1.5 text-[#D4AF37] font-semibold mb-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Development &amp; Brand Notice</span>
              </div>
              <p>
                {STORE_CONFIG.brandPlaceholderNotice}
              </p>
            </div>
          </div>

          {/* Col 3: Collections */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-4">
              Collections
            </h4>
            <ul className="space-y-2 text-xs text-[#FAF7F2]/75 font-light">
              {CATEGORIES.slice(0, 7).map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.slug}`} className="hover:text-[#D4AF37] transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/shop" className="text-[#C97A85] hover:underline font-medium">
                  View Full Catalogue →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Concierge & Policies */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-4">
              Concierge
            </h4>
            <ul className="space-y-2 text-xs text-[#FAF7F2]/75 font-light">
              <li>
                <Link href="/contact" className="hover:text-[#D4AF37] transition-colors">
                  Contact Atelier
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#D4AF37] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-[#D4AF37] transition-colors">
                  Shipping &amp; Delivery
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-[#D4AF37] transition-colors">
                  Returns &amp; Exchanges
                </Link>
              </li>
              <li>
                <Link href="/account/orders" className="hover:text-[#D4AF37] transition-colors">
                  Track Consignment
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Maison & Governance */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-4">
              Governance
            </h4>
            <ul className="space-y-2 text-xs text-[#FAF7F2]/75 font-light">
              <li>
                <Link href="/about" className="hover:text-[#D4AF37] transition-colors">
                  Maison Story &amp; Ethics
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#D4AF37] transition-colors">
                  Privacy Policy (GDPR)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#D4AF37] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-[#D4AF37] hover:underline font-mono">
                  Atelier Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Payment Boundaries */}
        <div className="mt-12 pt-8 border-t border-[#D4AF37]/20 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F2]/60">
          <div>
            © 2026 {STORE_CONFIG.brandName}. All rights reserved. Configurable Boutique Architecture.
          </div>

          {/* Safe Payment Provider Badges */}
          <div className="flex items-center gap-3 text-[11px] font-mono">
            <span className="px-2.5 py-1 rounded bg-black/60 border border-white/10">VISA</span>
            <span className="px-2.5 py-1 rounded bg-black/60 border border-white/10">MC</span>
            <span className="px-2.5 py-1 rounded bg-black/60 border border-white/10">AMEX</span>
            <span className="px-2.5 py-1 rounded bg-black/60 border border-white/10">APPLE PAY</span>
            <span className="px-2.5 py-1 rounded bg-black/60 border border-white/10">PAYPAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
