"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { STORE_CONFIG } from "@/data/config";
import { CATEGORIES } from "@/data/mockData";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  LogOut,
} from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const {
    cartCount,
    wishlist,
    setIsCartDrawerOpen,
    setIsSearchOpen,
    currentUser,
    logout,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#140205]/95 backdrop-blur-md border-b border-[#D4AF37]/25 text-[#FAF5EE] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Mobile Menu Button & Search */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#FAF5EE] hover:text-[#D4AF37] focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-[#FAF5EE] hover:text-[#D4AF37]"
              aria-label="Search cosmetics"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Desktop Left Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.2em] font-medium text-[#FAF5EE]/90">
            <Link
              href="/shop"
              className={`hover:text-[#D4AF37] transition-colors py-2 ${
                pathname === "/shop" ? "text-[#D4AF37] font-semibold border-b-2 border-[#D4AF37]" : ""
              }`}
            >
              Shop All
            </Link>

            {/* Categories Dropdown */}
            <div
              className="relative py-2"
              onMouseEnter={() => setCategoriesDropdownOpen(true)}
              onMouseLeave={() => setCategoriesDropdownOpen(false)}
            >
              <button
                type="button"
                className="flex items-center gap-1 hover:text-[#D4AF37] transition-colors focus:outline-none"
              >
                <span>Collections</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#D4AF37]/70" />
              </button>

              {categoriesDropdownOpen && (
                <div className="absolute top-full left-0 w-72 bg-[#1C0307] rounded-xl shadow-2xl border border-[#D4AF37]/35 p-4 grid grid-cols-1 gap-1 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#C97A85] pb-2 border-b border-[#D4AF37]/20 mb-1">
                    Bespoke Formulations
                  </div>
                  {CATEGORIES.slice(0, 8).map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/category/${cat.slug}`}
                      className="px-3 py-2 rounded-lg hover:bg-[#3B0813] text-xs text-[#FAF5EE] hover:text-[#D4AF37] flex items-center justify-between transition-colors"
                      onClick={() => setCategoriesDropdownOpen(false)}
                    >
                      <span>{cat.name}</span>
                      <span className="text-[10px] text-gray-400 font-mono">
                        {cat.itemCount} items
                      </span>
                    </Link>
                  ))}
                  <Link
                    href="/shop"
                    className="mt-2 pt-2 border-t border-[#D4AF37]/20 text-center text-[11px] font-semibold text-[#D4AF37] hover:underline"
                    onClick={() => setCategoriesDropdownOpen(false)}
                  >
                    View All {CATEGORIES.length} Categories →
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/about"
              className={`hover:text-[#D4AF37] transition-colors py-2 ${
                pathname === "/about" ? "text-[#D4AF37] font-semibold border-b-2 border-[#D4AF37]" : ""
              }`}
            >
              Maison
            </Link>

            <Link
              href="/faq"
              className={`hover:text-[#D4AF37] transition-colors py-2 ${
                pathname === "/faq" ? "text-[#D4AF37] font-semibold border-b-2 border-[#D4AF37]" : ""
              }`}
            >
              Concierge
            </Link>
          </nav>

          {/* Center Brand Identity with Champagne Gold Shimmer */}
          <div className="text-center">
            <Link href="/" className="inline-block group">
              <span className="block font-serif-luxury text-2xl sm:text-3xl tracking-[0.2em] uppercase text-gold-shimmer font-normal group-hover:brightness-125 transition-all">
                {STORE_CONFIG.brandName}
              </span>
              <span className="block text-[9px] uppercase tracking-[0.4em] text-[#C97A85] font-light -mt-0.5">
                {STORE_CONFIG.brandTagline}
              </span>
            </Link>
          </div>

          {/* Desktop Right Utilities (Search, Account, Wishlist, Bag) */}
          <div className="flex items-center gap-3 sm:gap-5 text-[#FAF5EE]">
            {/* Search Trigger */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 hover:bg-black/60 border border-[#D4AF37]/35 text-xs text-[#FAF5EE]/80 hover:text-[#D4AF37] transition-colors"
              aria-label="Search our collections"
            >
              <Search className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="font-light tracking-wider">Search...</span>
            </button>

            {/* Account Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
                className="p-2 rounded-full hover:bg-white/10 text-[#FAF5EE] hover:text-[#D4AF37] transition-colors"
                aria-label="User account"
              >
                <User className="w-5 h-5" />
              </button>

              {accountDropdownOpen && (
                <div
                  className="absolute right-0 top-full mt-2 w-64 bg-[#1C0307] rounded-xl shadow-2xl border border-[#D4AF37]/35 p-3 z-50 animate-in fade-in text-[#FAF5EE]"
                  onMouseLeave={() => setAccountDropdownOpen(false)}
                >
                  {currentUser ? (
                    <div>
                      <div className="p-2 border-b border-[#D4AF37]/20">
                        <p className="text-xs font-semibold text-[#FAF5EE] truncate">{currentUser.name}</p>
                        <p className="text-[11px] text-[#FAF5EE]/70 font-mono truncate">{currentUser.email}</p>
                        {currentUser.role === "admin" && (
                          <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-[#4A0E17] text-[#D4AF37] border border-[#D4AF37]/30">
                            Administrator
                          </span>
                        )}
                      </div>
                      <div className="py-2 flex flex-col gap-1 text-xs">
                        <Link
                          href="/account"
                          className="px-3 py-1.5 rounded-lg hover:bg-[#3B0813] text-[#FAF5EE]/90 hover:text-[#D4AF37]"
                          onClick={() => setAccountDropdownOpen(false)}
                        >
                          Customer Dashboard
                        </Link>
                        <Link
                          href="/account/orders"
                          className="px-3 py-1.5 rounded-lg hover:bg-[#3B0813] text-[#FAF5EE]/90 hover:text-[#D4AF37]"
                          onClick={() => setAccountDropdownOpen(false)}
                        >
                          Order History
                        </Link>
                        <Link
                          href="/account/addresses"
                          className="px-3 py-1.5 rounded-lg hover:bg-[#3B0813] text-[#FAF5EE]/90 hover:text-[#D4AF37]"
                          onClick={() => setAccountDropdownOpen(false)}
                        >
                          Saved Addresses
                        </Link>
                        {currentUser.role === "admin" && (
                          <Link
                            href="/admin"
                            className="px-3 py-1.5 rounded-lg bg-[#4A0E17] text-[#D4AF37] font-semibold flex items-center gap-1.5"
                            onClick={() => setAccountDropdownOpen(false)}
                          >
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>Admin Console</span>
                          </Link>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            logout();
                            setAccountDropdownOpen(false);
                          }}
                          className="mt-1 px-3 py-1.5 rounded-lg hover:bg-red-950/40 text-red-400 text-left flex items-center gap-1.5"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-2 flex flex-col gap-2">
                      <p className="text-xs text-[#FAF5EE]/75 font-light">
                        Sign in for personalized consultations, order archives, and exclusive shade previews.
                      </p>
                      <Link
                        href="/account/login"
                        className="w-full py-2 rounded-full bg-[#4A0E17] hover:bg-[#6E1B27] text-[#FAF5EE] text-center text-xs uppercase tracking-wider font-semibold border border-[#D4AF37]/30 transition-colors"
                        onClick={() => setAccountDropdownOpen(false)}
                      >
                        Client Sign In
                      </Link>
                      <Link
                        href="/account/register"
                        className="w-full py-2 rounded-full border border-[#D4AF37]/40 text-[#D4AF37] text-center text-xs uppercase tracking-wider font-semibold hover:bg-[#3B0813] transition-colors"
                        onClick={() => setAccountDropdownOpen(false)}
                      >
                        Create Account
                      </Link>
                      <Link
                        href="/admin"
                        className="text-center text-[11px] text-[#D4AF37] hover:underline pt-1"
                        onClick={() => setAccountDropdownOpen(false)}
                      >
                        Admin Portal Login →
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Wishlist Link */}
            <Link
              href="/wishlist"
              className="relative p-2 rounded-full hover:bg-white/10 text-[#FAF5EE] hover:text-[#D4AF37] transition-colors"
              aria-label={`Wishlist (${wishlist.length} saved)`}
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#C97A85] text-white text-[10px] font-mono flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Shopping Bag Trigger */}
            <button
              type="button"
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative p-2 rounded-full hover:bg-white/10 text-[#FAF7F2] hover:text-[#D4AF37] transition-colors"
              aria-label={`Shopping bag (${cartCount} items)`}
            >
              <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#D4AF37] text-[#140205] text-[10px] font-mono flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#160205] border-b border-[#D4AF37]/30 px-6 py-6 animate-in slide-in-from-top duration-300 text-[#FAF5EE]">
          <nav className="flex flex-col gap-4 text-sm uppercase tracking-widest">
            <Link
              href="/shop"
              className="py-2 border-b border-[#D4AF37]/20 hover:text-[#D4AF37]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Shop All Catalogue
            </Link>
            <div className="py-2 border-b border-[#D4AF37]/20">
              <span className="text-xs text-[#C97A85] font-semibold block mb-2">Categories:</span>
              <div className="grid grid-cols-2 gap-2 text-xs normal-case">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.id}
                    href={`/category/${c.slug}`}
                    className="py-1 text-[#FAF5EE]/80 hover:text-[#D4AF37]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/about"
              className="py-2 border-b border-[#D4AF37]/20 hover:text-[#D4AF37]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Maison &amp; Heritage
            </Link>
            <Link
              href="/faq"
              className="py-2 border-b border-[#D4AF37]/20 hover:text-[#D4AF37]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Concierge &amp; FAQ
            </Link>
            <Link
              href="/admin"
              className="py-2 text-[#D4AF37] font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Admin Dashboard
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
