# Gandiv Media Official Website

Official digital flagship for **Gandiv Media** (`https://gandivmedia.com/`), founded by **Trilochan Sahis**.
**Tagline:** *Divine Focus. Digital Power.*

## Architecture & Highlights

- **Framework:** Next.js 16 (App Router) + React 19.3 `<ViewTransition>` navigation + TypeScript
- **Styling:** Pure Vanilla CSS (`src/app/globals.css` + CSS Modules) with Light-First SaaS studio default + persistent Dark Midnight theme toggle (`#101B3D` Royal Navy, `#080D20` Deep Midnight, `#D4AF37`–`#F5DE9B` Metallic Gold, `#4263EB` Electric Blue, `#171A23` Charcoal, `#FFFFFF` White)
- **Typography:** Self-hosted `Space Grotesk`, `Sora`, `Plus Jakarta Sans`, `Inter`, `Manrope`, and `Dancing Script` via `next/font/google`
- **Routes:** `/`, `/about`, `/services`, `/work`, `/work/[slug]`, `/industries`, `/insights`, `/insights/[slug]`, `/contact`, `/privacy-policy`, `/terms`, `/sitemap.xml`, `/robots.txt`, `/api/contact`
- **Media:** Pre-optimized AVIF + WebP + JPEG responsive images under `public/images/` served via `<picture>` with automatic `.jpg` fallback

## Adding the Official Gandiv Media Logo

1. Place your official logo file (SVG, PNG, or WebP) inside `public/brand/` (e.g. `public/brand/gandiv-logo.png`).
2. Update `BRAND_CONFIG.logo` in `src/config/brand.ts`:
   ```ts
   logo: {
     src: "/brand/gandiv-logo.png",
     lightSrc: null,
     width: 180,
     height: 44,
     alt: "Gandiv Media official logo",
   }
   ```
3. `src/components/BrandLogo.tsx` renders the untouched file without distortion or recoloring.

## Environment Variables (Analytics & Search Console)

Copy `.env.example` to `.env.local` (or set in your hosting dashboard):
- `NEXT_PUBLIC_SITE_URL=https://gandivmedia.com`
- `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX`
- `NEXT_PUBLIC_GSC_VERIFICATION=your-verification-token`

## Deployment Options

### Option 1 — Vercel (Recommended One-Click)
1. Push this project to GitHub (or import the unzipped folder via Vercel CLI: `npx vercel --prod`).
2. Set `NEXT_PUBLIC_SITE_URL=https://gandivmedia.com` and optional GA4/GSC variables in Project Settings.
3. `vercel.json` is preconfigured for Next.js 16 and immutable `/images/*` caching.

### Option 2 — Docker / Cloud Run / VPS Container
```bash
docker build -t gandiv-media .
docker run -p 3000:3000 -e NEXT_PUBLIC_SITE_URL=https://gandivmedia.com gandiv-media
```
Uses `Dockerfile` + `NEXT_OUTPUT=standalone` for a minimal production container.

### Option 3 — Node.js Hosting (Hostinger VPS / Railway / Render / PM2)
```bash
npm ci
npm run build
npm run start
```

## Local Development

```bash
npm install
npm run dev
```
