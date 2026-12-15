import type { SiteConfig } from '../types'

const assets = '/sites/manor'

export const config: SiteConfig = {
  id: 'manor',
  name: 'Manor Laundromat',
  url: 'https://www.manor-laundromat.com',
  launched: true,
  phone: { display: '(717) 925-7480', tel: '7179257480', e164: '+17179257480' },
  address: {
    street: '876 Manor Street',
    city: 'Lancaster',
    region: 'PA',
    postalCode: '17603',
    country: 'US',
    full: '876 Manor Street, Lancaster, PA 17603',
  },
  geo: { latitude: 40.0301253, longitude: -76.3215306 },
  hours: {
    startTime: '06:00',
    endTime: '22:00',
    startLabel: '6:00 AM',
    endLabel: '10:00 PM',
    startLabelShort: '6 AM',
    endLabelShort: '10 PM',
  },
  maps: {
    directionsUrl: 'https://maps.app.goo.gl/y92K6Nwp8c91Cg1k8',
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3050!2d-76.3215306!3d40.0301253!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c6253d6c6d3dff%3A0xe98c4476e7c3780b!2sManor%20Laundromat!5e0!3m2!1sen!2sus!4v1765800000000!5m2!1sen!2sus',
    placeUrl: 'https://www.google.com/maps?cid=16828901185061877771',
  },
  instagram: { handle: 'manor_laundromat', url: 'https://www.instagram.com/manor_laundromat/' },
  facebook: { url: 'https://www.facebook.com/profile.php?id=61566273212317' },
  // The Google Ads account's tag (Google Ads > Tools > Data manager > Google tag).
  googleTagId: 'AW-18080659534',
  // Google Ads > Goals > Conversions: "Website phone tap" and "Website directions click".
  googleConversions: {
    phoneTap: 'AW-18080659534/iNgHCM3dnc0dEM7ww61D',
    directionsClick: 'AW-18080659534/o5lWCNDdnc0dEM7ww61D',
  },
  // Quotes are excerpts copied verbatim from public Google reviews (all 5 stars, checked 2026-11-08).
  reviews: {
    rating: 4.9,
    // Rating and count checked on the Google listing 2026-12-15.
    count: 20,
    reviewUrl: 'https://g.page/r/CQt4w-d2RIzpEBM/review',
    reviews: [
      {
        name: 'Jerran N.',
        rating: 5,
        content:
          'Newly Renovated, I have known this place for years and it recently got a complete overhaul. Nice card system for paying. Large washers and helpful staff.',
      },
      {
        name: 'Evy S.',
        rating: 5,
        content:
          'This laundromat is very clean and the washers/dryers work great! We are very appreciative of them and definitely recommend supporting their business!',
      },
      {
        name: 'Ashley G.',
        rating: 5,
        content:
          "I usually use a different laundry mat thats more money but this one is cheaper I'm very impressed with the prices. I'll be back",
      },
      {
        name: 'Isabella S.',
        rating: 5,
        content:
          'Such a nice laundromat, this by far is the nicest and cleanest one i have been to in a long time! The cards are really nice and easy to load money on too. highly recommend and the prices are affordable!',
      },
      {
        name: 'Molly W.',
        rating: 5,
        content:
          'It’s newly remodeled and super clean. All the machines are brand new and are very efficient. The owner is also very helpful with answering any questions. I will definitely be coming back to do laundry here!',
      },
      {
        name: 'Oscar G.',
        rating: 5,
        content:
          'Great laundry mat. Freshly renovated and large washers and all dryers all large. One cycle drys all your clothes. Owner & wife very kind and loving. Great place to wash clothes',
      },
      {
        name: 'Diana C.',
        rating: 5,
        content: 'Very clean, all the washers smell clean, and there’s plenty of them. Card system is easy to use',
      },
      {
        name: 'Jacob C.',
        rating: 5,
        content:
          "The two times I've been here, I've seen the owners and they have been beyond nice and helpful!! Love the high tech effect of the whole laundromat. I'd definitely recommend anyone coming here and doing wash.",
      },
      {
        name: 'Sonja H.',
        rating: 5,
        content: 'VERY, VERY Clean!!!! Owner is very nice also!!!! Thank you for making the trip AWESOME!!!!',
      },
      {
        name: 'Ismael V.',
        rating: 5,
        content: 'Great place to wash clothes. Clean and fast. Good hospitality',
      },
    ],
  },
  logo: { src: `${assets}/logo.png`, width: 7500, height: 1348 },
  heroSlides: [
    { src: `${assets}/gallery/IMG_0889.jpeg`, alt: 'Exterior storefront of Manor Laundromat at 876 Manor Street, Lancaster PA, with open sign and parking' },
    { src: `${assets}/gallery/IMG_1050.jpeg`, alt: 'Row of 40 lb Dexter washers inside Manor Laundromat in Lancaster, PA with seating area' },
    { src: `${assets}/gallery/IMG_1051.jpeg`, alt: '60 lb and 80 lb large-capacity Dexter washers at Manor Laundromat, Lancaster PA' },
  ],
  galleryPhotos: [
    { src: `${assets}/gallery/IMG_0889.jpeg`, alt: 'Exterior storefront of Manor Laundromat at 876 Manor Street, Lancaster PA with open sign' },
    { src: `${assets}/gallery/IMG_1050.jpeg`, alt: 'Row of 40 lb Dexter washers inside Manor Laundromat in Lancaster, PA with seating area' },
    { src: `${assets}/gallery/IMG_1051.jpeg`, alt: '60 lb and 80 lb large-capacity Dexter washers at Manor Laundromat, Lancaster PA' },
    { src: `${assets}/gallery/IMG_0871.jpeg`, alt: 'Row of 50 lb dryers at Manor Laundromat, Lancaster PA' },
    { src: `${assets}/gallery/IMG_0873.jpeg`, alt: '30 lb front-load washers at Manor Laundromat in Lancaster, PA' },
    { src: `${assets}/gallery/IMG_2342.jpeg`, alt: 'Laundry card kiosk under a "Start Here" sign at Manor Laundromat, Lancaster PA, with English and Spanish instructions' },
    { src: `${assets}/gallery/IMG_1239.jpeg`, alt: 'Laundry soap vending machine stocked with Tide, Gain, and Downy next to Dexter stack dryers at Manor Laundromat, Lancaster PA' },
  ],
  featureIcons: ['washer', 'sparkles', 'card', 'zap', 'wifi', 'pin'],
  dryerPricing: { startPrice: '$1.75', addTimePrice: '+$0.25' },
  reloadBonus: { pay: '$20', get: '$24' },
  theme: { '--brand': '#106090', '--brand-dark': '#0d3d5c' },
  seo: {
    title: 'Manor Laundromat | Laundromat in Lancaster, PA',
    titleTemplate: '%s | Manor Laundromat Lancaster, PA',
    description:
      'Self-service laundromat in Lancaster, PA. Open daily 6AM–10PM. Large-capacity Dexter washers (30–80 lb), dryers, free Wi-Fi, card & cash payment. 876 Manor Street.',
    twitterDescription:
      'Self-service laundromat in Lancaster, PA. Open daily 6AM–10PM. Large-capacity Dexter washers (30–80 lb), dryers, free Wi-Fi, card & cash payment.',
    homeHeading: 'Manor Laundromat — Self-Service Laundry in Lancaster, PA',
    ogImageAlt: 'Manor Laundromat — Laundromat in Lancaster, PA',
    priceRange: '$$',
    amenities: ['Free Wi-Fi', 'Parking', 'Card Payment', 'Climate Control'],
    pages: {
      contact: {
        title: 'Contact Us',
        description:
          'Contact Manor Laundromat in Lancaster, PA. Call (717) 925-7480 or find us at 876 Manor Street, Lancaster, PA 17603.',
      },
      faq: {
        title: 'FAQ',
        description:
          'Frequently asked questions about Manor Laundromat in Lancaster, PA — machine sizes, pricing, payment, and hours.',
      },
      hoursLocation: {
        title: 'Hours & Location',
        description:
          'Manor Laundromat is open daily 6AM–10PM at 876 Manor Street, Lancaster, PA 17603. Get directions and find us on Google Maps.',
      },
      photos: {
        title: 'Photos',
        description:
          'See inside Manor Laundromat in Lancaster, PA — our renovated space, Dexter washers, and clean facilities.',
      },
      services: {
        title: 'Laundry Services',
        description:
          'Laundry services at Manor Laundromat in Lancaster, PA: self-service washers and dryers, comforter and bulky item washing, and clear prices. Open daily 6AM–10PM.',
      },
    },
  },
  // Photos and the logo lived at the site root before the per-location layout.
  legacyRedirects: [
    { source: '/ManorLaundromat_Logo.png', destination: `${assets}/logo.png` },
    { source: '/gallery/:file', destination: `${assets}/gallery/:file` },
    { source: '/hero-carousel-1.jpeg', destination: `${assets}/gallery/IMG_0889.jpeg` },
    { source: '/hero-carousel-2.jpeg', destination: `${assets}/gallery/IMG_1050.jpeg` },
    { source: '/hero-carousel-3.jpeg', destination: `${assets}/gallery/IMG_1051.jpeg` },
  ],
}
