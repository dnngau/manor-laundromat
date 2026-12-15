import type { CSSProperties } from "react";
import type { Metadata } from "next";
import "./globals.css";
import ScrollRestoration from "@/components/ui/scroll-restoration";
import Footer from "@/components/ui/footer";
import { LanguageProvider } from "@/lib/language-context";
import { site } from "@/sites";

const assets = `/sites/${site.id}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Sites that have not launched stay out of search results.
  robots: site.launched ? undefined : { index: false, follow: false },
  icons: {
    icon: [
      { url: `${assets}/favicon.ico`, sizes: "any" },
      { url: `${assets}/icon.png`, type: "image/png" },
    ],
    apple: `${assets}/apple-icon.png`,
  },
  title: {
    default: site.seo.title,
    template: site.seo.titleTemplate,
  },
  description: site.seo.description,
  alternates: { canonical: site.url },
  openGraph: {
    siteName: site.name,
    locale: "en_US",
    type: "website",
    url: site.url,
    title: site.seo.title,
    description: site.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.twitterDescription,
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Laundry",
  name: site.name,
  image: `${site.url}${site.logo.src}`,
  url: site.url,
  telephone: site.phone.e164,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  geo: site.geo && {
    "@type": "GeoCoordinates",
    latitude: site.geo.latitude,
    longitude: site.geo.longitude,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: site.hours.startTime,
      closes: site.hours.endTime,
    },
  ],
  priceRange: site.seo.priceRange,
  amenityFeature: site.seo.amenities.map((name) => ({
    "@type": "LocationFeatureSpecification",
    name,
    value: true,
  })),
  sameAs: [site.instagram?.url, site.facebook?.url, site.maps.placeUrl].filter(Boolean),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={site.theme as CSSProperties}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="antialiased flex flex-col min-h-screen">
        {!site.launched && (
          <p className="bg-amber-300 px-4 py-2 text-center text-sm font-semibold text-amber-950">
            Preview — this site is not live yet. Details marked TBD are placeholders.
          </p>
        )}
        <LanguageProvider>
          <ScrollRestoration />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
