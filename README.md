# Manor Laundromat

Websites for Manor Laundromat LLC's locations — a Next.js app with pages for home, pricing, FAQ, hours & location, photos, and contact.

The same code can build a website for each laundromat location. Each location is a folder of facts, copy, and photos; the pages and components are shared.

## Stack

- **Framework**: Next.js (App Router) + TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui + Radix UI
- **Icons**: Lucide React

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Locations

| Path | What it holds |
|------|---------------|
| `sites/<id>/config.ts` | Facts: name, domain, phone, address, hours, map links, reviews, photos, prices, brand colors, SEO text |
| `sites/<id>/content.ts` | That location's copy in English and Spanish: homepage intro, service pages (`/services/<slug>`), features, washer plans, FAQ |
| `sites/<id>/llms.ts` | Body of `/llms.txt` |
| `public/sites/<id>/` | Logo, photos, favicon, and app icons |
| `lib/ui-strings.ts` | Labels shared by every location (buttons, headings, navigation) |
| `sites/index.ts` | List of locations, and which one this build is for |

Each deployment builds one location, chosen by the `NEXT_PUBLIC_SITE` environment variable. Unset means `manor`.

```bash
NEXT_PUBLIC_SITE=manor npm run dev
```

To add a location:

1. Copy `sites/manor/` to `sites/<id>/` and replace every value. `sites/types.ts` describes each field.
2. Put its logo, photos, `favicon.ico`, `icon.png`, and `apple-icon.png` in `public/sites/<id>/`.
3. Register it in `sites/index.ts`.
4. Create a Vercel project from this repo with `NEXT_PUBLIC_SITE=<id>` and its own domain.

Locations today: `manor` (live) and `clay-st` (preview, with placeholders marked TBD).

Optional parts of a location's config hide their sections when left out: `reviews`, `instagram`, `reloadBonus`, `dryerPricing`, and an empty washer `plans` list.

A location with `launched: false` is hidden from search engines, shows a "preview" notice at the top of every page, and is not linked from the other locations' footers. Set it to `true` at launch.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home / landing page with hero carousel |
| `/hours-location` | Business hours and location |
| `/services` | List of service pages (only for locations with `services` in their content) |
| `/services/<slug>` | One page per service: self-service laundry, comforter washing, prices |
| `/photos` | Photo gallery |
| `/faq` | Frequently asked questions |
| `/contact` | Phone, address, map, and review link |
| `/llms.txt` | Plain-text business summary for AI assistants |

### Languages

English pages live at the site root and Spanish pages under `/es` (for example `/faq` and `/es/faq`). Each language has its own root layout, `app/(en)/layout.tsx` and `app/(es)/es/layout.tsx`, so the server sends the right `<html lang>`. The route files in those two folders are thin: the page bodies are shared and live in `components/pages/`. Every page links to its translation with `hreflang`, and the sitemap lists both.

When adding a page, add a route file in both folders and build internal links with `href()` from `useLanguage()` so they stay in the current language. Spanish titles and descriptions for search results go in `seo` under `es` in `sites/<id>/content.ts`.

## Scripts

```bash
npm run dev        # Start dev server
npm run build      # Production build
npm run start      # Start production server
npm run lint       # ESLint
npm run spellcheck # cspell check
```
