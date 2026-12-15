import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ServiceContent from './service-content'
import type { Language } from '@/lib/language'
import { absoluteUrl, pageMetadata } from '@/lib/seo'
import { getServices, servicePages } from '@/lib/services'
import { uiStrings } from '@/lib/ui-strings'
import { site } from '@/sites'

// Shared by app/(en)/services/[slug] and app/(es)/es/services/[slug].

export function serviceStaticParams() {
  return servicePages.map(page => ({ slug: page.slug }))
}

const findService = (language: Language, slug: string) =>
  getServices(language)?.pages.find(candidate => candidate.slug === slug)

export function serviceMetadata(language: Language, slug: string): Metadata {
  const page = findService(language, slug)
  if (!page) return {}
  return pageMetadata(language, `/services/${page.slug}`, { title: page.title, description: page.description })
}

export default function ServicePage({ language, slug }: { language: Language; slug: string }) {
  const page = findService(language, slug)
  if (!page) notFound()

  const labels = uiStrings[language].services
  const url = absoluteUrl(language, `/services/${page.slug}`)
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: page.name,
        description: page.description,
        url,
        inLanguage: language,
        areaServed: `${site.address.city}, ${site.address.region}`,
        provider: { '@type': 'Laundry', name: site.name, url: site.url, telephone: site.phone.e164 },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: labels.breadcrumbHome, item: absoluteUrl(language, '/') },
          { '@type': 'ListItem', position: 2, name: labels.breadcrumbServices, item: absoluteUrl(language, '/services') },
          { '@type': 'ListItem', position: 3, name: page.name, item: url },
        ],
      },
    ],
  }

  return (
    <>
      <ServiceContent slug={page.slug} />
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  )
}
