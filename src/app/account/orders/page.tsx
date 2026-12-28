"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { Package, Truck, ArrowLeft, ExternalLink, Calendar, MapPin } from "lucide-react";

export default function AccountOrdersPage() {
  const { orders } = useStore();

  return (
    <div className="min-h-screen bg-[#140205] text-[#FAF5EE] pb-24 selection:bg-[#D4AF37] selection:text-[#140205]">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#1C0307] to-[#140205] text-[#FAF5EE] py-14 px-4 border-b border-[#D4AF37]/20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Link
            href="/account"
            className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] hover:underline uppercase tracking-wider font-mono mb-3"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Dashboard</span>
          </Link>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-normal text-[#FAF5EE]">
            Consignment Archives &amp; Order History
          </h1>
          <p className="text-xs text-[#FAF5EE]/75 font-light mt-1">
            Review delivery milestones, itemized receipts, and carrier tracking dispatches.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {orders.length === 0 ? (
          <div className="p-12 text-center bg-[#1E0409] rounded-2xl border border-[#D4AF37]/25 shadow-xl">
            <Package className="w-12 h-12 text-[#FAF5EE]/30 mx-auto mb-3" />
            <h2 className="font-serif-luxury text-xl text-[#FAF5EE]">No Orders in Archive</h2>
            <p className="text-xs text-[#FAF5EE]/60 mt-1">
              Your previous acquisitions will appear here with live tracking updates.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-block px-7 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] text-[#140205] text-xs uppercase tracking-wider font-semibold shadow-md hover:brightness-110 transition-all"
            >
              Shop Boutique
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-[#1E0409] rounded-2xl border border-[#D4AF37]/25 shadow-xl p-6 sm:p-8 space-y-6"
              >
                {/* Header row */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-[#D4AF37]/20 gap-2">
                  <div>
                    <span className="text-xs text-[#FAF5EE]/50 font-mono block">Order Reference:</span>
                    <h3 className="font-mono text-base font-bold text-[#FAF5EE]">{order.orderNumber}</h3>
                    <div className="flex items-center gap-3 text-xs text-[#FAF5EE]/60 mt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>{order.date}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 font-mono">
                        <Truck className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Tracking: {order.trackingNumber || "Pending Dispatch"}</span>
                      </span>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950/80 text-emerald-400 border border-emerald-500/30 inline-block mb-1">
                      {order.orderStatus}
                    </span>
                    <p className="font-serif-luxury text-lg font-bold text-[#D4AF37]">
                      ${order.totalAmount.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Items */}
                <div className="divide-y divide-[#D4AF37]/15">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="py-3 flex items-center justify-between gap-4 text-xs">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-14 rounded overflow-hidden bg-[#140205] border border-[#D4AF37]/20 flex-shrink-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={item.image} alt={item.productName} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-medium text-[#FAF5EE]">{item.productName}</p>
                          <p className="text-[#FAF5EE]/60 font-mono text-[11px]">{item.variantName}</p>
                          <p className="text-[#FAF5EE]/40 text-[10px]">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="font-mono font-medium text-[#D4AF37]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer Link to receipt */}
                <div className="pt-4 border-t border-[#D4AF37]/20 flex justify-between items-center text-xs">
                  <div className="flex items-center gap-1 text-[#FAF5EE]/60">
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Delivered to: {order.shippingAddress.city}, {order.shippingAddress.state}</span>
                  </div>
                  <Link
                    href={`/order-confirmation/${order.id}`}
                    className="text-[#D4AF37] hover:underline flex items-center gap-1 font-semibold"
                  >
                    <span>View Keepsake Invoice</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
