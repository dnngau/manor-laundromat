'use client'

import Navbar from '@/components/shadcn-studio/blocks/navbar-component-03/navbar-component-03'
import LocationSection from '@/components/location-section'
import { useLanguage } from '@/lib/language-context'
import { translations } from '@/lib/translations'

export default function HoursLocationContent() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <div className='min-h-screen bg-background bubble-bg'>
      <Navbar />
      <main className='mx-auto max-w-7xl bg-background px-4 py-12 sm:px-6 lg:px-8'>
        <h1 className='text-3xl font-semibold'>{t.hoursLocation.heading}</h1>
        <p className='text-muted-foreground mt-3 text-lg'>{t.hoursLocation.subheading}</p>

        <div className='mt-8'>
          <LocationSection />
        </div>
      </main>
    </div>
  )
}
