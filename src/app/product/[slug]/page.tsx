"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { ProductVariant } from "@/types";
import { DEMO_REVIEWS } from "@/data/mockData";
import ProductCard from "@/components/ui/ProductCard";
import {
  Star,
  Heart,
  ShoppingBag,
  Check,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  ChevronDown,
  Info,
} from "lucide-react";

function ProductDetailContent() {
  const params = useParams();
  const slug = params?.slug as string;
  const { productsList, addToCart, isInWishlist, toggleWishlist } = useStore();

  const product = productsList.find((p) => p.slug === slug);

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [activeImage, setActiveImage] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<string>("formula");

  if (!product) {
    notFound();
  }

  const activeVar = selectedVariant || product.variants[0];
  const currentImage = activeImage || activeVar.swatchImageUrl || product.featuredImage;
  const currentPrice = product.basePrice + (activeVar.priceDelta || 0);
  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(product, activeVar, quantity);
    setTimeout(() => setIsAdding(false), 700);
  };

  const relatedProducts = productsList
    .filter((p) => p.id !== product.id && p.categorySlug === product.categorySlug)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-[#140205] text-[#FAF5EE] pb-24">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-xs text-[#FAF5EE]/60">
        <Link href="/" className="hover:text-[#D4AF37]">Maison</Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-[#D4AF37]">Catalogue</Link>
        <span className="mx-2">/</span>
        <Link href={`/category/${product.categorySlug}`} className="hover:text-[#D4AF37]">
          {product.categoryName}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[#D4AF37] font-medium truncate">{product.name}</span>
      </div>

      {/* Main PDP Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left: Gallery & Visuals */}
          <div className="space-y-4">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#1E0409] border border-[#D4AF37]/35 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentImage}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-500"
              />

              {product.isDemoPlaceholder && (
                <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded text-xs font-mono text-[#D4AF37] border border-[#D4AF37]/40 uppercase">
                  [DEMO / PLACEHOLDER PRODUCT]
                </div>
              )}

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md transition-all border border-[#D4AF37]/35 ${
                  isFavorited
                    ? "bg-[#4A0E17] text-[#D4AF37]"
                    : "bg-black/60 hover:bg-black text-[#FAF5EE]/80 hover:text-[#D4AF37]"
                }`}
                aria-label="Toggle Wishlist"
              >
                <Heart className={`w-5 h-5 ${isFavorited ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-24 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all ${
                    currentImage === img
                      ? "border-[#D4AF37] scale-105 shadow-md"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Formulation Details & Purchase Actions */}
          <div className="flex flex-col space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#C97A85] font-semibold">
                {product.categoryName}
              </p>

              <h1 className="font-serif-luxury text-3xl sm:text-5xl text-[#FAF5EE] font-normal mt-1 leading-tight">
                {product.name}
              </h1>

              <p className="text-sm text-[#FAF5EE]/70 font-light mt-1">{product.subtitle}</p>

              {/* Rating & Reviews anchor */}
              <div className="flex items-center gap-2 mt-3 text-xs">
                <div className="flex text-[#D4AF37]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(product.rating) ? "fill-[#D4AF37]" : "stroke-[#D4AF37]"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-semibold text-[#FAF5EE]">{product.rating}</span>
                <span className="text-[#FAF5EE]/40">|</span>
                <a href="#reviews" className="text-[#D4AF37] hover:underline">
                  {product.reviewCount} Connoisseur Reviews
                </a>
              </div>

              {/* Pricing */}
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-serif-luxury text-3xl font-semibold text-[#D4AF37]">
                  ${currentPrice.toFixed(2)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-base text-[#FAF5EE]/40 line-through font-mono">
                    ${product.compareAtPrice.toFixed(2)}
                  </span>
                )}
                <span className="text-xs text-[#D4AF37] bg-[#3B0813] border border-[#D4AF37]/30 px-2 py-0.5 rounded font-mono">
                  Taxes calculated at checkout
                </span>
              </div>
            </div>

            {/* Short Description */}
            <p className="text-sm text-[#FAF5EE]/80 font-light leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Shade / Variant Selector */}
            {product.variants.length > 0 && (
              <div className="p-5 rounded-2xl bg-[#1E0409] border border-[#D4AF37]/30 shadow-md">
                <div className="flex justify-between items-center text-xs mb-2.5">
                  <span className="font-semibold uppercase tracking-wider text-[#FAF5EE]">
                    Selected Shade: <span className="text-[#D4AF37] font-serif-luxury text-sm">{activeVar.name}</span>
                  </span>
                  <span className="text-[11px] font-mono text-[#FAF5EE]/60">
                    Finish: {activeVar.finish || "Velvet"}
                  </span>
                </div>

                <div className="flex items-center gap-2.5 flex-wrap">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setSelectedVariant(v);
                        if (v.swatchImageUrl) setActiveImage(v.swatchImageUrl);
                      }}
                      className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                        activeVar.id === v.id
                          ? "ring-2 ring-[#D4AF37] ring-offset-2 ring-offset-[#1E0409] scale-110 border-white shadow-md"
                          : "border-black/50 hover:scale-105"
                      }`}
                      style={{ backgroundColor: v.shadeHex || "#D4AF37" }}
                      title={`${v.name} (${v.finish})`}
                    >
                      {activeVar.id === v.id && (
                        <Check className="w-3.5 h-3.5 text-white drop-shadow" />
                      )}
                    </button>
                  ))}
                </div>

                {/* Stock Indicator */}
                <div className="mt-3 text-[11px] flex items-center gap-1.5 text-[#FAF5EE]/70 font-mono">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span>
                    In Stock at Atelier ({activeVar.stockCount} units remaining in small batch)
                  </span>
                </div>
              </div>
            )}

            {/* Purchase CTA Controls */}
            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center border border-[#D4AF37]/35 rounded-full px-3 py-2 bg-[#1A0307]">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-2 text-[#FAF5EE]/70 hover:text-white font-semibold text-sm"
                >
                  -
                </button>
                <span className="px-3 text-sm font-mono text-[#D4AF37]">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-2 text-[#FAF5EE]/70 hover:text-white font-semibold text-sm"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!activeVar.inStock || isAdding}
                className="flex-1 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#140205] text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl hover:brightness-110 transition-all"
              >
                {isAdding ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Vanity Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Acquire Creation • ${(currentPrice * quantity).toFixed(2)}</span>
                  </>
                )}
              </button>
            </div>

            {/* Trust Assurances */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#D4AF37]/20 text-center text-xs text-[#FAF5EE]/70 font-light">
              <div className="flex flex-col items-center">
                <Truck className="w-4 h-4 text-[#D4AF37] mb-1" />
                <span>Complimentary Delivery &gt; $75</span>
              </div>
              <div className="flex flex-col items-center">
                <Sparkles className="w-4 h-4 text-[#D4AF37] mb-1" />
                <span>Complimentary Deluxe Sample</span>
              </div>
              <div className="flex flex-col items-center">
                <RotateCcw className="w-4 h-4 text-[#D4AF37] mb-1" />
                <span>30-Day Maison Return Guarantee</span>
              </div>
            </div>

            {/* Accordions */}
            <div className="mt-6 border-t border-[#D4AF37]/20 divide-y divide-[#D4AF37]/20 text-xs">
              {/* Formula & Ritual */}
              <div className="py-3.5">
                <button
                  type="button"
                  onClick={() => setActiveAccordion(activeAccordion === "formula" ? "" : "formula")}
                  className="w-full flex justify-between items-center text-left font-semibold uppercase tracking-wider text-[#FAF5EE]"
                >
                  <span>Formulation &amp; Ritual Application</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      activeAccordion === "formula" ? "rotate-180 text-[#D4AF37]" : "text-[#FAF5EE]/50"
                    }`}
                  />
                </button>
                {activeAccordion === "formula" && (
                  <div className="pt-3 text-[#FAF5EE]/80 font-light space-y-2 leading-relaxed animate-in fade-in">
                    <p>{product.fullDescription}</p>
                    <p>
                      <strong className="text-[#D4AF37] font-medium">Application: </strong>
                      {product.usageInstructions}
                    </p>
                  </div>
                )}
              </div>

              {/* Ingredients Disclosure Placeholder */}
              <div className="py-3.5">
                <button
                  type="button"
                  onClick={() => setActiveAccordion(activeAccordion === "ingredients" ? "" : "ingredients")}
                  className="w-full flex justify-between items-center text-left font-semibold uppercase tracking-wider text-[#FAF5EE]"
                >
                  <span>Ingredients &amp; Botanical Cleanliness</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      activeAccordion === "ingredients" ? "rotate-180 text-[#D4AF37]" : "text-[#FAF5EE]/50"
                    }`}
                  />
                </button>
                {activeAccordion === "ingredients" && (
                  <div className="pt-3 text-[#FAF5EE]/80 font-light leading-relaxed animate-in fade-in space-y-2">
                    <div className="p-3 bg-[#24050C] rounded-lg border border-[#D4AF37]/30 text-[#F3E5AB] text-[11px] flex gap-2">
                      <Info className="w-4 h-4 flex-shrink-0 text-[#D4AF37]" />
                      <span>
                        Notice: Ingredient disclosures below are clearly labelled placeholders for client configuration.
                      </span>
                    </div>
                    <p className="font-mono text-[11px] leading-relaxed text-[#FAF5EE]/70">
                      {product.ingredientsPlaceholder}
                    </p>
                  </div>
                )}
              </div>

              {/* Specifications & Packaging */}
              <div className="py-3.5">
                <button
                  type="button"
                  onClick={() => setActiveAccordion(activeAccordion === "specs" ? "" : "specs")}
                  className="w-full flex justify-between items-center text-left font-semibold uppercase tracking-wider text-[#FAF5EE]"
                >
                  <span>Atelier Specifications</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      activeAccordion === "specs" ? "rotate-180 text-[#D4AF37]" : "text-[#FAF5EE]/50"
                    }`}
                  />
                </button>
                {activeAccordion === "specs" && (
                  <div className="pt-3 grid grid-cols-2 gap-2 text-[#FAF5EE]/80 font-light animate-in fade-in">
                    {product.details.map((d, i) => (
                      <div key={i} className="p-2.5 rounded bg-[#1A0307] border border-[#D4AF37]/20">
                        <span className="font-semibold text-[#D4AF37]">{d.label}: </span>
                        <span>{d.value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Customer Reviews Section */}
        <section id="reviews" className="mt-24 pt-12 border-t border-[#D4AF37]/25">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#C97A85] font-semibold">
                Client Reflections
              </span>
              <h2 className="font-serif-luxury text-3xl text-[#FAF5EE] font-normal mt-1">
                Connoisseur Acclaim ({product.reviewCount})
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-3xl font-serif-luxury font-bold text-[#D4AF37]">
                {product.rating}
              </span>
              <div className="text-xs text-[#FAF5EE]/70">
                <div className="flex text-[#D4AF37]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37]" />
                  ))}
                </div>
                <span>100% would recommend to an acquaintance</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DEMO_REVIEWS.map((rev) => (
              <div key={rev.id} className="p-6 rounded-2xl bg-[#1E0409] border border-[#D4AF37]/25 shadow-md">
                <div className="flex text-[#D4AF37] mb-2">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37]" />
                  ))}
                </div>
                <h4 className="font-serif-luxury text-sm font-semibold text-[#FAF5EE]">
                  &ldquo;{rev.title}&rdquo;
                </h4>
                <p className="text-xs text-[#FAF5EE]/75 font-light mt-1.5 leading-relaxed">
                  {rev.comment}
                </p>
                <div className="mt-4 pt-3 border-t border-[#D4AF37]/15 flex justify-between text-[11px] text-[#FAF5EE]/50 font-mono">
                  <span>{rev.author}</span>
                  <span>{rev.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related Creations */}
        {relatedProducts.length > 0 && (
          <section className="mt-24 pt-12 border-t border-[#D4AF37]/25">
            <div className="text-center mb-8">
              <span className="text-xs uppercase tracking-widest text-[#C97A85] font-semibold">
                Curated Complement
              </span>
              <h3 className="font-serif-luxury text-2xl text-[#FAF5EE] mt-1">
                Harmonizing Formulations
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} theme="dark" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#140205] flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-[#D4AF37] border-t-transparent animate-spin" /></div>}>
      <ProductDetailContent />
    </Suspense>
  );
}
