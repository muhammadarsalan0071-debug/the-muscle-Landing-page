# The Muscle — Strength Training Gym

A premium, dark-themed landing site for **The Muscle**, a strength and performance gym. Built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, and Framer Motion.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm run start
```

## Tech Stack

- **Next.js 15** (App Router, static generation for all routes)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4** (config in `tailwind.config.ts`)
- **Framer Motion** for all animation (scroll reveals, page transitions, hover micro-interactions)
- **Lucide React** for icons
- Local fonts via `next/font/local` (no external font requests at runtime)

## A note on the brief

This project was adapted from a **music-artist website spec** to a **gym/fitness brand** ("The Muscle"), per your request. Two deliberate departures from the original literal spec, both flagged at the time:

1. **Typography** — the brief's `Playfair Display` (a luxury editorial serif) was swapped for **Anton**, a bold condensed display face that reads as athletic/sports branding. Playfair belongs to the music-artist aesthetic the brief was templated from; it would undercut a strength-gym brand. Inter is kept for body text.
2. **Accent color** — "electric blue" was interpreted as a **volt green** (`#C6FF3D`) primary accent with electric blue (`#3DD6FF`) as a secondary, per your "modern athletic" choice in the clarifying questions.

"Releases" → **Training Programs**, "tracklist" → **session breakdown**, "streaming platforms" → **app/social links**, "artist bio" → **about/coach roster**. Nine sample programs ship in `data/programs.ts` (brief asked for 8+).

## Logo

`public/images/logo/` contains:
- `icon-mark.svg` — standalone icon (angular "M" built from a barbell bar-path, with knurl-tick details). Used as favicon and compact nav mark.
- `logo-full.svg` / `logo-full.png` — full lockup (icon + wordmark) for marketing use, social profiles, etc.
- `icon-512.png`, `icon-192.png`, `favicon-32.png` — raster exports at common sizes.

The mark is original vector artwork, designed specifically for this brand (not a stock icon).

## Imagery

The site now uses **real photography pulled live from Unsplash** (hero, program cards, gallery, about/coach roster) via Next.js's remote image loading — configured in `next.config.ts` under `images.remotePatterns`. Every photo is sourced from Unsplash's free tier and licensed under the [Unsplash License](https://unsplash.com/license): free for commercial use, no attribution required.

Photo URLs are built with the `unsplash()` helper in `lib/unsplash.ts`, which takes an Unsplash photo ID and returns a CDN URL with consistent sizing/format params (`?auto=format&fit=crop&w=...&q=...`). This means:

- **No images are bundled in the repo** — they're fetched and optimized by Next.js at request time, the same as any other `next/image` remote source.
- **Requires internet access at runtime** to load. If you deploy somewhere with restricted egress, make sure `images.unsplash.com` is reachable.
- To swap any photo, find its Unsplash photo ID (the `photo-xxxxxxx` segment in any Unsplash image URL) and pass it to `unsplash(id, width, quality)` wherever it's used — see `data/programs.ts`, `data/site.ts`, `components/Hero.tsx`, `components/ArtistBio.tsx`, and `app/about/page.tsx`.

**Fallback option:** the original set of on-brand abstract SVG/PNG artwork (bar-path motifs, plate stacks, etc.) is still bundled in `public/images/` and is no longer referenced by any component. If you'd rather not depend on a live third-party image CDN, you can point any `image`/`heroImage`/`src` field back at these local files instead — they're untouched.

## Project Structure

```
app/
  layout.tsx              Root layout, fonts, metadata, JSON-LD
  page.tsx                 Homepage
  sitemap.ts / robots.ts   SEO
  programs/page.tsx        Programs index
  programs/[slug]/page.tsx Dynamic program detail page
  about/page.tsx
  gallery/page.tsx
  contact/page.tsx
  not-found.tsx
components/
  Navbar.tsx, Hero.tsx, FeaturedRelease.tsx, ReleaseCard.tsx (ProgramCard),
  MusicCatalog.tsx (ProgramsGrid), ArtistBio.tsx, StreamingLinks.tsx,
  Gallery.tsx, Newsletter.tsx, Footer.tsx, SectionHeading.tsx,
  AnimatedContainer.tsx, AudioPreview.tsx, PageTransition.tsx
data/
  programs.ts   9 training programs with sessions, coach, tags, etc.
  site.ts       Gallery items, app/social links, stats, nav links
lib/
  utils.ts      cn() class merger, number formatter
```

## Accessibility & SEO

- Skip-to-content link, visible focus states, `prefers-reduced-motion` support throughout.
- Verified with `@axe-core/playwright` across all routes — **zero violations** at time of delivery.
- Full Metadata API usage (per-page titles/descriptions, Open Graph, Twitter cards), JSON-LD structured data (`ExerciseGym` on home, `Course` on program pages), `sitemap.ts`, `robots.ts`.
- Semantic heading order maintained on every page (one `<h1>` per page, no skipped levels).

## Known placeholders (intentional)

- `AudioPreview.tsx` simulates an audio-preview UI per the brief's "embedded audio preview" requirement, but no real audio file is bundled. Wire a real `src` on the `<audio>` element to a coaching-cue clip in production.
- Contact form and newsletter signup are client-side only (no backend). Wire to your email/CRM provider of choice.
- Social/app links in `data/site.ts` point to generic platform homepages — update with your real profile URLs.
- `metadataBase` in `app/layout.tsx` uses a placeholder domain (`themuscle-gym.example.com`) — update to your real domain before deploying.
