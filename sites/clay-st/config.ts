import type { SiteConfig } from '../types'

const assets = '/sites/clay-st'

// Values marked TBD are placeholders until the owner supplies the real ones.
// Search the sites/clay-st folder for "TBD" to find every one before launch.
export const config: SiteConfig = {
  id: 'clay-st',
  name: 'Clay St. Laundromat',
  // TBD: replace with the real domain once it is chosen.
  url: 'https://clay-st-laundromat.vercel.app',
  // Flip to true at launch, after the TBD values are filled in.
  launched: false,
  // TBD: placeholder phone number.
  phone: { display: '(000) 000-0000', tel: '0000000000', e164: '+10000000000' },
  address: {
    street: '24 W Clay St',
    city: 'Lancaster',
    region: 'PA',
    postalCode: '17603',
    country: 'US',
    full: '24 W Clay St, Lancaster, PA 17603',
  },
  // TBD: add geo coordinates from the Google Business Profile.
  hours: {
    startTime: '07:30',
    endTime: '23:00',
    startLabel: '7:30 AM',
    endLabel: '11:00 PM',
    startLabelShort: '7:30 AM',
    endLabelShort: '11 PM',
  },
  maps: {
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=24+W+Clay+St%2C+Lancaster%2C+PA+17603',
    embedUrl:
      'https://www.google.com/maps?q=24+W+Clay+St+Lancaster+PA+17603&z=15&output=embed&gestureHandling=greedy',
    // TBD: placeUrl, once there is a Google Business Profile.
  },
  // TBD: instagram, reviews. Both sections stay hidden until they are added.
  logo: { src: `${assets}/logo.png`, width: 3000, height: 508 },
  // TBD: placeholder photos.
  heroSlides: [
    { src: `${assets}/gallery/placeholder-1.jpeg`, alt: 'Placeholder for a photo of the Clay St. Laundromat storefront' },
    { src: `${assets}/gallery/placeholder-2.jpeg`, alt: 'Placeholder for a photo of the washers at Clay St. Laundromat' },
    { src: `${assets}/gallery/placeholder-3.jpeg`, alt: 'Placeholder for a photo of the dryers at Clay St. Laundromat' },
  ],
  galleryPhotos: [
    { src: `${assets}/gallery/placeholder-1.jpeg`, alt: 'Placeholder for a photo of the Clay St. Laundromat storefront' },
    { src: `${assets}/gallery/placeholder-2.jpeg`, alt: 'Placeholder for a photo of the washers at Clay St. Laundromat' },
    { src: `${assets}/gallery/placeholder-3.jpeg`, alt: 'Placeholder for a photo of the dryers at Clay St. Laundromat' },
  ],
  featureIcons: ['coins', 'clock', 'pin', 'washer', 'sparkles', 'sparkles'],
  // TBD: dryerPricing. The dryer section says "coming soon" until it is added.
  // Coin operated, so there is no reloadBonus.
  // Colors taken from the storefront sign: navy lettering and bright blue.
  theme: {
    '--brand': '#11305c',
    '--brand-dark': '#0b2140',
    '--primary': '#1570ad',
    '--ring': '#1570ad',
    '--secondary-foreground': '#11305c',
    '--accent-foreground': '#11305c',
  },
  seo: {
    title: 'Clay St. Laundromat | Coin Laundry in Lancaster, PA',
    titleTemplate: '%s | Clay St. Laundromat Lancaster, PA',
    description:
      'Coin-operated self-service laundromat in Lancaster, PA. Open daily 7:30AM–11PM at 24 W Clay St.',
    twitterDescription: 'Coin-operated self-service laundromat in Lancaster, PA. Open daily 7:30AM–11PM.',
    homeHeading: 'Clay St. Laundromat — Coin-Operated Laundry in Lancaster, PA',
    ogImageAlt: 'Clay St. Laundromat — Coin Laundry in Lancaster, PA',
    // TBD: amenities (Wi-Fi, parking, and so on).
    amenities: [],
    pages: {
      contact: {
        title: 'Contact Us',
        description: 'Contact Clay St. Laundromat in Lancaster, PA. Find us at 24 W Clay St, Lancaster, PA 17603.',
      },
      faq: {
        title: 'FAQ',
        description: 'Frequently asked questions about Clay St. Laundromat in Lancaster, PA — hours, payment, and more.',
      },
      hoursLocation: {
        title: 'Hours & Location',
        description:
          'Clay St. Laundromat is open daily 7:30AM–11PM at 24 W Clay St, Lancaster, PA 17603. Get directions and find us on Google Maps.',
      },
      photos: {
        title: 'Photos',
        description: 'See inside Clay St. Laundromat in Lancaster, PA.',
      },
    },
  },
  legacyRedirects: [],
}
