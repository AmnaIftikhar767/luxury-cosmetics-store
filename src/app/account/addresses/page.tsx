"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { Address } from "@/types";
import { Plus, Trash2, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function AccountAddressesPage() {
  const { currentUser, updateSavedAddresses } = useStore();

  const [isAdding, setIsAdding] = useState(false);
  const [newAddr, setNewAddr] = useState<Address>({
    fullName: currentUser?.name || "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "United States",
    phone: "",
    isDefault: false,
  });

  const addresses = currentUser?.savedAddresses || [];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddr.fullName || !newAddr.addressLine1 || !newAddr.city) return;

    const created: Address = {
      ...newAddr,
      id: "addr-" + Date.now(),
    };

    updateSavedAddresses([...addresses, created]);
    setIsAdding(false);
    setNewAddr({
      fullName: currentUser?.name || "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      postalCode: "",
      country: "United States",
      phone: "",
      isDefault: false,
    });
  };

  const handleDelete = (id?: string) => {
    if (!id) return;
    updateSavedAddresses(addresses.filter((a) => a.id !== id));
  };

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
            Residence Address Book
          </h1>
          <p className="text-xs text-[#FAF5EE]/75 font-light mt-1">
            Maintain your preferred residences for swift atelier dispatch and gift consignments.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-serif-luxury text-xl text-[#FAF5EE]">
            Saved Residences ({addresses.length})
          </h2>
          {!isAdding && (
            <button
              type="button"
              onClick={() => setIsAdding(true)}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] text-[#140205] text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5 shadow-md hover:brightness-110 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Address</span>
            </button>
          )}
        </div>

        {/* Add Address Form */}
        {isAdding && (
          <form onSubmit={handleSave} className="p-6 rounded-2xl bg-[#1E0409] border border-[#D4AF37]/30 shadow-xl mb-8 space-y-4">
            <h3 className="font-serif-luxury text-base text-[#FAF5EE]">New Destination Address</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-[#FAF5EE]/70 block mb-1">Full Recipient Name *</label>
                <input
                  type="text"
                  required
                  value={newAddr.fullName}
                  onChange={(e) => setNewAddr({ ...newAddr, fullName: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-xs text-[#FAF5EE] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
              <div>
                <label className="text-xs text-[#FAF5EE]/70 block mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={newAddr.phone}
                  onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-xs text-[#FAF5EE] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-[#FAF5EE]/70 block mb-1">Street Address *</label>
              <input
                type="text"
                required
                value={newAddr.addressLine1}
                onChange={(e) => setNewAddr({ ...newAddr, addressLine1: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-xs text-[#FAF5EE] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="text-xs text-[#FAF5EE]/70 block mb-1">Apartment, Suite (Optional)</label>
              <input
                type="text"
                value={newAddr.addressLine2 || ""}
                onChange={(e) => setNewAddr({ ...newAddr, addressLine2: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-xs text-[#FAF5EE] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs text-[#FAF5EE]/70 block mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={newAddr.city}
                  onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-xs text-[#FAF5EE] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
              <div>
                <label className="text-xs text-[#FAF5EE]/70 block mb-1">State *</label>
                <input
                  type="text"
                  required
                  value={newAddr.state}
                  onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-xs text-[#FAF5EE] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
              <div>
                <label className="text-xs text-[#FAF5EE]/70 block mb-1">Postal Code *</label>
                <input
                  type="text"
                  required
                  value={newAddr.postalCode}
                  onChange={(e) => setNewAddr({ ...newAddr, postalCode: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#140205] border border-[#D4AF37]/30 text-xs text-[#FAF5EE] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 rounded-full border border-[#D4AF37]/30 text-xs text-[#FAF5EE]/70 hover:bg-[#2D0710]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C97A85] text-[#140205] text-xs uppercase tracking-wider font-semibold hover:brightness-110"
              >
                Save Residence
              </button>
            </div>
          </form>
        )}

        {/* Addresses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((addr) => (
            <div key={addr.id} className="p-6 rounded-2xl bg-[#1E0409] border border-[#D4AF37]/25 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-[#FAF5EE] text-sm">{addr.fullName}</span>
                  {addr.isDefault && (
                    <span className="px-2 py-0.5 rounded text-[10px] uppercase font-mono bg-emerald-950/80 text-emerald-400 border border-emerald-500/30 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Default
                    </span>
                  )}
                </div>
                <div className="text-xs text-[#FAF5EE]/70 font-light space-y-0.5">
                  <p>{addr.addressLine1}</p>
                  {addr.addressLine2 && <p>{addr.addressLine2}</p>}
                  <p>{addr.city}, {addr.state} {addr.postalCode}</p>
                  <p>{addr.country}</p>
                  <p className="font-mono pt-1 text-[#D4AF37]">{addr.phone}</p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#D4AF37]/20 flex justify-end">
                <button
                  type="button"
                  onClick={() => handleDelete(addr.id)}
                  className="text-xs text-[#FAF5EE]/50 hover:text-red-400 flex items-center gap-1 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
