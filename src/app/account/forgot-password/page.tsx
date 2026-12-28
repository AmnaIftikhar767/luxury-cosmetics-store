"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, CheckCircle2, ArrowRight } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#140205] text-[#FAF5EE] flex flex-col justify-center py-16 sm:px-6 lg:px-8 selection:bg-[#D4AF37] selection:text-[#140205] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-transparent to-transparent pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center relative z-10">
        <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
          Security &amp; Recovery
        </span>
        <h1 className="font-serif-luxury text-3xl font-normal text-[#FAF5EE] mt-1">
          Recover Salon Access
        </h1>
        <p className="text-xs text-[#FAF5EE]/70 mt-1 font-light">
          We will transmit a bespoke temporary passphrase to your verified email.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-[#1E0409] py-8 px-6 shadow-2xl rounded-2xl sm:px-10 border border-[#D4AF37]/30 space-y-6">
          {submitted ? (
            <div className="text-center py-4 space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <h2 className="font-serif-luxury text-lg text-[#FAF5EE]">Recovery Transmitted</h2>
              <p className="text-xs text-[#FAF5EE]/70 font-light leading-relaxed">
                A verification link has been sent to <strong className="text-[#D4AF37]">{email}</strong>.
                Please inspect your correspondence inbox within 15 minutes.
              </p>
              <Link
                href="/account/login"
                className="mt-4 inline-block px-7 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] text-[#140205] text-xs uppercase tracking-wider font-semibold shadow-md hover:brightness-110 transition-all"
              >
                Return to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs uppercase tracking-wider font-semibold text-[#D4AF37] block mb-1">
                  Verified Account Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@maison.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-sm text-[#FAF5EE] placeholder-[#FAF5EE]/30 focus:outline-none focus:border-[#D4AF37]"
                  />
                  <Mail className="w-4 h-4 text-[#D4AF37]/60 absolute left-3.5 top-3" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] text-[#140205] text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl hover:brightness-110 transition-all"
              >
                <span>Send Temporary Code</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <div className="text-center pt-2 text-xs">
            <Link href="/account/login" className="text-[#FAF5EE]/60 hover:text-[#D4AF37] underline">
              ← Return to Client Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
