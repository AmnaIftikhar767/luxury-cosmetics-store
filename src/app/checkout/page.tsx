"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { STORE_CONFIG } from "@/data/config";
import { Address } from "@/types";
import {
  ShieldCheck,
  CreditCard,
  Lock,
  ArrowRight,
  AlertCircle,
  HelpCircle,
} from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    subtotal,
    discountAmount,
    taxAmount,
    shippingFee,
    currentUser,
    createOrder,
    addToast,
  } = useStore();

  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Shipping, 2: Delivery, 3: Payment
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Contact Info
  const [email, setEmail] = useState(currentUser?.email || "");
  const [subscribeNewsletter, setSubscribeNewsletter] = useState(true);

  // Shipping Address Form
  const defaultAddr = currentUser?.savedAddresses[0];
  const [shippingAddress, setShippingAddress] = useState<Address>({
    fullName: defaultAddr?.fullName || currentUser?.name || "",
    addressLine1: defaultAddr?.addressLine1 || "",
    addressLine2: defaultAddr?.addressLine2 || "",
    city: defaultAddr?.city || "",
    state: defaultAddr?.state || "",
    postalCode: defaultAddr?.postalCode || "",
    country: defaultAddr?.country || "United States",
    phone: defaultAddr?.phone || "",
  });

  // Shipping Method
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");

  // Payment Method Provider Boundary
  const [paymentProvider, setPaymentProvider] = useState<
    "card_boundary" | "paypal_boundary" | "apple_pay_boundary"
  >("card_boundary");

  // Mock Card Form Data (for boundary simulation)
  const [cardData, setCardData] = useState({
    cardNumber: "4242 •••• •••• 4242",
    cardHolder: shippingAddress.fullName || "Maison Patron",
    expiry: "12/28",
    cvc: "888",
  });

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#140205] text-[#FAF5EE] flex items-center justify-center p-4">
        <div className="text-center p-8 bg-[#1E0409] rounded-2xl border border-[#D4AF37]/30 max-w-md w-full shadow-2xl">
          <h2 className="font-serif-luxury text-2xl text-[#FAF5EE]">No Items to Checkout</h2>
          <p className="text-xs text-[#FAF5EE]/70 mt-2 font-light">
            Your vanity bag has no active items. Please select a cosmetic creation before checking out.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-block px-7 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] text-[#140205] text-xs uppercase tracking-wider font-semibold shadow-md hover:brightness-110 transition-all"
          >
            Explore Formulations
          </Link>
        </div>
      </div>
    );
  }

  // Calculate final dynamic shipping
  const dynamicShippingFee =
    shippingMethod === "express"
      ? STORE_CONFIG.shipping.expressShippingFee
      : shippingFee;

  const finalTotal = subtotal - discountAmount + dynamicShippingFee + taxAmount;

  // Validation
  const validateStep1 = () => {
    if (!email.trim() || !email.includes("@")) {
      setErrorMessage("Please supply a valid contact email address.");
      return false;
    }
    if (!shippingAddress.fullName.trim()) {
      setErrorMessage("Full recipient name is required.");
      return false;
    }
    if (!shippingAddress.addressLine1.trim()) {
      setErrorMessage("Shipping street address is required.");
      return false;
    }
    if (!shippingAddress.city.trim() || !shippingAddress.postalCode.trim()) {
      setErrorMessage("City and postal code are required.");
      return false;
    }
    setErrorMessage(null);
    return true;
  };

  const handleNextToDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const handleFinalOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    // Simulate server-side inventory verification and authorization gateway boundary
    setTimeout(() => {
      try {
        const newOrder = createOrder({
          customerName: shippingAddress.fullName,
          customerEmail: email,
          shippingAddress,
          billingAddress: shippingAddress,
          subtotal,
          shippingFee: dynamicShippingFee,
          discountAmount,
          taxAmount,
          totalAmount: finalTotal,
          paymentMethod: paymentProvider,
          paymentStatus: "authorized_mock",
        });

        setIsSubmitting(false);
        addToast("Consignment Authorized", `Order ${newOrder.orderNumber} confirmed.`, "success");
        router.push(`/order-confirmation/${newOrder.id}`);
      } catch (err: any) {
        setIsSubmitting(false);
        setErrorMessage("An unexpected order processing error occurred. Please try again.");
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#140205] text-[#FAF5EE] pb-24 selection:bg-[#D4AF37] selection:text-[#140205]">
      {/* Editorial Header */}
      <div className="bg-[#1C0307] text-[#FAF5EE] py-8 px-4 border-b border-[#D4AF37]/20 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto flex items-center justify-between relative z-10">
          <Link href="/cart" className="text-xs text-[#D4AF37] hover:underline uppercase tracking-wider font-mono">
            ← Return to Bag
          </Link>
          <span className="font-serif-luxury text-xl tracking-widest text-[#FAF5EE] uppercase">
            Maison Checkout
          </span>
          <div className="flex items-center gap-1.5 text-[11px] text-[#FAF5EE]/70">
            <Lock className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>256-Bit Encrypted</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Step Indicator Progress */}
        <div className="max-w-xl mx-auto mb-10 flex items-center justify-between text-xs font-semibold uppercase tracking-wider">
          <div className={`flex items-center gap-2 ${step >= 1 ? "text-[#D4AF37]" : "text-[#FAF5EE]/40"}`}>
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono ${
                step >= 1 ? "bg-[#D4AF37] text-[#140205]" : "bg-[#2D0710] text-[#FAF5EE]/50"
              }`}
            >
              1
            </span>
            <span>Destination</span>
          </div>
          <div className="w-12 h-0.5 bg-[#D4AF37]/30" />
          <div className={`flex items-center gap-2 ${step >= 2 ? "text-[#D4AF37]" : "text-[#FAF5EE]/40"}`}>
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono ${
                step >= 2 ? "bg-[#D4AF37] text-[#140205]" : "bg-[#2D0710] text-[#FAF5EE]/50"
              }`}
            >
              2
            </span>
            <span>Delivery Method</span>
          </div>
          <div className="w-12 h-0.5 bg-[#D4AF37]/30" />
          <div className={`flex items-center gap-2 ${step === 3 ? "text-[#D4AF37]" : "text-[#FAF5EE]/40"}`}>
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono ${
                step === 3 ? "bg-[#D4AF37] text-[#140205]" : "bg-[#2D0710] text-[#FAF5EE]/50"
              }`}
            >
              3
            </span>
            <span>Payment Boundary</span>
          </div>
        </div>

        {/* Error Alert if any */}
        {errorMessage && (
          <div className="max-w-4xl mx-auto mb-6 p-4 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* Left 2 Cols: Form Steps */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* STEP 1: DESTINATION & CONTACT */}
            {step === 1 && (
              <form onSubmit={handleNextToDelivery} className="p-6 sm:p-8 rounded-2xl bg-[#1E0409] border border-[#D4AF37]/25 shadow-xl space-y-6">
                <div>
                  <h2 className="font-serif-luxury text-xl font-normal text-[#FAF5EE]">
                    Patron Contact &amp; Shipping Destination
                  </h2>
                  <p className="text-xs text-[#FAF5EE]/70 font-light mt-0.5">
                    We will dispatch order updates and discreet tracking dispatch notifications here.
                  </p>
                </div>

                {/* Email */}
                <div>
                  <label className="text-xs uppercase tracking-wider font-semibold text-[#D4AF37] block mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. client@example.com"
                    className="w-full px-4 py-2.5 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-sm text-[#FAF5EE] placeholder-[#FAF5EE]/30 focus:outline-none focus:border-[#D4AF37]"
                  />
                  <label className="flex items-center gap-2 mt-2 text-xs text-[#FAF5EE]/70 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={subscribeNewsletter}
                      onChange={(e) => setSubscribeNewsletter(e.target.checked)}
                      className="w-4 h-4 accent-[#D4AF37] rounded"
                    />
                    <span>Receive private salon invitation &amp; seasonal preview correspondence</span>
                  </label>
                </div>

                {/* Address Fields */}
                <div className="space-y-4 pt-4 border-t border-[#D4AF37]/20">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-[#D4AF37]">
                    Delivery Address
                  </h3>

                  <div>
                    <label className="text-xs text-[#FAF5EE]/70 block mb-1">Full Recipient Name *</label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.fullName}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, fullName: e.target.value })}
                      placeholder="e.g. Madame Eleanor Vance"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-sm text-[#FAF5EE] placeholder-[#FAF5EE]/30 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-[#FAF5EE]/70 block mb-1">Street Address *</label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.addressLine1}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, addressLine1: e.target.value })}
                      placeholder="e.g. 740 Park Avenue"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-sm text-[#FAF5EE] placeholder-[#FAF5EE]/30 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-[#FAF5EE]/70 block mb-1">Apartment, Suite, Unit (Optional)</label>
                    <input
                      type="text"
                      value={shippingAddress.addressLine2 || ""}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, addressLine2: e.target.value })}
                      placeholder="e.g. Penthouse 14B"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-sm text-[#FAF5EE] placeholder-[#FAF5EE]/30 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="text-xs text-[#FAF5EE]/70 block mb-1">City *</label>
                      <input
                        type="text"
                        required
                        value={shippingAddress.city}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                        placeholder="New York"
                        className="w-full px-4 py-2.5 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-sm text-[#FAF5EE] placeholder-[#FAF5EE]/30 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[#FAF5EE]/70 block mb-1">State / Province *</label>
                      <input
                        type="text"
                        required
                        value={shippingAddress.state}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                        placeholder="NY"
                        className="w-full px-4 py-2.5 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-sm text-[#FAF5EE] placeholder-[#FAF5EE]/30 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[#FAF5EE]/70 block mb-1">Postal Code *</label>
                      <input
                        type="text"
                        required
                        value={shippingAddress.postalCode}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })}
                        placeholder="10021"
                        className="w-full px-4 py-2.5 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-sm text-[#FAF5EE] placeholder-[#FAF5EE]/30 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-[#FAF5EE]/70 block mb-1">Country</label>
                      <select
                        value={shippingAddress.country}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-sm text-[#FAF5EE] focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option value="United States">United States</option>
                        <option value="Canada">Canada</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="France">France</option>
                        <option value="Germany">Germany</option>
                        <option value="Switzerland">Switzerland</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs text-[#FAF5EE]/70 block mb-1">Contact Phone</label>
                      <input
                        type="tel"
                        value={shippingAddress.phone}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, phone: e.target.value })}
                        placeholder="+1 (212) 555-0199"
                        className="w-full px-4 py-2.5 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-sm text-[#FAF5EE] placeholder-[#FAF5EE]/30 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="submit"
                    className="px-8 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] text-[#140205] text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-lg hover:brightness-110 transition-all"
                  >
                    <span>Proceed to Delivery Tier</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {/* STEP 2: SHIPPING METHOD */}
            {step === 2 && (
              <form onSubmit={handleNextToPayment} className="p-6 sm:p-8 rounded-2xl bg-[#1E0409] border border-[#D4AF37]/25 shadow-xl space-y-6">
                <div>
                  <h2 className="font-serif-luxury text-xl font-normal text-[#FAF5EE]">
                    Select Delivery Speed
                  </h2>
                  <p className="text-xs text-[#FAF5EE]/70 font-light mt-0.5">
                    Shipping to: {shippingAddress.fullName}, {shippingAddress.addressLine1}, {shippingAddress.city}
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Standard */}
                  <label
                    className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                      shippingMethod === "standard"
                        ? "border-[#D4AF37] bg-[#2D0710] ring-1 ring-[#D4AF37]"
                        : "border-[#D4AF37]/20 bg-[#140205] hover:bg-[#26050C]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping_tier"
                        checked={shippingMethod === "standard"}
                        onChange={() => setShippingMethod("standard")}
                        className="w-4 h-4 accent-[#D4AF37]"
                      />
                      <div>
                        <p className="font-serif-luxury font-medium text-sm text-[#FAF5EE]">
                          Maison Standard Courier
                        </p>
                        <p className="text-xs text-[#FAF5EE]/60 font-light">
                          {STORE_CONFIG.shipping.estimatedStandardDays} • Velvet ribbon presentation
                        </p>
                      </div>
                    </div>
                    <span className="font-mono font-semibold text-xs text-[#D4AF37]">
                      {shippingFee === 0 ? "Complimentary" : `$${STORE_CONFIG.shipping.standardShippingFee.toFixed(2)}`}
                    </span>
                  </label>

                  {/* Express */}
                  <label
                    className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                      shippingMethod === "express"
                        ? "border-[#D4AF37] bg-[#2D0710] ring-1 ring-[#D4AF37]"
                        : "border-[#D4AF37]/20 bg-[#140205] hover:bg-[#26050C]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping_tier"
                        checked={shippingMethod === "express"}
                        onChange={() => setShippingMethod("express")}
                        className="w-4 h-4 accent-[#D4AF37]"
                      />
                      <div>
                        <p className="font-serif-luxury font-medium text-sm text-[#FAF5EE]">
                          Atelier Express Priority Overnight
                        </p>
                        <p className="text-xs text-[#FAF5EE]/60 font-light">
                          {STORE_CONFIG.shipping.estimatedExpressDays} • Priority hand assembly
                        </p>
                      </div>
                    </div>
                    <span className="font-mono font-semibold text-xs text-[#D4AF37]">
                      ${STORE_CONFIG.shipping.expressShippingFee.toFixed(2)}
                    </span>
                  </label>
                </div>

                <div className="pt-4 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs text-[#D4AF37] hover:underline"
                  >
                    ← Edit Destination
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] text-[#140205] text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-lg hover:brightness-110 transition-all"
                  >
                    <span>Proceed to Payment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {/* STEP 3: PAYMENT BOUNDARY */}
            {step === 3 && (
              <form onSubmit={handleFinalOrderSubmit} className="p-6 sm:p-8 rounded-2xl bg-[#1E0409] border border-[#D4AF37]/25 shadow-xl space-y-6">
                <div>
                  <h2 className="font-serif-luxury text-xl font-normal text-[#FAF5EE]">
                    Payment Provider Integration Boundary
                  </h2>
                  <p className="text-xs text-[#FAF5EE]/70 font-light mt-0.5">
                    Safe testing sandbox boundary active. No real credit card charges will occur.
                  </p>
                </div>

                {/* Explicit Provider Boundary Banner */}
                <div className="p-4 rounded-xl bg-[#2D0710] border border-[#D4AF37]/30 text-xs flex gap-3 text-[#FAF5EE]">
                  <HelpCircle className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-[#D4AF37] mb-0.5">
                      Production Merchant Gateway Boundary
                    </h4>
                    <p className="leading-relaxed text-[#FAF5EE]/80">
                      {STORE_CONFIG.payments.mockModeNotice} To integrate live production processing, connect Stripe Webhooks &amp; Keys in your environment.
                    </p>
                  </div>
                </div>

                {/* Provider Options */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentProvider("card_boundary")}
                    className={`p-3.5 rounded-xl border flex flex-col items-center text-center transition-all ${
                      paymentProvider === "card_boundary"
                        ? "border-[#D4AF37] bg-[#2D0710] ring-1 ring-[#D4AF37]"
                        : "border-[#D4AF37]/20 bg-[#140205] hover:bg-[#26050C]"
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-[#D4AF37] mb-1.5" />
                    <span className="text-xs font-semibold text-[#FAF5EE]">Credit Card</span>
                    <span className="text-[10px] text-[#FAF5EE]/50 font-mono">Sandbox Token</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentProvider("paypal_boundary")}
                    className={`p-3.5 rounded-xl border flex flex-col items-center text-center transition-all ${
                      paymentProvider === "paypal_boundary"
                        ? "border-[#D4AF37] bg-[#2D0710] ring-1 ring-[#D4AF37]"
                        : "border-[#D4AF37]/20 bg-[#140205] hover:bg-[#26050C]"
                    }`}
                  >
                    <span className="font-serif-luxury font-bold text-base text-[#D4AF37] mb-1">PayPal</span>
                    <span className="text-xs font-semibold text-[#FAF5EE]">PayPal Express</span>
                    <span className="text-[10px] text-[#FAF5EE]/50 font-mono">Gateway Boundary</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentProvider("apple_pay_boundary")}
                    className={`p-3.5 rounded-xl border flex flex-col items-center text-center transition-all ${
                      paymentProvider === "apple_pay_boundary"
                        ? "border-[#D4AF37] bg-[#2D0710] ring-1 ring-[#D4AF37]"
                        : "border-[#D4AF37]/20 bg-[#140205] hover:bg-[#26050C]"
                    }`}
                  >
                    <span className="font-bold text-base text-[#FAF5EE] mb-1"> Pay</span>
                    <span className="text-xs font-semibold text-[#FAF5EE]">Apple Pay</span>
                    <span className="text-[10px] text-[#FAF5EE]/50 font-mono">Simulated Wallet</span>
                  </button>
                </div>

                {/* Simulated Card Fields */}
                {paymentProvider === "card_boundary" && (
                  <div className="p-4 rounded-xl bg-[#140205] border border-[#D4AF37]/25 space-y-3">
                    <div>
                      <label className="text-xs text-[#FAF5EE]/70 block mb-1">Card Number (Sandbox)</label>
                      <input
                        type="text"
                        value={cardData.cardNumber}
                        onChange={(e) => setCardData({ ...cardData, cardNumber: e.target.value })}
                        className="w-full px-3 py-2 rounded border border-[#D4AF37]/30 text-xs font-mono bg-[#1E0409] text-[#FAF5EE]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-[#FAF5EE]/70 block mb-1">Expiry Date</label>
                        <input
                          type="text"
                          value={cardData.expiry}
                          onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                          className="w-full px-3 py-2 rounded border border-[#D4AF37]/30 text-xs font-mono bg-[#1E0409] text-[#FAF5EE]"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-[#FAF5EE]/70 block mb-1">Security Code (CVC)</label>
                        <input
                          type="text"
                          value={cardData.cvc}
                          onChange={(e) => setCardData({ ...cardData, cvc: e.target.value })}
                          className="w-full px-3 py-2 rounded border border-[#D4AF37]/30 text-xs font-mono bg-[#1E0409] text-[#FAF5EE]"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-4 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs text-[#D4AF37] hover:underline"
                  >
                    ← Back to Shipping
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] text-[#140205] text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-xl hover:brightness-110 transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Authorizing Consignment...</span>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>Authorize Order • ${finalTotal.toFixed(2)}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

          </div>

          {/* Right Col: Order Summary Review */}
          <div className="p-6 rounded-2xl bg-[#1E0409] border border-[#D4AF37]/30 shadow-xl space-y-4">
            <h3 className="font-serif-luxury text-lg font-normal text-[#FAF5EE] pb-3 border-b border-[#D4AF37]/20">
              Consignment Items ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h3>

            <div className="max-h-72 overflow-y-auto divide-y divide-[#D4AF37]/15 pr-1 space-y-3">
              {cart.map((item) => {
                const itemPrice = item.product.basePrice + (item.selectedVariant.priceDelta || 0);
                return (
                  <div key={item.id} className="pt-2 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-12 rounded overflow-hidden bg-[#140205] flex-shrink-0 border border-[#D4AF37]/20">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.selectedVariant.swatchImageUrl || item.product.featuredImage}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-medium text-[#FAF5EE] line-clamp-1">{item.product.name}</p>
                        <p className="text-[11px] text-[#FAF5EE]/60 font-mono">
                          {item.selectedVariant.name} × {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono font-medium text-[#D4AF37]">${(itemPrice * item.quantity).toFixed(2)}</span>
                  </div>
                );
              })}
            </div>

            {/* Price Calculations */}
            <div className="space-y-2 text-xs text-[#FAF5EE]/80 border-t border-b border-[#D4AF37]/20 py-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono text-[#FAF5EE]">${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Privilege Discount</span>
                  <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping ({shippingMethod === "express" ? "Priority Overnight" : "Standard"})</span>
                <span className="font-mono text-[#FAF5EE]">
                  {dynamicShippingFee === 0 ? "Complimentary" : `$${dynamicShippingFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Sales Tax (8.25%)</span>
                <span className="font-mono text-[#FAF5EE]">${taxAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-serif-luxury text-lg font-semibold text-[#D4AF37] pt-2 border-t border-[#D4AF37]/20">
                <span>Total Due</span>
                <span className="font-mono">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="text-[11px] text-[#FAF5EE]/50 space-y-1">
              <p>• Silk paper &amp; wax seal box included</p>
              <p>• Returns accepted within 30 days</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
