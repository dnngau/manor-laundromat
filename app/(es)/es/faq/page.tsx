import FAQPage from '@/components/pages/faq-page'
import { pageMetadata, seoFor } from '@/lib/seo'

export const metadata = pageMetadata('es', '/faq', seoFor('es').pages.faq)

export default function Page() {
  return <FAQPage language='es' />
}
