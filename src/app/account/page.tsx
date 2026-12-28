"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import {
  User,
  Package,
  MapPin,
  Heart,
  LogOut,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function AccountDashboardPage() {
  const router = useRouter();
  const { currentUser, logout, orders, wishlist } = useStore();

  useEffect(() => {
    if (!currentUser) {
      router.push("/account/login");
    }
  }, [currentUser, router]);

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-[#140205] text-[#FAF5EE] pb-24 selection:bg-[#D4AF37] selection:text-[#140205]">
      {/* Editorial Header */}
      <section className="bg-gradient-to-b from-[#1C0307] to-[#140205] text-[#FAF5EE] py-14 px-4 border-b border-[#D4AF37]/20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
            Salon Privé Patron
          </span>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-normal text-[#FAF5EE] mt-1">
            Welcome, {currentUser.name}
          </h1>
          <p className="text-xs text-[#FAF5EE]/70 font-mono mt-1">
            Account Reference: {currentUser.id} • {currentUser.email}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Sidebar Navigation */}
          <div className="bg-[#1E0409] rounded-2xl p-6 border border-[#D4AF37]/25 shadow-xl space-y-2 h-fit">
            <Link
              href="/account"
              className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#2D0710] text-[#D4AF37] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-wider"
            >
              <User className="w-4 h-4 text-[#D4AF37]" />
              <span>Overview</span>
            </Link>

            <Link
              href="/account/orders"
              className="flex items-center gap-2.5 p-2.5 rounded-lg text-[#FAF5EE]/80 hover:bg-[#2D0710] hover:text-[#D4AF37] text-xs font-medium uppercase tracking-wider transition-colors"
            >
              <Package className="w-4 h-4 text-[#C97A85]" />
              <span>Orders ({orders.length})</span>
            </Link>

            <Link
              href="/account/addresses"
              className="flex items-center gap-2.5 p-2.5 rounded-lg text-[#FAF5EE]/80 hover:bg-[#2D0710] hover:text-[#D4AF37] text-xs font-medium uppercase tracking-wider transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#C97A85]" />
              <span>Address Book</span>
            </Link>

            <Link
              href="/wishlist"
              className="flex items-center gap-2.5 p-2.5 rounded-lg text-[#FAF5EE]/80 hover:bg-[#2D0710] hover:text-[#D4AF37] text-xs font-medium uppercase tracking-wider transition-colors"
            >
              <Heart className="w-4 h-4 text-[#C97A85]" />
              <span>Wishlist ({wishlist.length})</span>
            </Link>

            {currentUser.role === "admin" && (
              <Link
                href="/admin"
                className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#2D0710] text-[#D4AF37] border border-[#D4AF37]/40 text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>Admin Console</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="w-full flex items-center gap-2.5 p-2.5 rounded-lg text-red-400 hover:bg-red-950/40 text-xs font-medium uppercase tracking-wider transition-colors text-left pt-3 border-t border-[#D4AF37]/20"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>

          {/* Right Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-6 rounded-2xl bg-[#1E0409] border border-[#D4AF37]/25 shadow-xl">
                <span className="text-xs uppercase tracking-wider text-[#FAF5EE]/60 font-semibold">
                  Orders Placed
                </span>
                <p className="font-serif-luxury text-3xl font-bold text-[#D4AF37] mt-1">
                  {orders.length}
                </p>
                <Link href="/account/orders" className="text-[11px] text-[#C97A85] hover:underline mt-2 inline-block">
                  View archives →
                </Link>
              </div>

              <div className="p-6 rounded-2xl bg-[#1E0409] border border-[#D4AF37]/25 shadow-xl">
                <span className="text-xs uppercase tracking-wider text-[#FAF5EE]/60 font-semibold">
                  Vanity Desires
                </span>
                <p className="font-serif-luxury text-3xl font-bold text-[#D4AF37] mt-1">
                  {wishlist.length}
                </p>
                <Link href="/wishlist" className="text-[11px] text-[#C97A85] hover:underline mt-2 inline-block">
                  View saved shades →
                </Link>
              </div>

              <div className="p-6 rounded-2xl bg-[#1E0409] border border-[#D4AF37]/25 shadow-xl">
                <span className="text-xs uppercase tracking-wider text-[#FAF5EE]/60 font-semibold">
                  Privilege Tier
                </span>
                <p className="font-serif-luxury text-2xl font-bold text-[#D4AF37] mt-1 flex items-center gap-1.5">
                  <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                  <span>Ambassadrice</span>
                </p>
                <span className="text-[11px] text-[#FAF5EE]/50 block mt-2">
                  Complimentary Shipping Always
                </span>
              </div>
            </div>

            {/* Recent Orders Overview */}
            <div className="p-6 rounded-2xl bg-[#1E0409] border border-[#D4AF37]/25 shadow-xl space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-[#D4AF37]/20">
                <h2 className="font-serif-luxury text-lg font-normal text-[#FAF5EE]">
                  Recent Consignments
                </h2>
                <Link href="/account/orders" className="text-xs text-[#D4AF37] hover:underline font-medium">
                  View All Orders →
                </Link>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-8 text-xs text-[#FAF5EE]/60">
                  <p>You have not placed any orders yet.</p>
                  <Link
                    href="/shop"
                    className="mt-3 inline-block px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] text-[#140205] font-semibold text-xs uppercase tracking-wider shadow-md hover:brightness-110"
                  >
                    Explore Boutique
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-[#D4AF37]/15">
                  {orders.slice(0, 3).map((o) => (
                    <div key={o.id} className="py-3 flex items-center justify-between gap-4 text-xs">
                      <div>
                        <p className="font-mono font-bold text-[#FAF5EE]">{o.orderNumber}</p>
                        <p className="text-[#FAF5EE]/50 text-[11px]">{o.date} • {o.items.length} items</p>
                      </div>
                      <div className="text-right">
                        <span className="font-mono font-semibold text-[#D4AF37] block">
                          ${o.totalAmount.toFixed(2)}
                        </span>
                        <span className="inline-block px-2 py-0.5 rounded text-[10px] bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 font-medium">
                          {o.orderStatus}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Primary Address Preview */}
            <div className="p-6 rounded-2xl bg-[#1E0409] border border-[#D4AF37]/25 shadow-xl space-y-3">
              <div className="flex justify-between items-center pb-2 border-b border-[#D4AF37]/20">
                <h3 className="font-serif-luxury text-base text-[#FAF5EE]">
                  Primary Delivery Residence
                </h3>
                <Link href="/account/addresses" className="text-xs text-[#D4AF37] hover:underline">
                  Manage Addresses →
                </Link>
              </div>
              {currentUser.savedAddresses.length > 0 ? (
                <div className="text-xs text-[#FAF5EE]/70 font-light space-y-1">
                  <p className="font-semibold text-[#FAF5EE]">{currentUser.savedAddresses[0].fullName}</p>
                  <p>{currentUser.savedAddresses[0].addressLine1}</p>
                  {currentUser.savedAddresses[0].addressLine2 && <p>{currentUser.savedAddresses[0].addressLine2}</p>}
                  <p>
                    {currentUser.savedAddresses[0].city}, {currentUser.savedAddresses[0].state}{" "}
                    {currentUser.savedAddresses[0].postalCode}
                  </p>
                  <p>{currentUser.savedAddresses[0].country}</p>
                  <p className="font-mono pt-1 text-[#D4AF37]">{currentUser.savedAddresses[0].phone}</p>
                </div>
              ) : (
                <p className="text-xs text-[#FAF5EE]/60">No saved address yet.</p>
              )}
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
