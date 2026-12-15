import HoursLocationContent from '@/components/pages/hours-location-content'
import { pageMetadata, seoFor } from '@/lib/seo'

export const metadata = pageMetadata('en', '/hours-location', seoFor('en').pages.hoursLocation)

export default function Page() {
  return <HoursLocationContent />
}
