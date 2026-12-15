import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ServiceContent from './service-content'
import { servicePages } from '@/lib/services'
import { site } from '@/sites'

type Props = { params: Promise<{ slug: string }> }

// One static page per service in sites/<id>/content.ts; any other slug is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return servicePages.map(page => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = servicePages.find(candidate => candidate.slug === slug)
  if (!page) return {}

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `${site.url}/services/${page.slug}` },
  }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const page = servicePages.find(candidate => candidate.slug === slug)
  if (!page) notFound()

  const url = `${site.url}/services/${page.slug}`
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: page.name,
        description: page.description,
        url,
        areaServed: `${site.address.city}, ${site.address.region}`,
        provider: { '@type': 'Laundry', name: site.name, url: site.url, telephone: site.phone.e164 },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.url}/services` },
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
