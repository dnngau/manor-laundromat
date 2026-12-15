'use client'

import Link from 'next/link'
import Navbar from '@/components/shadcn-studio/blocks/navbar-component-03/navbar-component-03'
import Pricing from '@/components/shadcn-studio/blocks/pricing-component-05/pricing-component-05'
import BonusSection from '@/components/bonus-section'
import DryerPricing from '@/components/dryer-pricing'
import ServicesSection from '@/components/services-section'
import { getServices } from '@/lib/services'
import { useLanguage } from '@/lib/language-context'
import { translations } from '@/lib/translations'
import { site } from '@/sites'

export default function ServiceContent({ slug }: { slug: string }) {
  const { language, href } = useLanguage()
  const t = translations[language]
  const page = getServices(language)?.pages.find(candidate => candidate.slug === slug)

  if (!page) return null

  const largeWashers = t.pricing.plans.filter(plan => plan.features.comforterFriendly === true)

  return (
    <div className='min-h-screen bg-background bubble-bg'>
      <Navbar />
      <main className='bg-background'>
        <div className='mx-auto max-w-3xl px-4 pt-10 sm:px-6 lg:px-8'>
          <nav aria-label='Breadcrumb' className='text-muted-foreground text-sm'>
            <ol className='flex flex-wrap items-center gap-x-2 gap-y-1'>
              <li>
                <Link href={href('/')} className='hover:text-primary'>
                  {t.services.breadcrumbHome}
                </Link>
              </li>
              <li aria-hidden='true'>/</li>
              <li>
                <Link href={href('/services')} className='hover:text-primary'>
                  {t.services.breadcrumbServices}
                </Link>
              </li>
              <li aria-hidden='true'>/</li>
              <li aria-current='page' className='text-foreground font-medium'>
                {page.name}
              </li>
            </ol>
          </nav>

          <h1 className='mt-6 text-3xl font-semibold sm:text-4xl'>{page.heading}</h1>
          <p className='text-muted-foreground mt-4 text-lg leading-relaxed sm:text-xl'>{page.intro}</p>
        </div>

        {page.show === 'prices' && (
          <>
            <Pricing />
            <div className='bg-muted'>
              <DryerPricing />
            </div>
            {site.reloadBonus && <BonusSection />}
          </>
        )}

        <div className='mx-auto max-w-3xl px-4 pb-4 sm:px-6 lg:px-8'>
          {page.show === 'largeWashers' && largeWashers.length > 0 && (
            <section className='mt-10'>
              <h2 className='text-2xl font-semibold'>{t.services.largeWashersHeading}</h2>
              <ul className='mt-5 grid gap-4 sm:grid-cols-2'>
                {largeWashers.map(plan => (
                  <li key={plan.name} className='border-border bg-card rounded-2xl border p-6'>
                    <p className='text-lg font-semibold'>{plan.name}</p>
                    <p className='mt-1'>
                      <span className='text-3xl font-bold'>{plan.price}</span>{' '}
                      <span className='text-muted-foreground font-medium'>{plan.period}</span>
                    </p>
                    <p className='text-muted-foreground mt-3'>{plan.features.idealFor}</p>
                    <p className='text-muted-foreground text-sm'>
                      {plan.features.machinesAvailable} {t.services.unitsInStore}
                    </p>
                  </li>
                ))}
              </ul>
              <p className='mt-5'>
                <Link href={href('/services/laundromat-prices')} className='text-primary font-semibold hover:underline'>
                  {t.services.seeAllPrices}
                </Link>
              </p>
            </section>
          )}

          {page.sections.map(section => (
            <section key={section.heading} className='mt-10'>
              <h2 className='text-2xl font-semibold'>{section.heading}</h2>
              {section.paragraphs?.map(paragraph => (
                <p key={paragraph} className='mt-4 text-lg leading-relaxed'>
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className='mt-4 list-disc space-y-2 pl-6 text-lg leading-relaxed'>
                  {section.bullets.map(bullet => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className='border-border bg-card mt-12 rounded-2xl border p-6 text-center sm:p-8'>
            <h2 className='text-2xl font-semibold'>{t.services.ctaHeading}</h2>
            <p className='text-muted-foreground mt-2 text-lg'>
              {site.address.full} · {t.hoursLabel} {site.hours.startLabel} – {site.hours.endLabel}
            </p>
            <div className='mt-6 flex flex-wrap justify-center gap-3'>
              <a
                href={site.maps.directionsUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='bg-primary text-primary-foreground inline-flex items-center rounded-lg px-5 py-2.5 font-medium'
              >
                {t.hero.getDirections}
              </a>
              <a
                href={`tel:${site.phone.tel}`}
                className='border-border inline-flex items-center rounded-lg border px-5 py-2.5 font-medium'
              >
                {t.services.call} {site.phone.display}
              </a>
            </div>
          </section>
        </div>

        <ServicesSection exclude={page.slug} />
      </main>
    </div>
  )
}
