"use client";

import React from "react";
import { Category } from "@/types";

interface CategoryMotifProps {
  type: Category["motifType"];
  className?: string;
  color?: string;
}

export default function CategoryMotif({ type, className = "", color = "#D4AF37" }: CategoryMotifProps) {
  switch (type) {
    case "lipstick":
      return (
        <div className={`relative flex items-center justify-center ${className}`} aria-hidden="true">
          {/* Lipstick Velvet Bevel Glide Motif */}
          <svg viewBox="0 0 120 120" className="w-full h-full max-w-[140px] drop-shadow-md">
            {/* Soft Ambient Rose Halo */}
            <circle cx="60" cy="60" r="45" fill="#4A0E17" fillOpacity="0.25" className="animate-pulse" />
            {/* Golden Tube Base */}
            <rect x="42" y="60" width="36" height="48" rx="3" fill="#D4AF37" stroke="#997D2C" strokeWidth="1.5" />
            <line x1="42" y1="72" x2="78" y2="72" stroke="#4A0E17" strokeWidth="1.5" />
            {/* Lipstick Bullet with Beveled Crown */}
            <path
              d="M47 60 V34 C47 24 55 16 66 12 C74 20 73 34 73 60 Z"
              fill="#6E1B27"
              stroke="#D4AF37"
              strokeWidth="1"
            />
            {/* Satin Sheen Reflection Path */}
            <path
              d="M51 55 V35 C51 28 56 22 62 18"
              stroke="#FAF7F2"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeOpacity="0.6"
              className="animate-pulse"
            />
          </svg>
        </div>
      );

    case "gloss":
      return (
        <div className={`relative flex items-center justify-center ${className}`} aria-hidden="true">
          {/* Gloss High-Refraction Mirror Ripple */}
          <svg viewBox="0 0 120 120" className="w-full h-full max-w-[140px]">
            <circle cx="60" cy="60" r="48" fill="none" stroke="#D4AF37" strokeWidth="0.75" strokeDasharray="3 3" />
            {/* Concentric Glass Ripples */}
            <circle cx="60" cy="60" r="36" fill="#C97A85" fillOpacity="0.2" className="animate-ping" style={{ animationDuration: "3.5s" }} />
            <circle cx="60" cy="60" r="26" fill="#F4D9DC" fillOpacity="0.4" />
            {/* Glass Prismatic Reflection Drops */}
            <ellipse cx="60" cy="56" rx="14" ry="8" fill="#FFFFFF" fillOpacity="0.7" transform="rotate(-15 60 56)" />
            {/* Golden Particle Stars */}
            <circle cx="78" cy="38" r="2.5" fill="#D4AF37" className="animate-bounce" />
            <circle cx="42" cy="74" r="1.8" fill="#D4AF37" />
          </svg>
        </div>
      );

    case "eyeliner":
      return (
        <div className={`relative flex items-center justify-center ${className}`} aria-hidden="true">
          {/* Calligraphic Wing Precision Stroke */}
          <svg viewBox="0 0 140 100" className="w-full h-full max-w-[160px]">
            {/* Ink Spatter Glow */}
            <circle cx="25" cy="50" r="12" fill="#181414" fillOpacity="0.1" />
            {/* Animated Calligraphic Line */}
            <path
              d="M15 65 Q 45 62, 70 48 T 125 22"
              fill="none"
              stroke="#181414"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="animate-stroke"
            />
            {/* Gold Accompanying Shadow Line */}
            <path
              d="M18 69 Q 47 65, 72 51 T 128 24"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="1"
              strokeLinecap="round"
              strokeOpacity="0.8"
            />
            {/* Pen Nib Indicator */}
            <polygon points="125,22 135,16 128,28" fill="#D4AF37" />
          </svg>
        </div>
      );

    case "blush":
      return (
        <div className={`relative flex items-center justify-center ${className}`} aria-hidden="true">
          {/* Micro-Milled Powder & Petal Bloom */}
          <svg viewBox="0 0 120 120" className="w-full h-full max-w-[140px]">
            {/* Diffuse Powder Cloud */}
            <circle cx="60" cy="60" r="44" fill="#E28B96" fillOpacity="0.25" className="animate-pulse" />
            <circle cx="60" cy="60" r="32" fill="#D87687" fillOpacity="0.4" />
            {/* Intricate Rosette Petal Curves */}
            <path
              d="M60 38 C52 46 52 56 60 62 C68 56 68 46 60 38 Z"
              fill="#FAF7F2"
              fillOpacity="0.4"
            />
            <path
              d="M40 55 C48 51 58 55 60 63 C54 69 44 65 40 55 Z"
              fill="#FAF7F2"
              fillOpacity="0.4"
            />
            <path
              d="M80 55 C72 51 62 55 60 63 C66 69 76 65 80 55 Z"
              fill="#FAF7F2"
              fillOpacity="0.4"
            />
            {/* Golden Compact Rim */}
            <circle cx="60" cy="60" r="50" fill="none" stroke="#D4AF37" strokeWidth="1.5" />
          </svg>
        </div>
      );

    case "foundation":
      return (
        <div className={`relative flex items-center justify-center ${className}`} aria-hidden="true">
          {/* Droplet & Second-Skin Radiant Swatch */}
          <svg viewBox="0 0 120 120" className="w-full h-full max-w-[140px]">
            <rect x="25" y="45" width="70" height="40" rx="20" fill="#E7BE9C" fillOpacity="0.5" />
            <path
              d="M60 20 C60 20 46 42 46 54 C46 62 52 68 60 68 C68 68 74 62 74 54 C74 42 60 20 60 20 Z"
              fill="#D8AB84"
              stroke="#D4AF37"
              strokeWidth="1.2"
              className="animate-float"
            />
            <ellipse cx="56" cy="50" rx="3" ry="6" fill="#FAF7F2" fillOpacity="0.7" transform="rotate(-15 56 50)" />
          </svg>
        </div>
      );

    case "eyeshadow":
      return (
        <div className={`relative flex items-center justify-center ${className}`} aria-hidden="true">
          {/* Prismatic Duochrome Facet Palette */}
          <svg viewBox="0 0 120 120" className="w-full h-full max-w-[140px]">
            <rect x="25" y="25" width="70" height="70" rx="8" fill="#2B050B" stroke="#D4AF37" strokeWidth="1.5" />
            {/* 4 Multi-finish Pan Tiles */}
            <rect x="32" y="32" width="24" height="24" rx="4" fill="#6E1B27" />
            <rect x="64" y="32" width="24" height="24" rx="4" fill="#D4AF37" className="animate-pulse" />
            <rect x="32" y="64" width="24" height="24" rx="4" fill="#C97A85" />
            <rect x="64" y="64" width="24" height="24" rx="4" fill="#1A0206" />
            {/* Diamond Sparkle in the Center */}
            <polygon points="60,54 62,58 66,60 62,62 60,66 58,62 54,60 58,58" fill="#FFFFFF" />
          </svg>
        </div>
      );

    case "kits":
      return (
        <div className={`relative flex items-center justify-center ${className}`} aria-hidden="true">
          {/* Collector's Keepsake Coffret Box */}
          <svg viewBox="0 0 120 120" className="w-full h-full max-w-[140px]">
            <rect x="20" y="45" width="80" height="50" rx="5" fill="#4A0E17" stroke="#D4AF37" strokeWidth="2" />
            <polygon points="20,45 60,25 100,45" fill="#6E1B27" stroke="#D4AF37" strokeWidth="1.5" />
            {/* Gold Ribbon & Crest */}
            <line x1="60" y1="25" x2="60" y2="95" stroke="#D4AF37" strokeWidth="2.5" />
            <circle cx="60" cy="45" r="7" fill="#D4AF37" />
            <circle cx="60" cy="45" r="4" fill="#1A0206" />
          </svg>
        </div>
      );

    case "tools":
    default:
      return (
        <div className={`relative flex items-center justify-center ${className}`} aria-hidden="true">
          {/* Artisanal Ferrule & Fan Brush */}
          <svg viewBox="0 0 120 120" className="w-full h-full max-w-[140px]">
            {/* Fan Bristles */}
            <path
              d="M30 35 C42 20 78 20 90 35 L65 65 Z"
              fill="#FAF7F2"
              stroke="#D4AF37"
              strokeWidth="1"
            />
            {/* Gold Ferrule */}
            <rect x="54" y="65" width="12" height="15" fill="#D4AF37" />
            {/* Slender Handle */}
            <line x1="60" y1="80" x2="60" y2="110" stroke="#1A0206" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </div>
      );
  }
}
