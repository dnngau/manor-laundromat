import ContactContent from '@/components/pages/contact-content'
import { pageMetadata, seoFor } from '@/lib/seo'

export const metadata = pageMetadata('en', '/contact', seoFor('en').pages.contact)

export default function Page() {
  return <ContactContent />
}
