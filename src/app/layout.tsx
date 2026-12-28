import type { Metadata } from "next";
import "./globals.css";
import React, { Suspense } from "react";
import { StoreProvider } from "@/context/StoreContext";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import QuickViewModal from "@/components/ui/QuickViewModal";
import SearchModal from "@/components/ui/SearchModal";
import ToastContainer from "@/components/ui/ToastContainer";
import CookieConsent from "@/components/layout/CookieConsent";
import { STORE_CONFIG } from "@/data/config";
import SmoothScroll from "@/components/animation/SmoothScroll";

export const metadata: Metadata = {
  title: `${STORE_CONFIG.brandName} | ${STORE_CONFIG.brandTagline}`,
  description: "Haute cosmetics, deep burgundy pigments, champagne gold radiance, and pure botanical formulation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Montserrat:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAF7F2] text-[#181414] antialiased">
        <Suspense fallback={null}>
          <SmoothScroll />
        </Suspense>
        <StoreProvider>
          <Suspense fallback={<div className="h-8 bg-[#1A0206]" />}>
            <AnnouncementBar />
          </Suspense>
          <Suspense fallback={<header className="h-20 bg-[#FAF7F2]" />}>
            <Navbar />
          </Suspense>
          <main className="flex-1">
            <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-[#D4AF37] border-t-transparent animate-spin" /></div>}>
              {children}
            </Suspense>
          </main>
          <Footer />
          <CartDrawer />
          <QuickViewModal />
          <SearchModal />
          <ToastContainer />
          <CookieConsent />
        </StoreProvider>
      </body>
    </html>
  );
}
