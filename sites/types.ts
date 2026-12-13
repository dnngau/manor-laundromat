import type { content as manorContent } from './manor/content'

export type Photo = { src: string; alt: string }

export type Review = { name: string; rating: number; content: string }

// Everything factual about one location. Add a location by creating
// sites/<id>/ with a config.ts that satisfies this type.
export type SiteConfig = {
  id: string
  name: string
  // Canonical origin, no trailing slash.
  url: string
  phone: { display: string; tel: string; e164: string }
  address: {
    street: string
    city: string
    region: string
    postalCode: string
    country: string
    // One-line form shown on the site.
    full: string
  }
  geo: { latitude: number; longitude: number }
  hours: {
    startTime: string
    endTime: string
    startLabel: string
    endLabel: string
    startLabelShort: string
    endLabelShort: string
  }
  maps: {
    // Short link used by every "Get Directions" button.
    directionsUrl: string
    // Google Maps iframe source.
    embedUrl: string
    // Permanent link to the Google Business Profile.
    placeUrl: string
  }
  instagram: { handle: string; url: string }
  // Update rating and count by hand as new reviews arrive.
  reviews: { rating: number; count: number; reviewUrl: string; reviews: Review[] }
  logo: { src: string; width: number; height: number }
  heroSlides: Photo[]
  galleryPhotos: Photo[]
  dryerPricing: { startPrice: string; addTimePrice: string }
  reloadBonus: { pay: string; get: string }
  // CSS variables set on <html>. --brand and --brand-dark are required; any
  // token from app/globals.css (--primary, --muted, ...) can be overridden too.
  theme: { '--brand': string; '--brand-dark': string } & Record<`--${string}`, string>
  seo: {
    title: string
    titleTemplate: string
    description: string
    twitterDescription: string
    // Visually hidden <h1> on the homepage.
    homeHeading: string
    ogImageAlt: string
    priceRange: string
    amenities: string[]
    pages: Record<'contact' | 'faq' | 'hoursLocation' | 'photos', { title: string; description: string }>
  }
  // Old asset URLs that should keep working after a move.
  legacyRedirects: { source: string; destination: string }[]
}

// Manor is the reference shape for per-site copy; other sites must match it.
export type SiteContent = typeof manorContent

export type Site = {
  config: SiteConfig
  content: SiteContent
  // Body of /llms.txt.
  llmsTxt: string
}
