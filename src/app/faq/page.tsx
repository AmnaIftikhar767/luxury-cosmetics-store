"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FAQ_ITEMS } from "@/data/mockData";
import { ChevronDown, HelpCircle, ArrowRight, Sparkles } from "lucide-react";

export default function FAQPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#1C0307] to-[#140205] text-[#FAF7F2] py-16 px-4 border-b border-[#D4AF37]/30 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C97A85] font-semibold">
            Concierge Assistance
          </span>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#FAF7F2] mt-1">
            Frequently Asked Questions
          </h1>
          <p className="text-sm text-[#FAF7F2]/75 max-w-lg mx-auto font-light mt-2">
            Answers regarding formulation purity, courier delivery timelines, and complimentary return guarantees.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-4">
        {FAQ_ITEMS.map((item, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-white border border-gray-200 overflow-hidden shadow-sm transition-all"
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif-luxury text-base font-medium text-[#181414] hover:text-[#4A0E17]"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-[#D4AF37] font-semibold">
                  {String(idx + 1).padStart(2, "0")}.
                </span>
                <span>{item.question}</span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-gray-400 transition-transform ${
                  openIdx === idx ? "rotate-180 text-[#4A0E17]" : ""
                }`}
              />
            </button>

            {openIdx === idx && (
              <div className="px-5 pb-5 text-xs text-gray-600 font-light leading-relaxed border-t border-gray-50 pt-3 animate-in fade-in">
                <span className="text-[10px] uppercase font-mono tracking-wider text-[#C97A85] block mb-1">
                  Ritual Category: {item.category}
                </span>
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}

        {/* Contact banner */}
        <div className="mt-12 p-8 rounded-2xl bg-white border border-[#D4AF37]/30 text-center space-y-3">
          <HelpCircle className="w-8 h-8 text-[#D4AF37] mx-auto" />
          <h3 className="font-serif-luxury text-xl text-gray-900">Have an Unanswered Question?</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto font-light">
            Our atelier concierges are ready to assist you via email or telephone consultation.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#4A0E17] text-[#FAF7F2] text-xs uppercase tracking-wider font-semibold"
            >
              <span>Contact Concierge</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
