"use client";

import React, { useState } from "react";
import Link from "next/link";
import { RotateCcw, CheckCircle2, ShieldCheck, ArrowRight, Package } from "lucide-react";

export default function ReturnsPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("shade-mismatch");
  const [isInitiated, setIsInitiated] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderNumber || !email) return;
    setIsInitiated(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#1C0307] to-[#140205] text-[#FAF7F2] py-16 px-4 border-b border-[#D4AF37]/30 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C97A85] font-semibold">
            Maison Guarantee
          </span>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#FAF7F2] mt-1">
            Returns, Exchanges &amp; Shade Adjustments
          </h1>
          <p className="text-sm text-[#FAF7F2]/75 max-w-xl mx-auto font-light mt-2">
            We honor a 30-day satisfaction commitment. If an acquired shade does not harmonize with your undertone, we facilitate complimentary returns.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-10">
        
        {/* Policy Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
            <RotateCcw className="w-8 h-8 text-[#4A0E17] mx-auto mb-2" />
            <h3 className="font-serif-luxury text-base font-semibold text-gray-900">30-Day Window</h3>
            <p className="text-xs text-gray-500 font-light mt-1">
              Complimentary returns initiated within 30 days of courier delivery.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
            <Package className="w-8 h-8 text-[#D4AF37] mx-auto mb-2" />
            <h3 className="font-serif-luxury text-base font-semibold text-gray-900">Prepaid Return Label</h3>
            <p className="text-xs text-gray-500 font-light mt-1">
              Download and print a digital prepaid return label immediately.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
            <ShieldCheck className="w-8 h-8 text-green-700 mx-auto mb-2" />
            <h3 className="font-serif-luxury text-base font-semibold text-gray-900">Full Refund</h3>
            <p className="text-xs text-gray-500 font-light mt-1">
              Reimbursed to your original payment method within 3 business days of receipt.
            </p>
          </div>
        </div>

        {/* Interactive Return Portal */}
        <div className="bg-white p-8 rounded-2xl border border-[#D4AF37]/30 shadow-md">
          {isInitiated ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-green-700 mx-auto" />
              <h3 className="font-serif-luxury text-2xl text-gray-900">
                Return Authorization Generated
              </h3>
              <p className="text-sm text-gray-600 font-light max-w-md mx-auto leading-relaxed">
                Return RMA: <strong className="font-mono text-gray-900">RMA-{Math.floor(100000 + Math.random() * 900000)}</strong>
                <br />
                A prepaid digital carrier label has been generated and transmitted to <strong className="text-gray-900">{email}</strong>.
              </p>
              <button
                type="button"
                onClick={() => setIsInitiated(false)}
                className="mt-4 px-6 py-2.5 rounded-full bg-[#4A0E17] text-[#FAF7F2] text-xs uppercase tracking-wider font-semibold"
              >
                Initiate Another Return
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif-luxury text-xl text-gray-900">
                Initiate Online Return or Exchange
              </h2>
              <p className="text-xs text-gray-500 font-light mb-4">
                Enter your consignment order reference and purchase email to generate a return dossier.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-wider font-semibold text-gray-700 block mb-1">
                    Order Reference (e.g. ELX-123456) *
                  </label>
                  <input
                    type="text"
                    required
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    placeholder="ELX-123456"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-xs font-mono uppercase focus:outline-none focus:border-[#4A0E17]"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider font-semibold text-gray-700 block mb-1">
                    Account Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@maison.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#4A0E17]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider font-semibold text-gray-700 block mb-1">
                  Reason for Return
                </label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-xs bg-white focus:outline-none focus:border-[#4A0E17]"
                >
                  <option value="shade-mismatch">Shade undertone did not match expectations</option>
                  <option value="texture">Texture preference (Desire matte instead of gloss)</option>
                  <option value="transit-damaged">Packaging incurred handling imperfections in transit</option>
                  <option value="gift-exchange">Gift exchange for alternate formulation</option>
                </select>
              </div>

              <button
                type="submit"
                className="px-8 py-3 rounded-full bg-[#4A0E17] hover:bg-[#6E1B27] text-[#FAF7F2] text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-md transition-all"
              >
                <span>Generate Return Dossier &amp; Label</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
