"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { Mail, Lock, User, ArrowRight } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useStore();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      setError("Please fill in your full name and email address.");
      return;
    }
    register(name, email, password);
    router.push("/account");
  };

  return (
    <div className="min-h-screen bg-[#140205] text-[#FAF5EE] flex flex-col justify-center py-16 sm:px-6 lg:px-8 selection:bg-[#D4AF37] selection:text-[#140205] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-transparent to-transparent pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center relative z-10">
        <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
          L&apos;Élixir Membership
        </span>
        <h1 className="font-serif-luxury text-3xl font-normal text-[#FAF5EE] mt-1">
          Create Your Client Account
        </h1>
        <p className="text-xs text-[#FAF5EE]/70 mt-1 font-light">
          Enjoy complimentary consultation records, wishlists, and express trousseau dispatch.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-[#1E0409] py-8 px-6 shadow-2xl rounded-2xl sm:px-10 border border-[#D4AF37]/30 space-y-6">
          {error && <div className="p-3 rounded-lg bg-red-950/80 border border-red-500/40 text-red-200 text-xs">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs uppercase tracking-wider font-semibold text-[#D4AF37] block mb-1">
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Madame Camille Laurent"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-sm text-[#FAF5EE] placeholder-[#FAF5EE]/30 focus:outline-none focus:border-[#D4AF37]"
                />
                <User className="w-4 h-4 text-[#D4AF37]/60 absolute left-3.5 top-3" />
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider font-semibold text-[#D4AF37] block mb-1">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="camille@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-sm text-[#FAF5EE] placeholder-[#FAF5EE]/30 focus:outline-none focus:border-[#D4AF37]"
                />
                <Mail className="w-4 h-4 text-[#D4AF37]/60 absolute left-3.5 top-3" />
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider font-semibold text-[#D4AF37] block mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-sm text-[#FAF5EE] placeholder-[#FAF5EE]/30 focus:outline-none focus:border-[#D4AF37]"
                />
                <Lock className="w-4 h-4 text-[#D4AF37]/60 absolute left-3.5 top-3" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] text-[#140205] text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl hover:brightness-110 transition-all"
            >
              <span>Initialize Membership</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center pt-2 text-xs text-[#FAF5EE]/70">
            <span>Already a patron? </span>
            <Link href="/account/login" className="text-[#D4AF37] font-semibold hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
