"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { STORE_CONFIG } from "@/data/config";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Tag,
  Truck,
  Sparkles,
} from "lucide-react";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    freeShippingProgress,
    shippingFee,
    discountAmount,
    taxAmount,
    totalAmount,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
  } = useStore();

  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState<{ text: string; error?: boolean } | null>(null);

  const threshold = STORE_CONFIG.shipping.freeShippingThreshold;
  const remainingForFreeShip = Math.max(0, threshold - subtotal);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    if (res.success) {
      setPromoFeedback({ text: res.message });
      setPromoInput("");
    } else {
      setPromoFeedback({ text: res.message, error: true });
    }
  };

  return (
    <div className="min-h-screen bg-[#140205] text-[#FAF5EE] pb-24 selection:bg-[#D4AF37] selection:text-[#140205]">
      {/* Editorial Header */}
      <section className="bg-gradient-to-b from-[#1C0307] to-[#140205] text-[#FAF5EE] py-14 px-4 border-b border-[#D4AF37]/20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E0409] border border-[#D4AF37]/30 text-xs text-[#D4AF37] mb-3">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="uppercase tracking-widest font-medium">Your Vanity Bag</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#FAF5EE]">
            Curated Consignment
          </h1>
          <p className="text-sm text-[#FAF5EE]/75 mt-2 max-w-lg mx-auto font-light">
            Review your selected shades and bespoke formulations before proceeding to secure atelier delivery.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {cart.length === 0 ? (
          <div className="text-center py-24 bg-[#1E0409] rounded-2xl border border-[#D4AF37]/25 shadow-xl max-w-xl mx-auto p-8">
            <div className="w-16 h-16 rounded-full bg-[#2D0710] text-[#D4AF37] border border-[#D4AF37]/30 flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="font-serif-luxury text-2xl text-[#FAF5EE]">Your Vanity Bag is Empty</h2>
            <p className="text-sm text-[#FAF5EE]/70 mt-2 font-light leading-relaxed">
              Explore our boutique to select lipsticks, mineral kajals, and silky foundations.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] text-[#140205] text-xs uppercase tracking-widest font-semibold shadow-md hover:brightness-110 transition-all"
            >
              <span>Explore Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            
            {/* Left: Cart Items List */}
            <div className="lg:col-span-2 space-y-4">
              {/* Shipping Progress */}
              <div className="p-4 rounded-xl bg-[#1E0409] text-[#FAF5EE] border border-[#D4AF37]/30 shadow-md">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#D4AF37]" />
                    {subtotal >= threshold ? (
                      <span className="text-[#D4AF37] font-semibold">Complimentary Delivery Qualified!</span>
                    ) : (
                      <span>
                        Add <strong className="text-[#D4AF37]">${remainingForFreeShip.toFixed(2)}</strong> more for Complimentary Delivery
                      </span>
                    )}
                  </span>
                  <span className="font-mono text-[#D4AF37]">{Math.round(freeShippingProgress)}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#140205] rounded-full overflow-hidden border border-[#D4AF37]/20">
                  <div
                    className="h-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] transition-all duration-300"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Items Card List */}
              <div className="bg-[#1E0409] rounded-2xl border border-[#D4AF37]/20 overflow-hidden shadow-xl divide-y divide-[#D4AF37]/15">
                {cart.map((item) => {
                  const itemPrice = item.product.basePrice + (item.selectedVariant.priceDelta || 0);
                  return (
                    <div key={item.id} className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-[#26050C]/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-24 rounded-xl overflow-hidden bg-[#140205] flex-shrink-0 border border-[#D4AF37]/20">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.selectedVariant.swatchImageUrl || item.product.featuredImage}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-[#D4AF37] font-semibold">
                            {item.product.categoryName}
                          </span>
                          <Link
                            href={`/product/${item.product.slug}`}
                            className="block font-serif-luxury text-base font-medium text-[#FAF5EE] hover:text-[#D4AF37] transition-colors"
                          >
                            {item.product.name}
                          </Link>

                          <div className="flex items-center gap-2 mt-1 text-xs text-[#FAF5EE]/70">
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-white/20"
                              style={{ backgroundColor: item.selectedVariant.shadeHex || "#D4AF37" }}
                            />
                            <span>{item.selectedVariant.name}</span>
                            <span>•</span>
                            <span className="text-[#D4AF37]">${itemPrice.toFixed(2)} each</span>
                          </div>
                        </div>
                      </div>

                      {/* Quantity & Item Subtotal */}
                      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                        <div className="flex items-center border border-[#D4AF37]/30 rounded-full px-3 py-1 bg-[#140205]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-1 text-[#FAF5EE]/70 hover:text-[#D4AF37] font-semibold text-xs"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 font-mono text-xs text-[#FAF5EE]">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-1 text-[#FAF5EE]/70 hover:text-[#D4AF37] font-semibold text-xs"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-serif-luxury text-base font-semibold text-[#D4AF37] w-20 text-right">
                          ${(itemPrice * item.quantity).toFixed(2)}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="text-[#FAF5EE]/40 hover:text-red-400 transition-colors p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-between items-center pt-2">
                <Link href="/shop" className="text-xs text-[#D4AF37] hover:underline font-medium">
                  ← Continue Exploring Catalogue
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs text-[#FAF5EE]/60 hover:text-red-400 transition-colors"
                >
                  Clear Entire Bag
                </button>
              </div>
            </div>

            {/* Right: Order Summary Sidebar */}
            <div className="p-6 rounded-2xl bg-[#1E0409] border border-[#D4AF37]/30 shadow-xl space-y-6">
              <h2 className="font-serif-luxury text-xl font-normal text-[#FAF5EE] pb-3 border-b border-[#D4AF37]/20">
                Consignment Summary
              </h2>

              {/* Promo Code Box */}
              <div>
                <label className="text-xs uppercase tracking-wider font-semibold text-[#D4AF37] block mb-2">
                  Promotional Voucher
                </label>
                {appliedPromo ? (
                  <div className="flex items-center justify-between p-3 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-xs text-[#D4AF37]">
                    <span className="flex items-center gap-1 font-mono font-bold">
                      <Tag className="w-3.5 h-3.5" /> {appliedPromo} (-${discountAmount.toFixed(2)})
                    </span>
                    <button
                      type="button"
                      onClick={removePromoCode}
                      className="text-xs text-red-400 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Code (Try GOLDEN15)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      className="flex-1 px-3 py-2 bg-[#140205] border border-[#D4AF37]/30 rounded-lg text-xs uppercase font-mono text-[#FAF5EE] placeholder-[#FAF5EE]/40 focus:outline-none focus:border-[#D4AF37]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#2D0710] hover:bg-[#3D0A16] border border-[#D4AF37]/30 text-xs font-semibold text-[#D4AF37]"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {promoFeedback && (
                  <p className={`text-[11px] mt-1.5 ${promoFeedback.error ? "text-red-400" : "text-emerald-400"}`}>
                    {promoFeedback.text}
                  </p>
                )}
              </div>

              {/* Breakdown */}
              <div className="space-y-3 text-xs text-[#FAF5EE]/80 border-t border-b border-[#D4AF37]/20 py-4">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="font-mono text-[#FAF5EE] font-medium">${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Privilege Discount</span>
                    <span className="font-mono font-medium">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Haute Delivery (Est.)</span>
                  <span className="font-mono text-[#FAF5EE] font-medium">
                    {shippingFee === 0 ? "Complimentary" : `$${shippingFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Sales Tax (8.25%)</span>
                  <span className="font-mono text-[#FAF5EE] font-medium">${taxAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-serif-luxury text-xl font-semibold text-[#D4AF37] pt-3 border-t border-[#D4AF37]/20">
                  <span>Total Due</span>
                  <span className="font-mono">${totalAmount.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Link */}
              <Link
                href="/checkout"
                className="w-full py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] text-[#140205] text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl hover:brightness-110 transition-all"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Guarantees */}
              <div className="text-[11px] text-[#FAF5EE]/50 space-y-1 pt-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>256-Bit SSL Encrypted Provider Boundary</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Complimentary Signature Gift Packaging Included</span>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
