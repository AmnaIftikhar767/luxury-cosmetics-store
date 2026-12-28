"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { STORE_CONFIG } from "@/data/config";
import { Product, Order } from "@/types";
import {
  ShieldCheck,
  Package,
  DollarSign,
  ShoppingCart,
  AlertTriangle,
  Lock,
  ArrowRight,
  Plus,
  CheckCircle2,
  Settings,
  Truck,
  Eye,
  Key,
} from "lucide-react";

export default function AdminDashboardPage() {
  const {
    currentUser,
    login,
    productsList,
    updateProductStock,
    addProduct,
    orders,
    updateOrderStatus,
  } = useStore();

  const [activeTab, setActiveTab] = useState<"overview" | "inventory" | "orders" | "credentials">("overview");
  const [adminEmail, setAdminEmail] = useState(STORE_CONFIG.adminDemo.defaultEmail);
  const [adminPass, setAdminPass] = useState(STORE_CONFIG.adminDemo.defaultPasswordHint);

  // New product form modal
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [newProdName, setNewProdName] = useState("");
  const [newProdCategory, setNewProdCategory] = useState("lipstick");
  const [newProdPrice, setNewProdPrice] = useState(48);
  const [newProdStock, setNewProdStock] = useState(25);

  const isAdmin = currentUser?.role === "admin";

  // Login as admin
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(adminEmail, adminPass, true);
  };

  // Metrics
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const lowStockProducts = productsList.filter((p) =>
    p.variants.some((v) => v.stockCount < 20)
  );

  const handleStockChange = (productId: string, variantId: string, current: number, delta: number) => {
    const nextVal = Math.max(0, current + delta);
    updateProductStock(productId, variantId, nextVal);
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName) return;

    const slug = newProdName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const createdProduct: Product = {
      id: "prod-" + Date.now(),
      slug,
      name: newProdName,
      subtitle: "[DEMO PRODUCT] Handcrafted Small-Batch Formulation",
      categorySlug: newProdCategory,
      categoryName: newProdCategory.charAt(0).toUpperCase() + newProdCategory.slice(1),
      basePrice: Number(newProdPrice),
      currency: "USD",
      rating: 5.0,
      reviewCount: 1,
      shortDescription: "A brand new atelier creation introduced via the administration console.",
      fullDescription: "Exclusively compounded in small batches with botanical extracts and luminous mineral micas.",
      ingredientsPlaceholder: "[CONFIGURABLE INGREDIENT LIST] Standard atelier base, Mica, Botanical waxes.",
      usageInstructions: "Apply with precision across lips, eyes, or cheekbones.",
      details: [
        { label: "Status", value: "Atelier Initial Release" },
        { label: "Origin", value: "Bespoke Lab" },
      ],
      featuredImage: "/frames/ezgif-frame-028.jpg",
      galleryImages: ["/frames/ezgif-frame-028.jpg", "/frames/ezgif-frame-029.jpg"],
      variants: [
        {
          id: "var-" + Date.now(),
          name: "Signature Batch No. 01",
          sku: "BAT-01",
          shadeHex: "#540C1A",
          finish: "Velvet",
          inStock: newProdStock > 0,
          stockCount: Number(newProdStock),
        },
      ],
      tags: ["New Arrival", "Admin Created"],
      isNewArrival: true,
      isDemoPlaceholder: true,
    };

    addProduct(createdProduct);
    setIsAddProductOpen(false);
    setNewProdName("");
  };

  // Protected View Check
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex flex-col justify-center py-16 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
          <div className="w-14 h-14 rounded-full bg-[#4A0E17] text-[#D4AF37] border border-[#D4AF37] flex items-center justify-center mx-auto mb-3 shadow-xl">
            <Lock className="w-7 h-7" />
          </div>
          <span className="text-xs uppercase tracking-[0.25em] text-[#C97A85] font-semibold">
            Restricted Atelier Portal
          </span>
          <h1 className="font-serif-luxury text-3xl font-normal text-gray-900 mt-1">
            Authorized Personnel Only
          </h1>
          <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto font-light">
            Administrative access required to manage catalogue inventory, customer consignments, and store configurations.
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-6 shadow-xl rounded-2xl sm:px-10 border border-[#D4AF37]/30 space-y-4">
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="text-xs uppercase tracking-wider font-semibold text-gray-700 block mb-1">
                  Administrator Email
                </label>
                <input
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-xs font-mono focus:outline-none focus:border-[#4A0E17]"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider font-semibold text-gray-700 block mb-1">
                  Security Passphrase
                </label>
                <input
                  type="password"
                  required
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-xs font-mono focus:outline-none focus:border-[#4A0E17]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#4A0E17] hover:bg-[#6E1B27] text-[#FAF7F2] text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>Verify Admin Privileges</span>
              </button>
            </form>

            <div className="pt-4 border-t border-gray-100 text-center">
              <p className="text-[11px] text-gray-400">
                Tip: Default demo admin credentials prefilled above for review.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Top Banner */}
      <section className="bg-gradient-to-b from-[#1C0307] to-[#120104] text-[#FAF7F2] py-10 px-4 sm:px-8 border-b border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4A0E17] border border-[#D4AF37]/40 text-xs text-[#D4AF37] mb-2 font-mono">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Authentication Active</span>
            </div>
            <h1 className="font-serif-luxury text-3xl font-normal text-[#FAF7F2]">
              Atelier Management Console
            </h1>
            <p className="text-xs text-[#FAF7F2]/75 font-mono">
              Logged in as: {currentUser.email} • Role: {currentUser.role.toUpperCase()}
            </p>
          </div>

          {/* Quick Tabs */}
          <div className="flex flex-wrap gap-2 text-xs">
            <button
              type="button"
              onClick={() => setActiveTab("overview")}
              className={`px-4 py-2 rounded-full border transition-all ${
                activeTab === "overview"
                  ? "bg-[#D4AF37] text-[#1A0206] font-semibold border-[#D4AF37]"
                  : "bg-white/10 text-white border-white/20 hover:bg-white/20"
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inventory")}
              className={`px-4 py-2 rounded-full border transition-all ${
                activeTab === "inventory"
                  ? "bg-[#D4AF37] text-[#1A0206] font-semibold border-[#D4AF37]"
                  : "bg-white/10 text-white border-white/20 hover:bg-white/20"
              }`}
            >
              Inventory ({productsList.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("orders")}
              className={`px-4 py-2 rounded-full border transition-all ${
                activeTab === "orders"
                  ? "bg-[#D4AF37] text-[#1A0206] font-semibold border-[#D4AF37]"
                  : "bg-white/10 text-white border-white/20 hover:bg-white/20"
              }`}
            >
              Consignments ({orders.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("credentials")}
              className={`px-4 py-2 rounded-full border transition-all ${
                activeTab === "credentials"
                  ? "bg-[#D4AF37] text-[#1A0206] font-semibold border-[#D4AF37]"
                  : "bg-white/10 text-white border-white/20 hover:bg-white/20"
              }`}
            >
              Credentials &amp; Setup
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* TAB 1: OVERVIEW METRICS */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
                <span className="text-xs uppercase font-semibold text-gray-400">Total Consignment Volume</span>
                <p className="font-serif-luxury text-3xl font-bold text-[#4A0E17] mt-1">
                  ${totalRevenue.toFixed(2)}
                </p>
                <span className="text-[11px] text-green-700 font-medium">Simulated order revenue</span>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
                <span className="text-xs uppercase font-semibold text-gray-400">Processed Consignments</span>
                <p className="font-serif-luxury text-3xl font-bold text-gray-900 mt-1">
                  {orders.length}
                </p>
                <span className="text-[11px] text-gray-500">Live order records</span>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
                <span className="text-xs uppercase font-semibold text-gray-400">Catalogue Formulations</span>
                <p className="font-serif-luxury text-3xl font-bold text-gray-900 mt-1">
                  {productsList.length}
                </p>
                <span className="text-[11px] text-gray-500">Across 13 cosmetics categories</span>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
                <span className="text-xs uppercase font-semibold text-gray-400">Low Stock Alerts</span>
                <p className="font-serif-luxury text-3xl font-bold text-amber-600 mt-1">
                  {lowStockProducts.length}
                </p>
                <span className="text-[11px] text-amber-700 font-medium">Batches requiring replenishment</span>
              </div>
            </div>

            {/* Quick Actions Panel */}
            <div className="p-6 rounded-2xl bg-white border border-[#D4AF37]/30 shadow-sm flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-serif-luxury text-lg text-gray-900">Catalogue Management</h3>
                <p className="text-xs text-gray-500 font-light">Add new bespoke products or adjust small-batch stocks.</p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddProductOpen(true)}
                className="px-6 py-2.5 rounded-full bg-[#4A0E17] hover:bg-[#6E1B27] text-[#FAF7F2] text-xs uppercase tracking-wider font-semibold flex items-center gap-2 shadow"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Product</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: INVENTORY & STOCK MANAGEMENT */}
        {activeTab === "inventory" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-serif-luxury text-2xl text-gray-900">Product &amp; Stock Administration</h2>
                <p className="text-xs text-gray-500 font-light">Adjust inventory counts directly. Changes persist in this session.</p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddProductOpen(true)}
                className="px-5 py-2 rounded-full bg-[#4A0E17] text-[#FAF7F2] text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add Product</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-gray-700">
                  <thead className="bg-gray-50 uppercase tracking-wider text-[10px] text-gray-500 border-b border-gray-200 font-semibold">
                    <tr>
                      <th className="p-4">Creation</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Base Price</th>
                      <th className="p-4">Shade &amp; SKU</th>
                      <th className="p-4">Stock Level</th>
                      <th className="p-4 text-right">Quick Stock Adjustment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-light">
                    {productsList.map((product) =>
                      product.variants.map((v) => (
                        <tr key={`${product.id}-${v.id}`} className="hover:bg-gray-50/80 transition-colors">
                          <td className="p-4 font-medium text-gray-900">
                            <Link href={`/product/${product.slug}`} className="hover:text-[#4A0E17] flex items-center gap-2">
                              <span>{product.name}</span>
                              {product.isDemoPlaceholder && (
                                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-gray-100 text-gray-500">
                                  Demo
                                </span>
                              )}
                            </Link>
                          </td>
                          <td className="p-4 text-gray-500">{product.categoryName}</td>
                          <td className="p-4 font-mono font-medium">${product.basePrice.toFixed(2)}</td>
                          <td className="p-4 font-mono text-[11px]">
                            <div className="flex items-center gap-1.5">
                              <span
                                className="w-3 h-3 rounded-full border border-black/20"
                                style={{ backgroundColor: v.shadeHex || "#D4AF37" }}
                              />
                              <span>{v.name} ({v.sku})</span>
                            </div>
                          </td>
                          <td className="p-4">
                            <span
                              className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold ${
                                v.stockCount < 10
                                  ? "bg-red-50 text-red-700"
                                  : v.stockCount < 25
                                  ? "bg-amber-50 text-amber-700"
                                  : "bg-green-50 text-green-700"
                              }`}
                            >
                              {v.stockCount} in stock
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleStockChange(product.id, v.id, v.stockCount, -5)}
                                className="px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-xs font-mono font-bold"
                              >
                                -5
                              </button>
                              <button
                                type="button"
                                onClick={() => handleStockChange(product.id, v.id, v.stockCount, 5)}
                                className="px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-xs font-mono font-bold"
                              >
                                +5
                              </button>
                              <button
                                type="button"
                                onClick={() => handleStockChange(product.id, v.id, v.stockCount, 25)}
                                className="px-2 py-1 rounded bg-[#4A0E17]/10 hover:bg-[#4A0E17]/20 text-[#4A0E17] text-xs font-mono font-bold ml-1"
                              >
                                +25 Batch
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CONSIGNMENTS & ORDERS */}
        {activeTab === "orders" && (
          <div className="space-y-6">
            <h2 className="font-serif-luxury text-2xl text-gray-900">Consignment Dispatch Records</h2>

            {orders.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-2xl border border-gray-200">
                <ShoppingCart className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                <p className="font-serif-luxury text-base text-gray-800">No active orders placed yet</p>
                <p className="text-xs text-gray-400 mt-0.5">Use the checkout flow on the store to generate real-time consignments.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-4">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-3 border-b border-gray-100 gap-2">
                      <div>
                        <span className="font-mono text-base font-bold text-gray-900">{order.orderNumber}</span>
                        <p className="text-xs text-gray-500 font-mono">
                          Client: {order.customerName} ({order.customerEmail}) • {order.date}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <select
                          value={order.orderStatus}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                          className="px-3 py-1.5 rounded-lg border border-gray-300 text-xs font-semibold bg-white"
                        >
                          <option value="Processing">Processing</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        <span className="font-serif-luxury text-lg font-bold text-[#4A0E17]">
                          ${order.totalAmount.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <div className="text-xs text-gray-600 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="font-semibold text-gray-800 mb-1">Destination:</p>
                        <p>{order.shippingAddress.fullName}</p>
                        <p>{order.shippingAddress.addressLine1}, {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}</p>
                      </div>

                      <div>
                        <p className="font-semibold text-gray-800 mb-1">Carrier Details:</p>
                        <p className="font-mono">Tracking: {order.trackingNumber}</p>
                        <p>Payment: {order.paymentMethod.replace("_boundary", "").toUpperCase()} (Authorized Mock)</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: CREDENTIALS & PRODUCTION CONFIGURATION BOUNDARIES */}
        {activeTab === "credentials" && (
          <div className="p-8 rounded-2xl bg-white border border-[#D4AF37]/30 shadow-sm space-y-6">
            <div>
              <div className="flex items-center gap-2 text-[#4A0E17] mb-1">
                <Key className="w-5 h-5 text-[#D4AF37]" />
                <h2 className="font-serif-luxury text-xl font-normal">
                  External Provider Integration Boundaries
                </h2>
              </div>
              <p className="text-xs text-gray-600 font-light leading-relaxed">
                As required by ecommerce security guidelines, no private merchant keys or database secrets are hard-coded in the source repository.
                To connect your live enterprise payment processors and database, supply the following keys in your `.env.local`:
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                <h4 className="font-semibold text-xs text-gray-900 mb-1">1. Stripe Payment Gateway</h4>
                <p className="text-[11px] text-gray-600 font-light mb-2">
                  Configure real credit card tokenization and Apple Pay web checkout.
                </p>
                <pre className="p-3 bg-black text-[#D4AF37] rounded-lg text-xs font-mono overflow-x-auto">
{`NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...`}
                </pre>
              </div>

              <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                <h4 className="font-semibold text-xs text-gray-900 mb-1">2. Relational Database (PostgreSQL / Supabase / Prisma)</h4>
                <p className="text-[11px] text-gray-600 font-light mb-2">
                  For permanent multi-node cloud storage of customers, inventory, and orders.
                </p>
                <pre className="p-3 bg-black text-[#D4AF37] rounded-lg text-xs font-mono overflow-x-auto">
{`DATABASE_URL="postgresql://user:password@hostname:5432/luxury_cosmetics"
DIRECT_URL="postgresql://..."`}
                </pre>
              </div>

              <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                <h4 className="font-semibold text-xs text-gray-900 mb-1">3. Transactional Dispatch Email (Resend / SendGrid)</h4>
                <p className="text-[11px] text-gray-600 font-light mb-2">
                  Dispatches order confirmation PDFs, shipping tracking notices, and password recovery emails.
                </p>
                <pre className="p-3 bg-black text-[#D4AF37] rounded-lg text-xs font-mono overflow-x-auto">
{`RESEND_API_KEY=re_...
CONCIERGE_DISPATCH_FROM="concierge@luxury-cosmetics.com"`}
                </pre>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Add Product Modal */}
      {isAddProductOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsAddProductOpen(false)} />
          <div className="min-h-full flex items-center justify-center p-4">
            <div className="relative bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-200 space-y-4">
              <h3 className="font-serif-luxury text-lg text-gray-900">Add New Atelier Creation</h3>
              
              <form onSubmit={handleCreateProduct} className="space-y-3 text-xs">
                <div>
                  <label className="text-gray-700 font-semibold block mb-1">Product Name</label>
                  <input
                    type="text"
                    required
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    placeholder="e.g. Élixir de Velours Rouge"
                    className="w-full px-3 py-2 rounded border border-gray-300"
                  />
                </div>

                <div>
                  <label className="text-gray-700 font-semibold block mb-1">Category</label>
                  <select
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded border border-gray-300 bg-white"
                  >
                    <option value="lipstick">Lipstick</option>
                    <option value="lip-gloss">Lip Gloss</option>
                    <option value="lip-liner">Lip Liner</option>
                    <option value="eyeliner">Eyeliner</option>
                    <option value="kajal">Kajal &amp; Kohl</option>
                    <option value="eyeshadow">Eyeshadow</option>
                    <option value="blush">Blush</option>
                    <option value="highlighter">Highlighter</option>
                    <option value="foundation">Foundation</option>
                    <option value="makeup-kits">Makeup Kits</option>
                    <option value="beauty-tools">Beauty Tools</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-gray-700 font-semibold block mb-1">Base Price ($)</label>
                    <input
                      type="number"
                      required
                      min={10}
                      step={1}
                      value={newProdPrice}
                      onChange={(e) => setNewProdPrice(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded border border-gray-300"
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 font-semibold block mb-1">Initial Stock Count</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={newProdStock}
                      onChange={(e) => setNewProdStock(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded border border-gray-300"
                    />
                  </div>
                </div>

                <div className="pt-3 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddProductOpen(false)}
                    className="px-4 py-2 rounded-full border border-gray-300 text-gray-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-[#4A0E17] text-[#FAF7F2] font-semibold uppercase tracking-wider"
                  >
                    Create Product
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
