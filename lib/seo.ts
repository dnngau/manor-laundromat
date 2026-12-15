import type { Metadata } from 'next'
import { site, siteContent } from '@/sites'
import { localePath, type Language } from './language'

// Titles and descriptions for one language. English comes from the site
// config; Spanish overrides come from content.es.seo and fall back to English.
export function seoFor(language: Language) {
  const override = language === 'es' ? siteContent.es.seo : undefined
  return {
    ...site.seo,
    ...override,
    pages: { ...site.seo.pages, ...override?.pages },
  }
}

// Full URL of a page in one language, with no trailing slash on the homepage.
export function absoluteUrl(language: Language, path: string) {
  const localized = localePath(language, path)
  return `${site.url}${localized === '/' ? '' : localized}`
}

// Canonical URL plus hreflang links to the same page in each language.
export function alternatesFor(language: Language, path: string): NonNullable<Metadata['alternates']> {
  return {
    canonical: absoluteUrl(language, path),
    languages: {
      en: absoluteUrl('en', path),
      es: absoluteUrl('es', path),
      'x-default': absoluteUrl('en', path),
    },
  }
}

export function pageMetadata(
  language: Language,
  path: string,
  seo?: { title: string; description: string }
): Metadata {
  return { ...seo, alternates: alternatesFor(language, path) }
}

const assets = `/sites/${site.id}`

// Site-wide defaults, set once in each language's root layout.
export function layoutMetadata(language: Language): Metadata {
  const seo = seoFor(language)
  return {
    metadataBase: new URL(site.url),
    // Sites that have not launched stay out of search results.
    robots: site.launched ? undefined : { index: false, follow: false },
    icons: {
      icon: [
        { url: `${assets}/favicon.ico`, sizes: 'any' },
        { url: `${assets}/icon.png`, type: 'image/png' },
      ],
      apple: `${assets}/apple-icon.png`,
    },
    title: { default: seo.title, template: seo.titleTemplate },
    description: seo.description,
    alternates: alternatesFor(language, '/'),
    openGraph: {
      siteName: site.name,
      locale: language === 'es' ? 'es_US' : 'en_US',
      type: 'website',
      url: absoluteUrl(language, '/'),
      title: seo.title,
      description: seo.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.twitterDescription,
    },
  }
}
