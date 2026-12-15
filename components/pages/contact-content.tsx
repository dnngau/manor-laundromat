'use client'

import Navbar from '@/components/shadcn-studio/blocks/navbar-component-03/navbar-component-03'
import { site } from '@/sites'
import { FacebookIcon, InstagramIcon, MapPinIcon, NavigationIcon, PhoneIcon, StarIcon } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import { translations } from '@/lib/translations'

export default function ContactContent() {
  const { language } = useLanguage()
  const t = translations[language]

  const contactItems = [
    {
      icon: PhoneIcon,
      label: t.contact.labels.phone,
      content: (
        <a href={`tel:${site.phone.tel}`} className='text-primary hover:underline'>
          {site.phone.display}
        </a>
      ),
    },
    {
      icon: MapPinIcon,
      label: t.contact.labels.address,
      content: <span>{site.address.full}</span>,
    },
    {
      icon: NavigationIcon,
      label: t.contact.labels.directions,
      content: (
        <a
          href={site.maps.directionsUrl}
          target='_blank'
          rel='noopener noreferrer'
          className='text-primary hover:underline'
        >
          {t.contact.directionsLink}
        </a>
      ),
    },
    ...(site.instagram
      ? [
          {
            icon: InstagramIcon,
            label: t.contact.labels.instagram,
            content: (
              <a
                href={site.instagram.url}
                target='_blank'
                rel='noopener noreferrer'
                className='text-primary hover:underline'
              >
                @{site.instagram.handle}
              </a>
            ),
          },
        ]
      : []),
    ...(site.facebook
      ? [
          {
            icon: FacebookIcon,
            label: t.contact.labels.facebook,
            content: (
              <a
                href={site.facebook.url}
                target='_blank'
                rel='noopener noreferrer'
                className='text-primary hover:underline'
              >
                {site.name}
              </a>
            ),
          },
        ]
      : []),
  ]

  return (
    <div className='min-h-screen bg-background bubble-bg'>
      <Navbar />
      <main className='mx-auto max-w-2xl bg-background px-4 py-16 sm:px-6'>
        <h1 className='mb-10 text-3xl font-semibold'>{t.contact.heading}</h1>

        {site.reviews && (
          <div className='mb-8 rounded-xl border bg-card p-6 flex items-start gap-4'>
            <div className='flex size-10 shrink-0 items-center justify-center rounded-full bg-brand/10'>
              <StarIcon className='size-5 text-brand' />
            </div>
            <div className='flex flex-col gap-1'>
              <span className='text-xs font-medium uppercase tracking-wide text-slate-400'>{t.contact.reviewBadge}</span>
              <p className='text-base font-medium'>{t.contact.reviewTitle}</p>
              <p className='text-sm text-muted-foreground'>{t.contact.reviewSubtitle}</p>
              <a
                href={site.reviews.reviewUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline'
              >
                {t.contact.reviewLink}
              </a>
            </div>
          </div>
        )}

        <div className='divide-y divide-border rounded-xl border bg-card'>
          {contactItems.map(({ icon: Icon, label, content }) => (
            <div key={label} className='flex items-center gap-4 px-6 py-5'>
              <div className='flex size-10 shrink-0 items-center justify-center rounded-full bg-brand/10'>
                <Icon className='size-5 text-brand' />
              </div>
              <div className='flex flex-col gap-0.5'>
                <span className='text-xs font-medium uppercase tracking-wide text-slate-400'>{label}</span>
                <span className='text-base font-medium'>{content}</span>
              </div>
            </div>
          ))}
        </div>

        <div className='mt-8 overflow-hidden rounded-2xl border border-border'>
          <iframe
            title={`${site.name} Location on Google Maps`}
            src={site.maps.embedUrl}
            className='h-72 w-full border-0 sm:h-96'
            loading='lazy'
            referrerPolicy='no-referrer-when-downgrade'
            allowFullScreen
          />
        </div>
      </main>
    </div>
  )
}
