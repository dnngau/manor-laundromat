import HoursLocationContent from './hours-location-content'
import { site } from '@/sites'

export const metadata = {
  ...site.seo.pages.hoursLocation,
  alternates: { canonical: `${site.url}/hours-location` },
}

export default function HoursLocationPage() {
  return <HoursLocationContent />
}
