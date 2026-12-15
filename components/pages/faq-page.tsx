import FAQContent from './faq-content'
import type { Language } from '@/lib/language'
import { translations } from '@/lib/translations'
import { site } from '@/sites'

// Built from the same FAQ text the page renders, so the two can't drift apart.
export default function FAQPage({ language }: { language: Language }) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: language,
    mainEntity: translations[language].faq.tabs.flatMap(tab =>
      tab.faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer.replaceAll('{{instagram}}', site.instagram ? `@${site.instagram.handle}` : ''),
        },
      }))
    ),
  }

  return (
    <>
      <FAQContent />
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  )
}
