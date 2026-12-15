'use client'

import Navbar from '@/components/shadcn-studio/blocks/navbar-component-03/navbar-component-03'
import ServicesSection from '@/components/services-section'

export default function ServicesContent() {
  return (
    <div className='min-h-screen bg-background bubble-bg'>
      <Navbar />
      <main className='bg-background'>
        <ServicesSection as='h1' />
      </main>
    </div>
  )
}
