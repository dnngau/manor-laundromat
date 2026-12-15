import FAQPage from '@/components/pages/faq-page'
import { pageMetadata, seoFor } from '@/lib/seo'

export const metadata = pageMetadata('en', '/faq', seoFor('en').pages.faq)

export default function Page() {
  return <FAQPage language='en' />
}
