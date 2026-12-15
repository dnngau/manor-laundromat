export type Photo = { src: string; alt: string }

export type Review = { name: string; rating: number; content: string }

export type FeatureIcon = 'washer' | 'sparkles' | 'card' | 'coins' | 'zap' | 'wifi' | 'pin' | 'clock'

// Everything factual about one location. Add a location by creating
// sites/<id>/ with a config.ts that satisfies this type.
export type SiteConfig = {
  // Also the folder name under sites/ and public/sites/.
  id: string
  name: string
  // Canonical origin, no trailing slash.
  url: string
  // false keeps the site out of search engines, shows a "preview" notice, and
  // keeps other locations from linking to it. Flip to true at launch.
  launched: boolean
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
  geo?: { latitude: number; longitude: number }
  hours: {
    startTime: string
    endTime: string
    startLabel: string
    endLabel: string
    startLabelShort: string
    endLabelShort: string
  }
  maps: {
    // Link used by every "Get Directions" button.
    directionsUrl: string
    // Google Maps iframe source. Prefer the listing's own embed (Google Maps >
    // Share > Embed a map), which shows the name, rating, and reviews link;
    // an address search only drops a bare pin.
    embedUrl: string
    // Permanent link to the Google Business Profile.
    placeUrl?: string
  }
  // Leave out to hide every Instagram link.
  instagram?: { handle: string; url: string }
  // Google tag ID (AW-... or G-...). Leave out for no tracking. Loaded only on
  // the live production site of a launched location.
  googleTagId?: string
  // Google Ads conversion actions fired by clicks on the site, as the
  // "send_to" value from each action's event snippet (AW-.../label).
  googleConversions?: { phoneTap?: string; directionsClick?: string }
  // Leave out to hide every Facebook link.
  facebook?: { url: string }
  // Leave out to hide the reviews carousel, rating badge, and review links.
  // Update rating and count by hand as new reviews arrive.
  reviews?: { rating: number; count: number; reviewUrl: string; reviews: Review[] }
  logo: { src: string; width: number; height: number }
  heroSlides: Photo[]
  galleryPhotos: Photo[]
  // One icon per item in content.features.items, in the same order.
  featureIcons: FeatureIcon[]
  // Leave out to show "coming soon" in the dryer section.
  dryerPricing?: { startPrice: string; addTimePrice: string }
  // Leave out to hide the reload bonus section (for example, coin-operated stores).
  reloadBonus?: { pay: string; get: string }
  // CSS variables set on <html>. --brand and --brand-dark are required; any
  // token from app/globals.css (--primary, --muted, ...) can be overridden too.
  theme: { '--brand': string; '--brand-dark': string } & Record<`--${string}`, string>
  seo: {
    title: string
    titleTemplate: string
    description: string
    twitterDescription: string
    // The homepage <h1>, shown under the photo carousel.
    homeHeading: string
    ogImageAlt: string
    priceRange?: string
    amenities: string[]
    pages: Record<'contact' | 'faq' | 'hoursLocation' | 'photos', { title: string; description: string }> & {
      // Needed only when content.services is set.
      services?: { title: string; description: string }
    }
  }
  // Old asset URLs that should keep working after a move.
  legacyRedirects: { source: string; destination: string }[]
}

export type WasherPlan = {
  // Must contain the capacity as "<number> lb"; the pricing table reads it.
  name: string
  price: string
  period: string
  features: {
    loadCapacity: string
    machinesAvailable: number | string
    idealFor: string
    comforterFriendly: boolean | string
    bulkyItems: boolean | string
    paymentOptions: string
  }
}

// One page under /services/<slug>, in one language.
export type ServicePage = {
  // URL segment. Must be the same in every language.
  slug: string
  // Short name for cards, links, and breadcrumbs.
  name: string
  // One or two sentences for the card on the homepage and /services.
  summary: string
  // <title> and meta description. Search engines read the English ones.
  title: string
  description: string
  // The page's <h1> and opening paragraph.
  heading: string
  intro: string
  // Live data shown under the intro, read from this file and config.ts so
  // prices are not retyped: the full price tables, or the large washers only.
  show?: 'prices' | 'largeWashers'
  sections: { heading: string; paragraphs?: string[]; bullets?: string[] }[]
}

// One language's worth of a location's own copy. Shared labels are in
// lib/ui-strings.ts; the two are merged section by section.
export type LocaleContent = {
  // Spanish only: translated titles and descriptions for search results and
  // the homepage heading. Anything left out falls back to config.seo (English).
  seo?: {
    title?: string
    description?: string
    twitterDescription?: string
    homeHeading?: string
    ogImageAlt?: string
    pages?: Partial<Record<'contact' | 'faq' | 'hoursLocation' | 'photos' | 'services', { title: string; description: string }>>
  }
  // Opening paragraph on the homepage: why choose this laundromat.
  home?: { intro: string }
  // Leave out to hide the services section, the nav link, and /services.
  services?: { heading: string; subheading: string; pages: ServicePage[] }
  features: {
    badge: string
    heading: string
    subheading: string
    items: { title: string; description: string }[]
  }
  pricing: {
    // Size name per capacity, e.g. { '30': 'Small' }.
    // An empty plans list shows "coming soon" instead of the table.
    planSizeLabels: Record<string, string>
    plans: WasherPlan[]
  }
  // Needed only when config.dryerPricing is set.
  dryers?: { subheading: string; startDuration: string; addTimeDuration: string }
  // Needed only when config.reloadBonus is set.
  bonus?: { heading: string; subheading: string; note: string }
  // The first tab's value must be 'general'. Answers may use {{instagram}}.
  faq: { tabs: { name: string; value: string; faqs: { id: string; question: string; answer: string }[] }[] }
  // Needed only when config.reviews is set.
  testimonials?: { subheading: string; ctaTitle: string }
  contact?: { reviewSubtitle: string }
  hoursLocation: { visitHeading: string }
}

export type SiteContent = { en: LocaleContent; es: LocaleContent }

export type Site = {
  config: SiteConfig
  content: SiteContent
  // Body of /llms.txt.
  llmsTxt: string
}
