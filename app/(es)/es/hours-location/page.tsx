import HoursLocationContent from '@/components/pages/hours-location-content'
import { pageMetadata, seoFor } from '@/lib/seo'

export const metadata = pageMetadata('es', '/hours-location', seoFor('es').pages.hoursLocation)

export default function Page() {
  return <HoursLocationContent />
}
