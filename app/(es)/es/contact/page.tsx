import ContactContent from '@/components/pages/contact-content'
import { pageMetadata, seoFor } from '@/lib/seo'

export const metadata = pageMetadata('es', '/contact', seoFor('es').pages.contact)

export default function Page() {
  return <ContactContent />
}
