'use client'

import Link from 'next/link'
import { useLanguage } from '@/lib/language-context'
import { translations } from '@/lib/translations'
import { hasServices } from '@/lib/services'
import { site, sisterSites } from '@/sites'

const linkHrefs = ['/', '/hours-location', '/services', '/faq', '/contact'].filter(
  href => href !== '/services' || hasServices
)

export default function Footer() {
  const { language, href: localized } = useLanguage()
  const t = translations[language]

  return (
    <footer className='bg-brand-dark text-white mt-auto'>
      <div className='mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8'>
        <div className='flex flex-col gap-6 sm:flex-row sm:justify-between'>

          <div className='flex flex-col gap-1.5 text-sm'>
            <span className='font-semibold text-white'>{site.name}</span>
            <address className='not-italic text-white/60'>
              <a
                href={site.maps.directionsUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='hover:text-white transition-colors'
              >
                {site.address.full}
              </a>
            </address>
            <a
              href={`tel:${site.phone.tel}`}
              className='text-white/60 hover:text-white transition-colors'
            >
              {site.phone.display}
            </a>
            <span className='text-white/60'>{t.hoursLabel}: {site.hours.startLabel} – {site.hours.endLabel}</span>
          </div>

          <nav aria-label='Footer navigation'>
            <ul className='flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60'>
              {linkHrefs.map(href => (
                <li key={href}>
                  <Link href={localized(href)} className='hover:text-white transition-colors'>
                    {t.footer.links[href]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

        </div>

        {sisterSites.length > 0 && (
          <p className='mt-8 text-sm text-white/60'>
            {t.footer.sisterLocations}:{' '}
            {sisterSites.map((sister, index) => (
              <span key={sister.url}>
                {index > 0 && ' · '}
                <a href={sister.url} className='hover:text-white transition-colors underline underline-offset-2'>
                  {sister.name}
                </a>
              </span>
            ))}
          </p>
        )}

        <p className='mt-8 text-xs text-white/40'>
          &copy; {new Date().getFullYear()} {site.name}. {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}
