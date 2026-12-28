"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { STORE_CONFIG } from "@/data/config";
import { Lock, Mail, ArrowRight, ShieldCheck, User } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please provide an email address.");
      return;
    }
    const success = login(email, password);
    if (success) {
      router.push("/account");
    }
  };

  const handleQuickDemoCustomer = () => {
    setEmail(STORE_CONFIG.customerDemo.defaultEmail);
    setPassword(STORE_CONFIG.customerDemo.defaultPasswordHint);
    login(STORE_CONFIG.customerDemo.defaultEmail, STORE_CONFIG.customerDemo.defaultPasswordHint);
    router.push("/account");
  };

  const handleQuickDemoAdmin = () => {
    setEmail(STORE_CONFIG.adminDemo.defaultEmail);
    setPassword(STORE_CONFIG.adminDemo.defaultPasswordHint);
    login(STORE_CONFIG.adminDemo.defaultEmail, STORE_CONFIG.adminDemo.defaultPasswordHint, true);
    router.push("/admin");
  };

  return (
    <div className="min-h-screen bg-[#140205] text-[#FAF5EE] flex flex-col justify-center py-16 sm:px-6 lg:px-8 selection:bg-[#D4AF37] selection:text-[#140205] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-transparent to-transparent pointer-events-none" />
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center relative z-10">
        <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
          Salon Privé
        </span>
        <h1 className="font-serif-luxury text-3xl sm:text-4xl font-normal text-[#FAF5EE] mt-1">
          Client Authentication
        </h1>
        <p className="text-xs text-[#FAF5EE]/70 mt-1 font-light">
          Access your private vanity archives, shade preferences, and orders.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-[#1E0409] py-8 px-6 shadow-2xl rounded-2xl sm:px-10 border border-[#D4AF37]/30 space-y-6">
          
          {error && (
            <div className="p-3 rounded-lg bg-red-950/80 border border-red-500/40 text-red-200 text-xs">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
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
                  placeholder="client@maison.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-sm text-[#FAF5EE] placeholder-[#FAF5EE]/30 focus:outline-none focus:border-[#D4AF37]"
                />
                <Mail className="w-4 h-4 text-[#D4AF37]/60 absolute left-3.5 top-3" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs uppercase tracking-wider font-semibold text-[#D4AF37]">
                  Password
                </label>
                <Link
                  href="/account/forgot-password"
                  className="text-[11px] text-[#D4AF37] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-sm text-[#FAF5EE] placeholder-[#FAF5EE]/30 focus:outline-none focus:border-[#D4AF37]"
                />
                <Lock className="w-4 h-4 text-[#D4AF37]/60 absolute left-3.5 top-3" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] text-[#140205] text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl hover:brightness-110 transition-all"
            >
              <span>Sign In to Salon</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Shortcuts */}
          <div className="pt-4 border-t border-[#D4AF37]/20">
            <p className="text-[11px] uppercase tracking-wider text-[#FAF5EE]/50 font-semibold text-center mb-3">
              One-Click Testing Accounts
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={handleQuickDemoCustomer}
                className="p-2.5 rounded-lg border border-[#D4AF37]/20 bg-[#140205] hover:bg-[#26050C] flex items-center justify-center gap-1.5 text-[#FAF5EE] transition-colors"
              >
                <User className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Demo Client</span>
              </button>

              <button
                type="button"
                onClick={handleQuickDemoAdmin}
                className="p-2.5 rounded-lg border border-[#D4AF37]/40 bg-[#2D0710] hover:bg-[#3D0A16] flex items-center justify-center gap-1.5 text-[#D4AF37] font-semibold transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Admin Portal</span>
              </button>
            </div>
          </div>

          {/* Registration link */}
          <div className="text-center pt-2 text-xs text-[#FAF5EE]/70">
            <span>New to L&apos;Élixir? </span>
            <Link href="/account/register" className="text-[#D4AF37] font-semibold hover:underline">
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
