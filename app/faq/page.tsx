import FAQContent from './faq-content'
import { translations } from '@/lib/translations'
import { site } from '@/sites'

export const metadata = {
  ...site.seo.pages.faq,
  alternates: { canonical: `${site.url}/faq` },
}

// Built from the same English FAQ text the page renders, so the two can't drift apart.
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: translations.en.faq.tabs.flatMap(tab =>
    tab.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer.replaceAll('{{instagram}}', site.instagram ? `@${site.instagram.handle}` : '') },
    }))
  ),
}

export default function FAQPage() {
  return (
    <>
      <FAQContent />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  )
}
