import { notFound } from 'next/navigation'
import ServicesContent from '@/components/pages/services-content'
import { pageMetadata, seoFor } from '@/lib/seo'
import { hasServices } from '@/lib/services'

export const metadata = pageMetadata('en', '/services', seoFor('en').pages.services)

export default function Page() {
  if (!hasServices) notFound()

  return <ServicesContent />
}
