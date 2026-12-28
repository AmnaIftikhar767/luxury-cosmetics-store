"use client";

import React, { useState } from "react";
import { STORE_CONFIG } from "@/data/config";
import { Mail, Phone, MapPin, Clock, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "shade-match",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#1C0307] to-[#140205] text-[#FAF7F2] py-16 px-4 border-b border-[#D4AF37]/30 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C97A85] font-semibold">
            Bespoke Service
          </span>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#FAF7F2] mt-1">
            Maison Concierge &amp; Atelier Inquiries
          </h1>
          <p className="text-sm text-[#FAF7F2]/75 max-w-xl mx-auto font-light mt-2">
            Our beauty concierges are available to assist with personalized shade matching, bespoke bridal trousseaus, and order dispatches.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left Info Column */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-white border border-[#D4AF37]/30 shadow-sm space-y-6">
              <h2 className="font-serif-luxury text-xl font-normal text-[#181414] pb-2 border-b border-gray-100">
                Atelier Directory
              </h2>

              <div className="space-y-4 text-xs text-gray-600">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#4A0E17] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-gray-900 block">Direct Concierge Email</span>
                    <a href={`mailto:${STORE_CONFIG.contact.conciergeEmail}`} className="text-[#A58421] hover:underline">
                      {STORE_CONFIG.contact.conciergeEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#4A0E17] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-gray-900 block">Concierge Telephone</span>
                    <p>{STORE_CONFIG.contact.supportPhone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#4A0E17] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-gray-900 block">Flagship Atelier</span>
                    <p>{STORE_CONFIG.contact.flagshipAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#4A0E17] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-gray-900 block">Atelier Hours</span>
                    <p>{STORE_CONFIG.contact.conciergeHours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#1A0206] text-[#FAF7F2] border border-[#D4AF37]/30">
              <Sparkles className="w-5 h-5 text-[#D4AF37] mb-2" />
              <h3 className="font-serif-luxury text-base text-[#FAF7F2]">Virtual Shade Match</h3>
              <p className="text-xs text-[#FAF7F2]/75 font-light mt-1">
                Upload a photograph in natural daylight for our head aesthetician to formulate your custom undertone harmony.
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-green-700 mx-auto" />
                  <h3 className="font-serif-luxury text-2xl text-gray-900">Inquiry Transmitted</h3>
                  <p className="text-sm text-gray-600 font-light max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-gray-900">{formData.name}</strong>. A dedicated beauty concierge will respond to <strong className="text-gray-900">{formData.email}</strong> within 1 business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", subject: "shade-match", message: "" });
                    }}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#4A0E17] text-[#FAF7F2] text-xs uppercase tracking-wider font-semibold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="font-serif-luxury text-xl text-gray-900 mb-1">
                    Direct Atelier Message
                  </h2>
                  <p className="text-xs text-gray-500 font-light mb-4">
                    Please provide your details and consultation requirements below.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs uppercase tracking-wider font-semibold text-gray-700 block mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Madame Charlotte"
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#4A0E17]"
                      />
                    </div>

                    <div>
                      <label className="text-xs uppercase tracking-wider font-semibold text-gray-700 block mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="charlotte@example.com"
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#4A0E17]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold text-gray-700 block mb-1">
                      Subject of Consultation
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-xs bg-white focus:outline-none focus:border-[#4A0E17]"
                    >
                      <option value="shade-match">Personalized Shade &amp; Undertone Matching</option>
                      <option value="order-inquiry">Order Dispatch &amp; Tracking Concierge</option>
                      <option value="bridal">Private Bridal Trousseau Consultation</option>
                      <option value="press">Press &amp; Editorial Collaboration</option>
                      <option value="general">General Atelier Inquiries</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold text-gray-700 block mb-1">
                      Your Message or Request *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Detail your inquiry, skin tone preferences, or order reference..."
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#4A0E17]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-8 py-3 rounded-full bg-[#4A0E17] hover:bg-[#6E1B27] text-[#FAF7F2] text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-lg transition-all"
                  >
                    <span>Transmit Correspondence</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
