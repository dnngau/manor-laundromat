// Wording shared by every location: button labels, section headings, navigation.
// Anything that names a store, a price, or a place belongs in sites/<id>/content.ts instead.

export const uiStrings = {
  en: {
    languageToggle: 'Español',
    hoursLabel: 'Open Daily',
    nav: {
      '/hours-location': 'Hours & Location',
      '/photos': 'Photos',
      '/#machines-pricing-heading': 'Machines & Pricing',
      '/faq': 'FAQ',
      '/contact': 'Contact',
    },
    hero: {
      getDirections: 'Get Directions',
      viewMorePhotos: 'View More Photos',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
    },
    pricing: {
      heading: 'Washer Sizes & Prices',
      subheading: 'Find the right washer for your laundry needs',
      featureLabels: ['Load Capacity', 'Units in Store', 'Ideal For', 'Comforter Friendly', 'Bulky Items', 'Payment Options'],
      featureKeys: ['loadCapacity', 'machinesAvailable', 'idealFor', 'comforterFriendly', 'bulkyItems', 'paymentOptions'],
      washerLabel: 'Washer',
    },
    dryers: {
      heading: 'Dryer Sizes & Prices',
      startLabel: 'Start',
      addTimeLabel: 'Add Time',
    },
    bonus: {
      badge: 'Reload Bonus',
      youPay: 'You pay',
      youGet: 'You get',
    },
    faq: {
      heading: 'Frequently Asked Questions',
      subheading: 'Everything you need to know for a smooth laundry day',
      notFound: "Didn't find the answer you were looking for?",
      contactLink: 'Contact us',
    },
    testimonials: {
      heading: 'What Our Neighbors Say',
      ratingOn: 'stars on Google',
      reviewsLabel: 'reviews',
      sourceLabel: 'Google review',
      ctaLink: 'Write a Google Review',
    },
    contact: {
      heading: 'Contact Us',
      reviewBadge: 'Leave a Review',
      reviewTitle: 'Enjoyed your visit?',
      reviewLink: 'Write a Google Review',
      labels: {
        phone: 'Phone',
        address: 'Address',
        directions: 'Directions',
        instagram: 'Instagram',
      },
      directionsLink: 'Open in Google Maps',
    },
    hoursLocation: {
      heading: 'Hours & Location',
      subheading: 'Find us quickly, check our hours, and get directions in one tap.',
      openDailyLabel: 'Open Daily:',
      addressLabel: 'Address:',
      getDirections: 'Get Directions',
    },
    photos: {
      heading: 'Photos - Take a Look Inside!',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      close: 'Close',
    },
    footer: {
      rights: 'All rights reserved.',
      links: {
        '/': 'Home',
        '/hours-location': 'Hours & Location',
        '/faq': 'FAQ',
        '/contact': 'Contact',
      } as Record<string, string>,
    },
  },
  es: {
    languageToggle: 'English',
    hoursLabel: 'Abierto a Diario',
    nav: {
      '/hours-location': 'Horario y Ubicación',
      '/photos': 'Fotos',
      '/#machines-pricing-heading': 'Lavadoras y Precios',
      '/faq': 'Preguntas Frecuentes',
      '/contact': 'Contacto',
    },
    hero: {
      getDirections: 'Cómo Llegar',
      viewMorePhotos: 'Ver Más Fotos',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto siguiente',
    },
    pricing: {
      heading: 'Tamaños y Precios de Lavadoras',
      subheading: 'Encuentre la lavadora adecuada para sus necesidades',
      featureLabels: ['Capacidad de Carga', 'Unidades en Tienda', 'Ideal Para', 'Apta para Edredones', 'Artículos Voluminosos', 'Opciones de Pago'],
      featureKeys: ['loadCapacity', 'machinesAvailable', 'idealFor', 'comforterFriendly', 'bulkyItems', 'paymentOptions'],
      washerLabel: 'Lavadora',
    },
    dryers: {
      heading: 'Tamaños y Precios de Secadoras',
      startLabel: 'Inicio',
      addTimeLabel: 'Agregar Tiempo',
    },
    bonus: {
      badge: 'Bono de Recarga',
      youPay: 'Usted paga',
      youGet: 'Usted recibe',
    },
    faq: {
      heading: 'Preguntas Frecuentes',
      subheading: 'Todo lo que necesita saber para un día de lavandería sin problemas',
      notFound: '¿No encontró la respuesta que buscaba?',
      contactLink: 'Contáctenos',
    },
    testimonials: {
      heading: 'Lo Que Dicen Nuestros Vecinos',
      ratingOn: 'estrellas en Google',
      reviewsLabel: 'reseñas',
      sourceLabel: 'Reseña de Google',
      ctaLink: 'Escribir una Reseña en Google',
    },
    contact: {
      heading: 'Contáctenos',
      reviewBadge: 'Deje una Reseña',
      reviewTitle: '¿Disfrutó su visita?',
      reviewLink: 'Escribir una Reseña en Google',
      labels: {
        phone: 'Teléfono',
        address: 'Dirección',
        directions: 'Indicaciones',
        instagram: 'Instagram',
      },
      directionsLink: 'Abrir en Google Maps',
    },
    hoursLocation: {
      heading: 'Horario y Ubicación',
      subheading: 'Encuéntrenos fácilmente, consulte nuestros horarios y obtenga indicaciones con un toque.',
      openDailyLabel: 'Abierto a Diario:',
      addressLabel: 'Dirección:',
      getDirections: 'Cómo Llegar',
    },
    photos: {
      heading: '¡Fotos - Eche un Vistazo Adentro!',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto siguiente',
      close: 'Cerrar',
    },
    footer: {
      rights: 'Todos los derechos reservados.',
      links: {
        '/': 'Inicio',
        '/hours-location': 'Horario y Ubicación',
        '/faq': 'Preguntas Frecuentes',
        '/contact': 'Contacto',
      } as Record<string, string>,
    },
  },
}
