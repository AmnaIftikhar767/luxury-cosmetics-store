"use client";

import React, { useEffect, Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import confetti from "canvas-confetti";
import {
  CheckCircle2,
  Package,
  Truck,
  MapPin,
  Calendar,
  Printer,
  Sparkles,
  ArrowRight,
} from "lucide-react";

function OrderConfirmationContent() {
  const params = useParams();
  const orderId = params?.orderId as string;
  const { orders } = useStore();

  const order = orders.find((o) => o.id === orderId) || orders[0];

  // Trigger celebration confetti
  useEffect(() => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#D4AF37", "#4A0E17", "#C97A85", "#FAF7F2"],
      });
    } catch {}
  }, []);

  return (
    <div className="min-h-screen bg-[#140205] text-[#FAF5EE] pb-24 selection:bg-[#D4AF37] selection:text-[#140205]">
      {/* Top Banner */}
      <section className="bg-gradient-to-b from-[#1C0307] to-[#140205] text-[#FAF5EE] py-16 px-4 border-b border-[#D4AF37]/20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/15 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="w-16 h-16 rounded-full bg-[#1E0409] border-2 border-[#D4AF37] flex items-center justify-center mx-auto mb-4 text-[#D4AF37] shadow-xl animate-bounce">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
            Consignment Confirmed
          </span>

          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#FAF5EE] mt-1">
            Thank You, {order ? order.customerName : "Chère Patrone"}
          </h1>

          <p className="text-sm text-[#FAF5EE]/75 mt-3 max-w-lg mx-auto font-light leading-relaxed">
            Your creation has been reserved at our atelier. Our craftsmen are preparing your velvet gift box and hand-stamped wax seal.
          </p>

          <div className="mt-6 inline-flex flex-wrap justify-center items-center gap-3 px-5 py-2.5 rounded-full bg-[#1E0409]/90 border border-[#D4AF37]/40 text-xs font-mono text-[#D4AF37]">
            <span>Order Reference: {order ? order.orderNumber : "ELX-849201"}</span>
            <span>•</span>
            <span>Dispatch Tracking: {order ? order.trackingNumber : "TRK84920199"}</span>
          </div>
        </div>
      </section>

      {/* Main Order Details Card */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="bg-[#1E0409] rounded-2xl border border-[#D4AF37]/25 shadow-2xl p-6 sm:p-10 space-y-8">
          
          {/* Dispatch Status Stepper */}
          <div>
            <h3 className="font-serif-luxury text-lg text-[#FAF5EE] mb-4">
              Consignment Progress
            </h3>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-3 rounded-xl bg-[#2D0710] border border-[#D4AF37]/40 text-[#FAF5EE]">
                <Package className="w-5 h-5 mx-auto mb-1 text-[#D4AF37]" />
                <span className="font-semibold block text-[#D4AF37]">Confirmed</span>
                <span className="text-[10px] text-[#FAF5EE]/60">Atelier Allocation</span>
              </div>
              <div className="p-3 rounded-xl bg-[#140205] border border-[#D4AF37]/20 text-[#FAF5EE]/70">
                <Sparkles className="w-5 h-5 mx-auto mb-1 text-[#D4AF37]" />
                <span className="font-semibold block text-[#FAF5EE]">Hand Assembly</span>
                <span className="text-[10px] text-[#FAF5EE]/50">Ribbon Packaging</span>
              </div>
              <div className="p-3 rounded-xl bg-[#140205] border border-[#D4AF37]/20 text-[#FAF5EE]/70">
                <Truck className="w-5 h-5 mx-auto mb-1 text-[#FAF5EE]/50" />
                <span className="font-semibold block text-[#FAF5EE]">In Transit</span>
                <span className="text-[10px] text-[#FAF5EE]/50">Courier Dispatch</span>
              </div>
            </div>
          </div>

          {/* Delivery & Billing Summary */}
          {order && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#D4AF37]/20 text-xs text-[#FAF5EE]/80">
              <div className="p-4 rounded-xl bg-[#140205] border border-[#D4AF37]/20">
                <div className="flex items-center gap-1.5 font-semibold text-[#D4AF37] uppercase tracking-wider mb-2">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" />
                  <span>Destination Consignment</span>
                </div>
                <p className="font-medium text-[#FAF5EE]">{order.shippingAddress.fullName}</p>
                <p>{order.shippingAddress.addressLine1}</p>
                {order.shippingAddress.addressLine2 && <p>{order.shippingAddress.addressLine2}</p>}
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}
                </p>
                <p>{order.shippingAddress.country}</p>
              </div>

              <div className="p-4 rounded-xl bg-[#140205] border border-[#D4AF37]/20">
                <div className="flex items-center gap-1.5 font-semibold text-[#D4AF37] uppercase tracking-wider mb-2">
                  <Calendar className="w-4 h-4 text-[#D4AF37]" />
                  <span>Payment &amp; Dispatch Details</span>
                </div>
                <p>Date: {order.date}</p>
                <p>Method: {order.paymentMethod.replace("_boundary", " Gateway").toUpperCase()}</p>
                <p className="text-emerald-400 font-medium">Status: Authorized (Sandbox Mode)</p>
                <p className="text-[#FAF5EE]/50 mt-2 font-mono">Consignment Ref: {order.id}</p>
              </div>
            </div>
          )}

          {/* Itemized Products */}
          {order && (
            <div className="pt-4 border-t border-[#D4AF37]/20">
              <h3 className="font-serif-luxury text-base text-[#FAF5EE] mb-4">
                Formulations in Package
              </h3>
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

              {/* Totals */}
              <div className="mt-4 pt-4 border-t border-[#D4AF37]/20 space-y-1.5 text-xs text-[#FAF5EE]/80">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-mono text-[#FAF5EE]">${order.subtotal.toFixed(2)}</span>
                </div>
                {order.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Privilege Discount:</span>
                    <span className="font-mono">-${order.discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Haute Delivery:</span>
                  <span className="font-mono text-[#FAF5EE]">
                    {order.shippingFee === 0 ? "Complimentary" : `$${order.shippingFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Sales Tax:</span>
                  <span className="font-mono text-[#FAF5EE]">${order.taxAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-serif-luxury text-base font-bold text-[#D4AF37] pt-2 border-t border-[#D4AF37]/20">
                  <span>Total Paid:</span>
                  <span className="font-mono">${order.totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="pt-6 border-t border-[#D4AF37]/20 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-5 py-2.5 rounded-full border border-[#D4AF37]/30 hover:bg-[#2D0710] text-xs font-semibold text-[#D4AF37] flex items-center gap-2 transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Print Keepsake Receipt</span>
            </button>

            <Link
              href="/shop"
              className="px-8 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] text-[#140205] text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-md hover:brightness-110 transition-all"
            >
              <span>Return to Boutique</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#140205] flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-[#D4AF37] border-t-transparent animate-spin" /></div>}>
      <OrderConfirmationContent />
    </Suspense>
  );
}
