import { servicePages } from '@/lib/services'
import { site } from '@/sites'
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url
  const services: MetadataRoute.Sitemap =
    servicePages.length > 0
      ? [
          { url: `${baseUrl}/services`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
          ...servicePages.map(page => ({
            url: `${baseUrl}/services/${page.slug}`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
          })),
        ]
      : []

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'monthly', priority: 1.0 },
    { url: `${baseUrl}/hours-location`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    ...services,
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/faq`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/photos`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
  ]
}
