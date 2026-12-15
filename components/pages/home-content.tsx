'use client'

import Navbar from '@/components/shadcn-studio/blocks/navbar-component-03/navbar-component-03'
import HeroSection from '@/components/shadcn-studio/blocks/hero-section-33/hero-section-33'
import Features from '@/components/shadcn-studio/blocks/features-section-13/features-section-13'
import Pricing from '@/components/shadcn-studio/blocks/pricing-component-05/pricing-component-05'
import BonusSection from '@/components/bonus-section'
import DryerPricing from '@/components/dryer-pricing'
import HomeIntro from '@/components/home-intro'
import LocationSection from '@/components/location-section'
import ServicesSection from '@/components/services-section'
import Testimonials from '@/components/shadcn-studio/blocks/testimonials-component-04/testimonials-component-04'
import { hasServices } from '@/lib/services'
import { site } from '@/sites'

export default function HomeContent() {
  return (
    <div className='min-h-screen bg-background'>
      <Navbar />

      <main className='flex flex-col'>
        <div className='bg-background bubble-bg'>
          <HeroSection />
          <HomeIntro />
        </div>

        {site.reviews && (
          <div className='bg-muted'>
            <Testimonials />
          </div>
        )}

        <div className='bg-background bubble-bg'>
          <Pricing />
        </div>

        <div className='bg-muted'>
          <DryerPricing />
        </div>

        {site.reloadBonus && (
          <div className='bg-background bubble-bg'>
            <BonusSection />
          </div>
        )}

        {hasServices && (
          <div className='bg-muted'>
            <ServicesSection />
          </div>
        )}

        <div className={hasServices ? 'bg-background bubble-bg' : 'bg-muted'}>
          {/* White backing keeps the bubble pattern in the side margins only. */}
          <div className={hasServices ? 'bg-background mx-auto max-w-7xl' : undefined}>
            <Features />
          </div>
        </div>

        <div className={hasServices ? 'bg-muted' : 'bg-background'}>
          <div className='mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8 lg:py-24'>
            <LocationSection />
          </div>
        </div>
      </main>
    </div>
  )
}
