'use client'

import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { getServices } from '@/lib/services'
import { useLanguage } from '@/lib/language-context'
import { translations } from '@/lib/translations'

// Cards linking to each /services/<slug> page. `as` picks the heading level:
// h2 on the homepage, h1 on /services. `exclude` drops the page being viewed.
const ServicesSection = ({ as: Heading = 'h2', exclude }: { as?: 'h1' | 'h2'; exclude?: string }) => {
  const { language, href } = useLanguage()
  const t = translations[language]
  const services = getServices(language)

  if (!services) return null

  const pages = services.pages.filter(page => page.slug !== exclude)
  const CardHeading = Heading === 'h1' ? 'h2' : 'h3'

  return (
    <section className='mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8 lg:py-24'>
      <div className='mb-10 space-y-4 text-center sm:mb-14'>
        <Heading className='text-2xl font-semibold sm:text-3xl lg:text-4xl'>
          {exclude ? t.services.moreServices : services.heading}
        </Heading>
        {!exclude && <p className='text-muted-foreground mx-auto max-w-3xl text-lg sm:text-xl'>{services.subheading}</p>}
      </div>

      <div className={`grid gap-6 sm:grid-cols-2 ${pages.length > 2 ? 'lg:grid-cols-3' : ''}`}>
        {pages.map(page => (
          <Card key={page.slug} className='hover:border-brand h-full border shadow-none transition-all duration-300 hover:shadow-md'>
            <CardContent className='flex h-full flex-col gap-3'>
              <CardHeading className='text-lg font-semibold'>
                <Link href={href(`/services/${page.slug}`)} className='hover:text-primary'>
                  {page.name}
                </Link>
              </CardHeading>
              <p className='text-muted-foreground leading-relaxed'>{page.summary}</p>
              <Link
                href={href(`/services/${page.slug}`)}
                aria-label={`${t.services.learnMore}: ${page.name}`}
                className='text-primary mt-auto inline-flex items-center gap-1.5 font-semibold hover:underline'
              >
                {t.services.learnMore}
                <ArrowRightIcon className='size-4' aria-hidden='true' />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

export default ServicesSection
