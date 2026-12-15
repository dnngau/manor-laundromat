import { languages } from '@/lib/language'
import { absoluteUrl } from '@/lib/seo'
import { servicePages } from '@/lib/services'
import type { MetadataRoute } from 'next'

// Every page, listed once per language, each pointing at its translation.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: '/', priority: 1.0 },
    { path: '/hours-location', priority: 0.9 },
    ...(servicePages.length > 0
      ? [
          { path: '/services', priority: 0.8 },
          ...servicePages.map(page => ({ path: `/services/${page.slug}`, priority: 0.8 })),
        ]
      : []),
    { path: '/contact', priority: 0.8 },
    { path: '/faq', priority: 0.7 },
    { path: '/photos', priority: 0.6 },
  ]

  return pages.flatMap(({ path, priority }) =>
    languages.map(language => ({
      url: absoluteUrl(language, path),
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: language === 'en' ? priority : Math.max(priority - 0.1, 0.1),
      alternates: { languages: { en: absoluteUrl('en', path), es: absoluteUrl('es', path) } },
    }))
  )
}
