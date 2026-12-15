'use client'

import { useLanguage } from '@/lib/language-context'
import { translations } from '@/lib/translations'
import { site } from '@/sites'

const DryerPricing = () => {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section className='container mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8 lg:py-24'>
      <div className='flex flex-col items-center gap-4'>
        <h2 className='text-center text-2xl font-semibold sm:text-3xl lg:text-4xl'>{t.dryers.heading}</h2>
        <p className='text-muted-foreground text-center text-lg sm:text-xl'>
          {site.dryerPricing ? t.dryers.subheading : t.comingSoon}
        </p>
      </div>
      {site.dryerPricing && (
        <div className='mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6'>
          <div className='bg-background border-border flex w-full max-w-xs flex-col items-center gap-2 rounded-2xl border px-8 py-8 shadow-sm'>
            <span className='text-muted-foreground text-sm font-semibold uppercase tracking-widest'>{t.dryers.startLabel}</span>
            <span className='text-4xl font-bold'>{site.dryerPricing.startPrice}</span>
            <span className='text-muted-foreground font-medium'>{t.dryers.startDuration}</span>
          </div>
          <div className='bg-background border-border flex w-full max-w-xs flex-col items-center gap-2 rounded-2xl border px-8 py-8 shadow-sm'>
            <span className='text-muted-foreground text-sm font-semibold uppercase tracking-widest'>{t.dryers.addTimeLabel}</span>
            <span className='text-4xl font-bold'>{site.dryerPricing.addTimePrice}</span>
            <span className='text-muted-foreground font-medium'>{t.dryers.addTimeDuration}</span>
          </div>
        </div>
      )}
    </section>
  )
}

export default DryerPricing
