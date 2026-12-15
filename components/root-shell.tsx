import type { CSSProperties, ReactNode } from 'react'
import '@/app/globals.css'
import GoogleTag from '@/components/google-tag'
import ScrollRestoration from '@/components/ui/scroll-restoration'
import Footer from '@/components/ui/footer'
import { LanguageProvider } from '@/lib/language-context'
import type { Language } from '@/lib/language'
import { site } from '@/sites'

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'Laundry',
  name: site.name,
  image: `${site.url}${site.logo.src}`,
  url: site.url,
  telephone: site.phone.e164,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  geo: site.geo && {
    '@type': 'GeoCoordinates',
    latitude: site.geo.latitude,
    longitude: site.geo.longitude,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: site.hours.startTime,
      closes: site.hours.endTime,
    },
  ],
  priceRange: site.seo.priceRange,
  amenityFeature: site.seo.amenities.map(name => ({
    '@type': 'LocationFeatureSpecification',
    name,
    value: true,
  })),
  sameAs: [site.instagram?.url, site.facebook?.url, site.maps.placeUrl].filter(Boolean),
}

// Track only real visitors: the production deployment of a launched site.
// Vercel preview deployments (VERCEL_ENV=preview) and local dev are left out.
const isLiveSite =
  site.launched && (process.env.VERCEL_ENV ? process.env.VERCEL_ENV === 'production' : process.env.NODE_ENV === 'production')
const googleTagId = isLiveSite ? site.googleTagId : undefined

// The <html> document shared by both root layouts: app/(en)/layout.tsx and
// app/(es)/es/layout.tsx. Each language has its own root layout so that the
// server can send the right <html lang>.
export default function RootShell({ language, children }: { language: Language; children: ReactNode }) {
  return (
    <html lang={language} style={site.theme as CSSProperties}>
      <body className='antialiased flex flex-col min-h-screen'>
        <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
        {!site.launched && (
          <p className='bg-amber-300 px-4 py-2 text-center text-sm font-semibold text-amber-950'>
            Preview — this site is not live yet. Details marked TBD are placeholders.
          </p>
        )}
        <LanguageProvider language={language}>
          <ScrollRestoration />
          {children}
          <Footer />
        </LanguageProvider>
        {googleTagId && <GoogleTag tagId={googleTagId} conversions={site.googleConversions} />}
      </body>
    </html>
  )
}
