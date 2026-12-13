# Manor Laundromat

Website for Manor Laundromat LLC — a Next.js app with pages for home, pricing, FAQ, hours & location, photos, and contact.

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
| `sites/<id>/content.ts` | That location's copy in English and Spanish: features, washer plans, FAQ |
| `sites/<id>/llms.ts` | Body of `/llms.txt` |
| `public/sites/<id>/` | Logo and photos |
| `lib/ui-strings.ts` | Labels shared by every location (buttons, headings, navigation) |
| `sites/index.ts` | List of locations, and which one this build is for |

Each deployment builds one location, chosen by the `NEXT_PUBLIC_SITE` environment variable. Unset means `manor`.

```bash
NEXT_PUBLIC_SITE=manor npm run dev
```

To add a location:

1. Copy `sites/manor/` to `sites/<id>/` and replace every value. `sites/types.ts` describes each field.
2. Put its logo and photos in `public/sites/<id>/`.
3. Register it in `sites/index.ts`.
4. Create a Vercel project from this repo with `NEXT_PUBLIC_SITE=<id>` and its own domain.

The favicon and app icons in `app/` are still Manor's and are shared by every build; they need a per-location home before a second location launches.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home / landing page with hero carousel |
| `/hours-location` | Business hours and location |
| `/photos` | Photo gallery |
| `/faq` | Frequently asked questions |
| `/contact` | Phone, address, map, and review link |
| `/llms.txt` | Plain-text business summary for AI assistants |

## Scripts

```bash
npm run dev        # Start dev server
npm run build      # Production build
npm run start      # Start production server
npm run lint       # ESLint
npm run spellcheck # cspell check
```
