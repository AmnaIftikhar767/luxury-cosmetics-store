"use client";

import React from "react";
import Link from "next/link";
import { STORE_CONFIG } from "@/data/config";
import { ShieldCheck, Lock, Eye, ArrowLeft } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#1C0307] to-[#140205] text-[#FAF7F2] py-16 px-4 border-b border-[#D4AF37]/30 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C97A85] font-semibold">
            Data Governance &amp; Ethics
          </span>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#FAF7F2] mt-1">
            Privacy Charter &amp; Cookie Governance
          </h1>
          <p className="text-sm text-[#FAF7F2]/75 max-w-xl mx-auto font-light mt-2">
            Compliant with European General Data Protection Regulation (GDPR) and California Consumer Privacy Act (CCPA).
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-white p-8 sm:p-12 rounded-2xl border border-gray-200 shadow-sm space-y-8 text-xs text-gray-700 font-light leading-relaxed">
          
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-amber-900 mb-0.5">Architecture &amp; Legal Notice</h4>
              <p>
                This privacy policy represents the data governance framework for {STORE_CONFIG.brandName}. All legal corporate entities, representatives, and jurisdiction parameters are configurable placeholders.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-serif-luxury text-lg text-gray-900 font-medium mb-2">
              1. Information We Collect
            </h2>
            <p>
              When you visit our boutique, acquire cosmetic creations, or engage with our beauty concierges, we collect:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Contact telemetry: Name, email address, physical delivery address, and telephone number.</li>
              <li>Transaction data: Itemized vanity records, shade selections, and encrypted provider authorization tokens.</li>
              <li>Aesthetic preferences: Voluntary skin tone inputs and undertone harmonies submitted via the Shade Finder.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif-luxury text-lg text-gray-900 font-medium mb-2">
              2. How Your Data Is Protected
            </h2>
            <p>
              We enforce strict cryptographic isolation. Payment provider transactions are routed directly through secure gateway boundaries. We do not store raw credit card numbers or private CVV data on our servers.
            </p>
          </div>

          <div>
            <h2 className="font-serif-luxury text-lg text-gray-900 font-medium mb-2">
              3. Cookies &amp; Local Storage Usage
            </h2>
            <p>
              We utilize essential cookies to maintain your active shopping bag contents, remember language and currency preferences, and authenticate customer sessions. You may modify your preferences at any time via the persistent Cookie Preferences tool.
            </p>
          </div>

          <div>
            <h2 className="font-serif-luxury text-lg text-gray-900 font-medium mb-2">
              4. Your Rights Under GDPR &amp; CCPA
            </h2>
            <p>
              Patrons maintain full sovereign rights to request an export of their stored profile, demand complete erasure of order logs (&ldquo;Right to be Forgotten&rdquo;), or revoke marketing correspondence permissions with immediate effect.
            </p>
          </div>

          <div>
            <h2 className="font-serif-luxury text-lg text-gray-900 font-medium mb-2">
              5. Contact Our Data Protection Concierge
            </h2>
            <p>
              For inquiries regarding data privacy or to exercise your GDPR statutory rights, contact our concierge at{" "}
              <a href={`mailto:${STORE_CONFIG.contact.conciergeEmail}`} className="text-[#4A0E17] font-semibold underline">
                {STORE_CONFIG.contact.conciergeEmail}
              </a>.
            </p>
          </div>

          <div className="pt-6 border-t border-gray-100 flex justify-between items-center">
            <Link href="/" className="text-xs text-[#4A0E17] hover:underline flex items-center gap-1 font-semibold">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Boutique</span>
            </Link>
            <span className="font-mono text-[11px] text-gray-400">
              Revised: October 2026 • Version 1.4
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
