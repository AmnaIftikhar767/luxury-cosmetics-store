"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { STORE_CONFIG } from "@/data/config";
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck, Tag } from "lucide-react";

export default function CartDrawer() {
  const {
    cart,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    freeShippingProgress,
    shippingFee,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    discountAmount,
    totalAmount,
  } = useStore();

  const [promoInput, setPromoInput] = useState("");
  const [promoMessage, setPromoMessage] = useState<{ text: string; error?: boolean } | null>(null);

  if (!isCartDrawerOpen) return null;

  const threshold = STORE_CONFIG.shipping.freeShippingThreshold;
  const remainingForFreeShip = Math.max(0, threshold - subtotal);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    if (res.success) {
      setPromoMessage({ text: res.message });
      setPromoInput("");
    } else {
      setPromoMessage({ text: res.message, error: true });
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-modal="true" role="dialog">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#160205] text-[#FAF5EE] shadow-2xl flex flex-col justify-between border-l border-[#D4AF37]/35">
          
          {/* Header */}
          <div className="p-6 border-b border-[#D4AF37]/20 bg-[#1C0307] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
              <h2 className="font-serif-luxury text-xl font-normal text-[#FAF5EE]">
                Your Vanity Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsCartDrawerOpen(false)}
              className="p-1.5 rounded-full text-[#FAF5EE]/60 hover:text-[#D4AF37] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Complimentary Shipping Progress Banner */}
          <div className="px-6 py-3 bg-[#220409] text-[#FAF5EE] text-xs border-b border-[#D4AF37]/20">
            <div className="flex justify-between items-center mb-1.5">
              <span className="font-light">
                {subtotal >= threshold ? (
                  <span className="text-[#D4AF37] font-semibold">Complimentary Shipping Unlocked!</span>
                ) : (
                  <span>
                    Add <strong className="text-[#D4AF37]">${remainingForFreeShip.toFixed(2)}</strong> for free shipping
                  </span>
                )}
              </span>
              <span className="font-mono text-[11px] text-[#D4AF37]">{Math.round(freeShippingProgress)}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#3B0813] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] transition-all duration-300"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#3B0813] flex items-center justify-center text-[#D4AF37]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <p className="font-serif-luxury text-lg text-[#FAF5EE]">Your bag is currently empty</p>
                <p className="text-xs text-[#FAF5EE]/60 mt-1 max-w-xs mx-auto">
                  Discover our velvet lipsticks, high-gloss lacquers, and collector palettes.
                </p>
                <button
                  type="button"
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="mt-6 inline-block px-7 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#140205] text-xs uppercase tracking-wider font-semibold"
                >
                  Explore Collections
                </button>
              </div>
            ) : (
              cart.map((item) => {
                const itemPrice = item.product.basePrice + (item.selectedVariant.priceDelta || 0);
                return (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-[#220409] border border-[#D4AF37]/25 flex gap-3.5 shadow-md"
                  >
                    {/* Item Thumbnail */}
                    <div className="w-18 h-22 rounded-lg overflow-hidden bg-[#140205] flex-shrink-0 border border-[#D4AF37]/20">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.selectedVariant.swatchImageUrl || item.product.featuredImage}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-1">
                          <Link
                            href={`/product/${item.product.slug}`}
                            onClick={() => setIsCartDrawerOpen(false)}
                            className="font-serif-luxury text-sm font-medium text-[#FAF5EE] hover:text-[#D4AF37] line-clamp-1"
                          >
                            {item.product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            className="text-[#FAF5EE]/40 hover:text-red-400 transition-colors p-1"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Shade Swatch Label */}
                        <div className="flex items-center gap-1.5 mt-1 text-xs text-[#FAF5EE]/70">
                          <span
                            className="w-3 h-3 rounded-full border border-black/40"
                            style={{ backgroundColor: item.selectedVariant.shadeHex || "#D4AF37" }}
                          />
                          <span className="truncate max-w-[150px]">{item.selectedVariant.name}</span>
                        </div>
                      </div>

                      {/* Quantity & Item Subtotal */}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-[#D4AF37]/30 rounded-full px-2 py-0.5 bg-[#140205] text-xs">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-[#FAF5EE]/60 hover:text-[#D4AF37]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 font-mono text-[#D4AF37]">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-[#FAF5EE]/60 hover:text-[#D4AF37]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-serif-luxury font-medium text-sm text-[#D4AF37]">
                          ${(itemPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Totals & Checkout */}
          {cart.length > 0 && (
            <div className="p-6 bg-[#1C0307] border-t border-[#D4AF37]/25 space-y-4">
              {/* Promo Code Input */}
              <div className="space-y-1.5">
                {appliedPromo ? (
                  <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#3B0813] text-xs text-[#D4AF37] border border-[#D4AF37]/30">
                    <span className="flex items-center gap-1 font-mono font-semibold">
                      <Tag className="w-3 h-3" /> {appliedPromo} (-${discountAmount.toFixed(2)})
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
                      placeholder="Promo code (e.g. GOLDEN15)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      className="flex-1 px-3 py-2 bg-[#140205] border border-[#D4AF37]/30 rounded-lg text-xs uppercase font-mono text-[#FAF5EE] focus:outline-none focus:border-[#D4AF37]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#3B0813] hover:bg-[#5A121E] text-xs font-semibold text-[#D4AF37] border border-[#D4AF37]/30"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {promoMessage && (
                  <p className={`text-[11px] ${promoMessage.error ? "text-red-400" : "text-[#D4AF37]"}`}>
                    {promoMessage.text}
                  </p>
                )}
              </div>

              {/* Subtotal breakdown */}
              <div className="space-y-1.5 text-xs text-[#FAF5EE]/70">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="font-mono text-[#FAF5EE]">${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Privilege Discount</span>
                    <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Haute Delivery</span>
                  <span className="font-mono">
                    {shippingFee === 0 ? "Complimentary" : `$${shippingFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between font-serif-luxury text-base font-semibold text-[#D4AF37] pt-2 border-t border-[#D4AF37]/20">
                  <span>Estimated Total</span>
                  <span className="font-mono">${totalAmount.toFixed(2)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <Link
                  href="/checkout"
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="w-full py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#140205] text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 shadow-2xl hover:brightness-110 transition-all"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/cart"
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="w-full py-2.5 rounded-full border border-[#D4AF37]/30 hover:bg-white/5 text-center text-xs font-medium uppercase tracking-wider text-[#FAF5EE]/80 block transition-colors"
                >
                  View Full Vanity Bag
                </Link>
              </div>

              {/* Safe Boundary Notice */}
              <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#FAF5EE]/50">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Encrypted 256-Bit Checkout Gateway Boundary</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
