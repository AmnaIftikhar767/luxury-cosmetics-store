# L'Élixir Bourgogne — Luxury Cosmetics Store

Next.js 16 + Tailwind 4 store with a scroll-driven header animation and scroll-linked motion on the home page.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Where things are

- `src/components/animation/HeroFramePlayer.tsx` — header: 29 frames play with scroll, text moves center → left → right → left
- `src/components/animation/ScrollMotion.tsx` — reusable scroll effects (`ScrollMotion`, `CenterToSide`, `WordReveal`, `ScrollSlide`)
- `src/components/animation/SmoothScroll.tsx` — smooth "glide" scrolling (Lenis)
- `src/data/config.ts` — brand name, colours, shipping, tax
- `src/data/mockData.ts` — products, categories, reviews
- `public/frames/` — header animation frames

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com → **Add New → Project** → import the repository.
3. Keep the default settings (Framework: Next.js) and press **Deploy**.
