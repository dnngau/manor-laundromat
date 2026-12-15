import { notFound } from 'next/navigation'
import ServicesContent from './services-content'
import { hasServices } from '@/lib/services'
import { site } from '@/sites'

export const metadata = {
  ...site.seo.pages.services,
  alternates: { canonical: `${site.url}/services` },
}

export default function ServicesPage() {
  if (!hasServices) notFound()

  return <ServicesContent />
}
