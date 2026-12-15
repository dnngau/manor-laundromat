'use client'

import { MapPinIcon, PhoneIcon } from 'lucide-react'
import { seoFor } from '@/lib/seo'
import { getHomeIntro } from '@/lib/services'
import { useLanguage } from '@/lib/language-context'
import { site } from '@/sites'

// The homepage's opening lines: the <h1>, why to choose this laundromat, and
// the address and phone number, all near the top of the page.
const HomeIntro = () => {
  const { language } = useLanguage()
  const intro = getHomeIntro(language)

  return (
    // White backing, as wide as the photo carousel above, so the bubble
    // pattern never sits behind the text.
    <section className='bg-background px-4 pt-2 pb-10 text-center sm:px-6 sm:pt-8 sm:pb-14 md:mx-auto md:max-w-5xl'>
      <div className='mx-auto max-w-4xl'>
        <h1 className='text-2xl font-semibold sm:text-3xl lg:text-4xl'>{seoFor(language).homeHeading}</h1>
        {intro && <p className='text-muted-foreground mt-4 text-lg leading-relaxed'>{intro}</p>}
        <p className='mt-5 flex flex-col items-center justify-center gap-x-6 gap-y-2 font-semibold sm:flex-row'>
          <a
            href={site.maps.directionsUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-primary inline-flex items-center gap-1.5'
          >
            <MapPinIcon className='size-4 shrink-0' aria-hidden='true' />
            {site.address.full}
          </a>
          <a href={`tel:${site.phone.tel}`} className='hover:text-primary inline-flex items-center gap-1.5'>
            <PhoneIcon className='size-4 shrink-0' aria-hidden='true' />
            {site.phone.display}
          </a>
        </p>
      </div>
    </section>
  )
}

export default HomeIntro
