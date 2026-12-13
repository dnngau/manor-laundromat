import ContactContent from './contact-content'
import { site } from '@/sites'

export const metadata = {
  ...site.seo.pages.contact,
  alternates: { canonical: `${site.url}/contact` },
}

export default function ContactPage() {
  return <ContactContent />
}
