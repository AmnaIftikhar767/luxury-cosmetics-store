"use client";

// =====================================================================
// HOME HEADER — the 29 frames play ONLY when you scroll.
// Scroll down = animation moves forward, scroll up = it goes back.
// Text also moves with the scroll:
//   1) Brand name starts in the CENTER, then slides to the LEFT
//   2) Second message slides in from the RIGHT
//   3) Final product + buttons come in on the LEFT
// =====================================================================

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { subscribeScroll, clamp, range, mix, ease, prefersReducedMotion } from "./scrollEngine";

const TOTAL_FRAMES = 29;
const FRAME_PATHS = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
  return `/frames/ezgif-frame-${String(i + 1).padStart(3, "0")}.jpg`;
});

export default function HeroFramePlayer() {
  const trackRef = useRef<HTMLDivElement | null>(null); // tall box we scroll through
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  // Text blocks we move by hand (no React re-render = smoother)
  const stageRef = useRef<HTMLDivElement | null>(null);
  const brandRef = useRef<HTMLDivElement | null>(null);
  const alchemyRef = useRef<HTMLDivElement | null>(null);
  const finaleRef = useRef<HTMLDivElement | null>(null);
  const cueRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const chapterRef = useRef<HTMLSpanElement | null>(null);

  const [loaded, setLoaded] = useState(0);
  const [reduced, setReduced] = useState(false);

  // ---------- 1. Preload all frames ----------
  useEffect(() => {
    setReduced(prefersReducedMotion());
    let done = 0;
    imagesRef.current = FRAME_PATHS.map((src) => {
      const img = new Image();
      img.onload = img.onerror = () => {
        done++;
        setLoaded(done);
      };
      img.src = src;
      return img;
    });
  }, []);

  // ---------- 2. Draw one (blended) frame on the canvas ----------
  function drawFrame(frame: number, zoom: number) {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }

    // "Cover" fit for the 1280x720 frames, plus a slow zoom
    const ratio = 1280 / 720;
    let drawW = w;
    let drawH = w / ratio;
    if (drawH < h) {
      drawH = h;
      drawW = h * ratio;
    }
    drawW *= zoom;
    drawH *= zoom;
    const x = (w - drawW) / 2;
    const y = (h - drawH) / 2;

    const a = Math.floor(frame);
    const b = Math.min(TOTAL_FRAMES - 1, a + 1);
    const blend = frame - a;
    const imgA = imagesRef.current[a];
    const imgB = imagesRef.current[b];

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (imgA?.complete && imgA.naturalWidth) {
      ctx.globalAlpha = 1;
      ctx.drawImage(imgA, x, y, drawW, drawH);
    }
    // Cross-fade into the next frame = smooth motion even with 29 frames
    if (blend > 0.01 && imgB?.complete && imgB.naturalWidth) {
      ctx.globalAlpha = blend;
      ctx.drawImage(imgB, x, y, drawW, drawH);
    }
    ctx.globalAlpha = 1;
  }

  // ---------- 3. Place a text block: center -> side ----------
  function placeBlock(
    el: HTMLElement | null,
    opts: { x: number; y: number; scale: number; opacity: number }
  ) {
    if (!el) return;
    el.style.transform = `translate3d(${opts.x}px, ${opts.y}px, 0) scale(${opts.scale})`;
    el.style.opacity = String(opts.opacity);
    el.style.pointerEvents = opts.opacity > 0.6 ? "auto" : "none";
  }

  // ---------- 4. Scroll loop ----------
  useEffect(() => {
    if (reduced) return;

    let shownFrame = 0; // eased frame (lags a little behind scroll = buttery)
    let targetFrame = 0;
    let zoom = 1;
    let raf = 0;

    const smooth = () => {
      shownFrame += (targetFrame - shownFrame) * 0.18;
      if (Math.abs(targetFrame - shownFrame) < 0.002) shownFrame = targetFrame;
      drawFrame(shownFrame, zoom);
      raf = shownFrame !== targetFrame ? requestAnimationFrame(smooth) : 0;
    };

    const unsubscribe = subscribeScroll(() => {
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;

      const rect = track.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      const p = clamp(-rect.top / distance); // 0 -> 1 through the header

      // Frames: play across 0 - 92% of the scroll, then hold the last frame
      targetFrame = range(p, 0, 0.92) * (TOTAL_FRAMES - 1);
      zoom = mix(1.0, 1.08, p);
      if (!raf) raf = requestAnimationFrame(smooth);

      const stageW = stage.clientWidth;

      // --- Block 1: brand. Center (big) -> left (smaller) -> fades up ---
      if (brandRef.current) {
        const toLeft = ease(range(p, 0.06, 0.3));
        const out = ease(range(p, 0.4, 0.5));
        const blockW = brandRef.current.offsetWidth;
        // On small phones the block is already full width, so don't enlarge it
        const startScale = blockW * 1.15 < stageW ? 1.15 : 1;
        const scale = mix(startScale, startScale === 1 ? 1 : 0.9, toLeft);
        // Block scales from its left edge, so shift it back to stay truly centered
        const centerX = Math.max(0, (stageW - blockW * startScale) / 2);
        placeBlock(brandRef.current, {
          x: mix(centerX, 0, toLeft),
          y: mix(0, -80, out),
          scale,
          opacity: 1 - out,
        });
      }

      // --- Block 2: comes in from the right side, then leaves ---
      if (alchemyRef.current) {
        const inn = ease(range(p, 0.46, 0.58));
        const out = ease(range(p, 0.68, 0.76));
        const rightX = stageW - alchemyRef.current.offsetWidth;
        placeBlock(alchemyRef.current, {
          x: mix(rightX + 160, rightX, inn),
          y: mix(0, -80, out),
          scale: 1,
          opacity: inn * (1 - out),
        });
      }

      // --- Block 3: final product + buttons from the left ---
      if (finaleRef.current) {
        const inn = ease(range(p, 0.76, 0.9));
        placeBlock(finaleRef.current, {
          x: mix(-160, 0, inn),
          y: 0,
          scale: 1,
          opacity: inn,
        });
      }

      // Scroll hint fades away quickly
      if (cueRef.current) cueRef.current.style.opacity = String(1 - range(p, 0, 0.08));

      // Thin gold progress line + chapter number
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      if (chapterRef.current) {
        chapterRef.current.textContent = p < 0.45 ? "01" : p < 0.74 ? "02" : "03";
      }
    });

    return () => {
      unsubscribe();
      cancelAnimationFrame(raf);
    };
    // drawFrame only reads refs, so it is safe to leave out
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  // Draw the first frame as soon as it is ready
  useEffect(() => {
    if (!reduced && loaded > 0) window.dispatchEvent(new Event("scroll"));
  }, [loaded, reduced]);

  const loadPercent = Math.round((loaded / TOTAL_FRAMES) * 100);

  // ---------- Reduced motion: simple still header ----------
  if (reduced) {
    return (
      <section className="relative h-screen w-full overflow-hidden bg-[#140205] text-[#FAF7F2]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={FRAME_PATHS[TOTAL_FRAMES - 1]} alt="Rouge Bourgogne lipstick" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#140205] via-[#140205]/60 to-transparent" />
        <div className="relative z-10 h-full flex items-center px-6 sm:px-16">
          <FinaleText />
        </div>
      </section>
    );
  }

  return (
    <section ref={trackRef} className="relative w-full h-[460vh] bg-[#140205] text-[#FAF7F2]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Animation canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Soft dark edges so text is always readable */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(20,2,5,0.75)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 pointer-events-none bg-gradient-to-t from-[#140205] to-transparent" />
        <div className="absolute inset-y-0 left-0 w-1/2 pointer-events-none bg-gradient-to-r from-[#140205]/70 to-transparent" />

        {/* Text stage — all three blocks live here */}
        <div className="absolute inset-0 flex items-center px-6 sm:px-12 lg:px-20 pt-16">
          <div ref={stageRef} className="relative w-full h-[60vh]">
            {/* Block 1 — Brand (center -> left) */}
            <div ref={brandRef} className="absolute top-1/2 left-0 -mt-[110px] origin-left will-change-transform max-w-[92vw]">
              <span className="block text-[11px] sm:text-xs uppercase tracking-[0.4em] text-[#C97A85] font-semibold mb-3">
                Haute Beauté • Maison de Paris
              </span>
              <h1 className="font-serif-luxury text-5xl sm:text-7xl lg:text-8xl font-normal leading-[0.95] drop-shadow-2xl">
                L&apos;Élixir
                <br />
                <span className="italic text-gold-shimmer">Bourgogne</span>
              </h1>
              <p className="mt-5 max-w-sm text-sm sm:text-base text-[#FAF7F2]/80 font-light leading-relaxed">
                Haute parfumerie &amp; cosmetics, born from velvet rose and golden light.
              </p>
            </div>

            {/* Block 2 — From the right */}
            <div ref={alchemyRef} className="absolute top-1/2 left-0 -mt-[90px] max-w-md text-right will-change-transform opacity-0">
              <span className="block text-xs uppercase tracking-[0.35em] text-[#D4AF37] font-semibold mb-3">
                Act II • The Velvet Bloom
              </span>
              <h2 className="font-serif-luxury text-4xl sm:text-6xl font-normal leading-tight drop-shadow-2xl">
                Pure Mineral <span className="italic text-[#C97A85]">Alchemy</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#FAF7F2]/80 font-light leading-relaxed">
                Suspended in 24k gold leaf and cold-pressed camellia oil for lasting comfort.
              </p>
            </div>

            {/* Block 3 — Final, from the left */}
            <div ref={finaleRef} className="absolute top-1/2 left-0 -mt-[120px] will-change-transform opacity-0">
              <FinaleText />
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div ref={cueRef} className="absolute bottom-10 inset-x-0 flex flex-col items-center gap-2 text-[#D4AF37] pointer-events-none">
          <span className="text-[10px] uppercase tracking-[0.35em]">Scroll to reveal</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>

        {/* Chapter counter + progress line */}
        <div className="absolute bottom-6 right-6 sm:right-12 font-mono text-[11px] tracking-widest text-[#FAF7F2]/70">
          <span ref={chapterRef} className="text-[#D4AF37]">01</span> / 03
        </div>
        <div className="absolute bottom-0 inset-x-0 h-[2px] bg-[#D4AF37]/15">
          <div ref={barRef} className="h-full origin-left bg-gradient-to-r from-[#D4AF37] to-[#C97A85]" style={{ transform: "scaleX(0)" }} />
        </div>

        {/* Preloader */}
        {loaded < TOTAL_FRAMES && (
          <div className="absolute inset-0 z-30 bg-[#140205] flex flex-col items-center justify-center text-center">
            <p className="font-serif-luxury text-3xl tracking-[0.2em] uppercase">L&apos;Élixir Bourgogne</p>
            <div className="w-56 h-px bg-[#3B0813] mt-5 overflow-hidden">
              <div className="h-full bg-[#D4AF37] transition-all duration-300" style={{ width: `${loadPercent}%` }} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function FinaleText() {
  return (
    <div className="max-w-lg">
      <span className="block text-xs uppercase tracking-[0.35em] text-[#F3E5AB] font-semibold mb-3">
        The Signature Bullet
      </span>
      <h2 className="font-serif-luxury text-4xl sm:text-6xl font-normal leading-tight drop-shadow-2xl">
        Rouge Bourgogne <span className="italic text-[#D4AF37]">&amp; Or</span>
      </h2>
      <p className="mt-4 text-sm sm:text-base text-[#FAF7F2]/80 font-light leading-relaxed">
        A sculpted golden crown and deep velvet pigment, made for couture evenings.
      </p>
      <div className="flex flex-wrap gap-3 mt-7">
        <Link
          href="/product/rouge-bourgogne-velvet-lipstick"
          className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#1A0307] font-semibold text-xs tracking-widest uppercase shadow-2xl hover:brightness-110 transition"
        >
          Shop the Lipstick
        </Link>
        <Link
          href="/shop"
          className="px-7 py-3.5 rounded-full bg-black/40 hover:bg-black/60 border border-[#D4AF37]/50 text-xs tracking-widest uppercase backdrop-blur-md transition"
        >
          Explore Collection
        </Link>
      </div>
    </div>
  );
}
