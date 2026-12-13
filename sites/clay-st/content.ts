import type { SiteContent } from '../types'

// Clay St. Laundromat's own copy, in English and Spanish.
// Anything marked TBD is a placeholder until the owner supplies the details.
export const content: SiteContent = {
  en: {
    features: {
      badge: 'Why Clay St. Laundromat',
      heading: 'Your Neighborhood Coin Laundry in Lancaster, PA',
      subheading: 'A simple, self-service laundromat on West Clay Street, open early and late every day.',
      items: [
        {
          title: 'Coin Operated',
          description: 'Every washer and dryer takes coins. No card to buy and no app to set up.',
        },
        {
          title: 'Open Early, Open Late',
          description: 'Open every day from 7:30 AM to 11:00 PM, so laundry fits around your schedule.',
        },
        {
          title: 'On West Clay Street',
          description: 'Find us at 24 W Clay St in Lancaster, PA.',
        },
        {
          title: 'Machines (TBD)',
          description: 'Placeholder: washer and dryer sizes will be listed here.',
        },
        {
          title: 'Amenities (TBD)',
          description: 'Placeholder: amenities such as seating, Wi-Fi, and vending will be listed here.',
        },
        {
          title: 'Parking (TBD)',
          description: 'Placeholder: parking details will be listed here.',
        },
      ],
    },
    // TBD: washer sizes and prices. The section says "coming soon" while plans is empty.
    pricing: { planSizeLabels: {}, plans: [] },
    faq: {
      tabs: [
        {
          name: 'General',
          value: 'general',
          faqs: [
            { id: 'hours', question: 'What are your hours?', answer: "We're open every day from 7:30 AM to 11:00 PM." },
            { id: 'location', question: 'Where are you located?', answer: "We're at 24 W Clay St, Lancaster, PA 17603." },
            { id: 'attendant', question: 'Is there someone available to help?', answer: 'TBD (placeholder). Call us at (000) 000-0000 with any questions.' },
            { id: 'parking', question: 'Is parking available?', answer: 'TBD (placeholder).' },
            { id: 'supplies', question: 'Do you sell laundry detergent or supplies?', answer: 'TBD (placeholder).' },
          ],
        },
        {
          name: 'Payment',
          value: 'payment',
          faqs: [
            { id: 'payment-methods', question: 'What payment methods do you accept?', answer: 'Our washers and dryers are coin operated.' },
            { id: 'change', question: 'Is there a change machine?', answer: 'TBD (placeholder).' },
            { id: 'prices', question: 'How much does a wash or dry cost?', answer: 'TBD (placeholder). Prices will be posted here soon.' },
          ],
        },
      ],
    },
    hoursLocation: { visitHeading: 'Visit Your Lancaster, PA Laundromat' },
  },
  es: {
    features: {
      badge: 'Por Qué Clay St. Laundromat',
      heading: 'Su Lavandería de Monedas del Vecindario en Lancaster, PA',
      subheading: 'Una lavandería de autoservicio sencilla en West Clay Street, abierta desde temprano hasta tarde todos los días.',
      items: [
        {
          title: 'Funciona con Monedas',
          description: 'Todas las lavadoras y secadoras aceptan monedas. Sin tarjeta que comprar ni aplicación que instalar.',
        },
        {
          title: 'Abierto Temprano y Hasta Tarde',
          description: 'Abierto todos los días de 7:30 AM a 11:00 PM, para que lavar se ajuste a su horario.',
        },
        {
          title: 'En West Clay Street',
          description: 'Encuéntrenos en 24 W Clay St en Lancaster, PA.',
        },
        {
          title: 'Máquinas (por definir)',
          description: 'Texto provisional: aquí se indicarán los tamaños de lavadoras y secadoras.',
        },
        {
          title: 'Comodidades (por definir)',
          description: 'Texto provisional: aquí se indicarán comodidades como asientos, Wi-Fi y máquinas expendedoras.',
        },
        {
          title: 'Estacionamiento (por definir)',
          description: 'Texto provisional: aquí se indicarán los detalles de estacionamiento.',
        },
      ],
    },
    pricing: { planSizeLabels: {}, plans: [] },
    faq: {
      tabs: [
        {
          name: 'General',
          value: 'general',
          faqs: [
            { id: 'hours', question: '¿Cuál es su horario?', answer: 'Abrimos todos los días de 7:30 AM a 11:00 PM.' },
            { id: 'location', question: '¿Dónde están ubicados?', answer: 'Estamos en 24 W Clay St, Lancaster, PA 17603.' },
            { id: 'attendant', question: '¿Hay alguien disponible para ayudar?', answer: 'Por definir (texto provisional). Llámenos al (000) 000-0000 con cualquier pregunta.' },
            { id: 'parking', question: '¿Hay estacionamiento disponible?', answer: 'Por definir (texto provisional).' },
            { id: 'supplies', question: '¿Venden detergente o artículos de lavandería?', answer: 'Por definir (texto provisional).' },
          ],
        },
        {
          name: 'Pago',
          value: 'payment',
          faqs: [
            { id: 'payment-methods', question: '¿Qué métodos de pago aceptan?', answer: 'Nuestras lavadoras y secadoras funcionan con monedas.' },
            { id: 'change', question: '¿Hay una máquina de cambio?', answer: 'Por definir (texto provisional).' },
            { id: 'prices', question: '¿Cuánto cuesta lavar o secar?', answer: 'Por definir (texto provisional). Pronto publicaremos los precios aquí.' },
          ],
        },
      ],
    },
    hoursLocation: { visitHeading: 'Visite Su Lavandería en Lancaster, PA' },
  },
}
