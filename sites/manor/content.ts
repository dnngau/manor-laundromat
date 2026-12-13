// Manor Laundromat's own copy, in English and Spanish: features, washer plans, FAQ answers.
// Shared labels live in lib/ui-strings.ts; facts like phone and hours live in ./config.ts.

import type { SiteContent } from '../types'

export const content: SiteContent = {
  en: {
    features: {
      badge: 'Why Manor Laundromat',
      heading: 'A Better Laundromat Experience in Lancaster, PA',
      subheading:
        'A clean, upgraded self-service laundry with large-capacity machines and simple amenities designed to make laundry day easier.',
      items: [
        {
          title: 'Brand New, Large Machines',
          description:
            'Featuring Dexter X-Series commercial washers up to 80 lbs. and 50 lb. dryers. Built to handle larger and bulkier loads.',
        },
        {
          title: 'Fully Renovated Space',
          description:
            'Enjoy a refreshed, well-lit, and climate-controlled laundromat designed for comfort, safety, and cleanliness.',
        },
        {
          title: 'Flexible Payment Options',
          description:
            'Multiple ways to pay, including cash, card, or smartphone via an app, powered by the Laundroworks payment system.',
        },
        {
          title: 'Fast, Efficient Wash & Dry',
          description:
            'Powerful wash and dry performance with quicker cycle times to help you get in and out faster - even on busy days.',
        },
        {
          title: 'Free Wi-Fi & Comfortable Seating',
          description:
            'Relax, stream, or get work done while your laundry runs - with free Wi-Fi and seating designed for longer loads.',
        },
        {
          title: 'Convenient Lancaster Location',
          description:
            'Located on Manor Street in Lancaster, PA with ample parking — minutes from Stone Mill Plaza and Downtown Lancaster.',
        },
      ],
    },
    pricing: {
      planSizeLabels: { '30': 'Small', '40': 'Medium', '60': 'Large', '80': 'Extra Large' },
      plans: [
        {
          name: '30 lb Washer',
          price: '$4.75',
          period: 'per cycle',
          features: {
            loadCapacity: 'Small-Medium',
            machinesAvailable: 5,
            idealFor: 'Everyday laundry, towels',
            comforterFriendly: false,
            bulkyItems: false,
            paymentOptions: 'Card, Cash, or Smartphone',
          },
        },
        {
          name: '40 lb Washer',
          price: '$6.25',
          period: 'per cycle',
          features: {
            loadCapacity: 'Medium-Large',
            machinesAvailable: 10,
            idealFor: 'Large family loads',
            comforterFriendly: false,
            bulkyItems: true,
            paymentOptions: 'Card, Cash, or Smartphone',
          },
        },
        {
          name: '60 lb Washer',
          price: '$8.00',
          period: 'per cycle',
          features: {
            loadCapacity: 'Large',
            machinesAvailable: 3,
            idealFor: 'Comforters, blankets',
            comforterFriendly: true,
            bulkyItems: true,
            paymentOptions: 'Card, Cash, or Smartphone',
          },
        },
        {
          name: '80 lb Washer',
          price: '$11.00',
          period: 'per cycle',
          features: {
            loadCapacity: 'Extra Large',
            machinesAvailable: 2,
            idealFor: 'Bulky items, oversized loads',
            comforterFriendly: true,
            bulkyItems: true,
            paymentOptions: 'Card, Cash, or Smartphone',
          },
        },
      ],
    },
    dryers: {
      subheading: 'All dryers hold up to 50 lbs, enough room for a full load, comforters, and bulky items.',
      startDuration: '30 minutes',
      addTimeDuration: 'per 6 minutes',
    },
    bonus: {
      heading: 'Load $20, Get $24',
      subheading: 'Every time you add $20 to your laundry card or the LaundryCat app, we add a $4 bonus. That is 20% more laundry, every reload.',
      note: 'Laundry cards are $1 at the kiosk inside. Reload with cash, credit, or debit.',
    },
    faq: {
      tabs: [
        {
          name: 'General',
          value: 'general',
          faqs: [
            { id: 'parking', question: 'Is parking available?', answer: 'Yes. We have free, convenient on-site parking.' },
            { id: 'wifi', question: 'Is there free Wi-Fi?', answer: 'Yes, free Wi-Fi is available for all customers. Stream, scroll, or get some work done while your laundry runs.' },
            { id: 'climate', question: 'Is the facility climate-controlled?', answer: "Yes. We're air-conditioned in the summer and heated in the winter, so it's a comfortable place to spend your time year-round." },
            { id: 'supplies', question: 'Do you sell laundry detergent or supplies?', answer: "Yes! Our on-site vending machine carries detergent, fabric softener, dryer sheets, and more, including familiar brands like Ariel, Suavitel, and Tide. Forgot something at home? We've got you covered." },
            { id: 'holidays', question: 'Are you open on holidays?', answer: "Yes, we're open 6 AM to 10 PM every day of the year, including holidays. If we ever need to close or adjust hours, we'll post it at the laundromat and on our Instagram ({{instagram}})." },
            { id: 'last-wash', question: "What's the latest I can start a wash?", answer: 'We close at 10 PM, so we recommend starting your last wash by 9:00 PM.' },
            { id: 'bathroom', question: 'Is there a bathroom on-site?', answer: "Not yet, but a bathroom is part of an upcoming remodel and we know it's important. Thanks for bearing with us in the meantime." },
            { id: 'security', question: 'Is the laundromat secure?', answer: 'Yes. The facility has security cameras throughout, and the parking lot and interior are well-lit during all operating hours. We want everyone to feel comfortable doing laundry, day or night.' },
            { id: 'lost-items', question: 'What if I leave clothes behind?', answer: "We have security cameras and will do our best to help track down anything left behind. Give us a call at (717) 925-7480 and we'll check. That said, Manor Laundromat isn't responsible for lost or unattended belongings, so please keep an eye on your laundry while you're here." },
          ],
        },
        {
          name: 'Payment',
          value: 'payment',
          faqs: [
            { id: 'payment-methods', question: 'What payment methods do you accept?', answer: 'We accept cash, card (credit & debit), and smartphone payments via the LaundryCat app.' },
            { id: 'laundry-card-cost', question: 'How much is a laundry card?', answer: "Laundry cards are $1 each, available from the kiosk inside the laundromat. Once you have one, you can reload it with cash or card at any time." },
            { id: 'attendant', question: 'Is there someone available to help?', answer: "Yes, there are a few ways to reach us. Call (717) 925-7480 during open hours for machine issues, refunds, or general questions. For non-urgent questions, DM us on Instagram {{instagram}}. For anything we can't resolve over the phone, we'll come on-site as quickly as we can." },
            { id: 'attendant-on-site', question: 'Is there an attendant on-site?', answer: "No. Manor Laundromat is a self-service laundromat, so there's no attendant on-site — but we're always here to help. Call us at (717) 925-7480 during open hours with any questions." },
            { id: 'promotions', question: 'Do you offer any promotions or rewards?', answer: "Yes! Load $20 onto your laundry card or LaundryCat app and get a $4 bonus — that's an instant 20% boost on every reload. We also run additional promotions throughout the year, so follow {{instagram}} on Instagram to catch every deal." },
          ],
        },
      ],
    },
    testimonials: {
      subheading: 'Real reviews from Manor Laundromat customers on Google.',
      ctaTitle: 'Enjoyed your visit? Reviews help other Lancaster locals find us.',
    },
    contact: {
      reviewSubtitle: "Reviews help other Lancaster locals find us. We'd love to hear about your experience.",
    },
    hoursLocation: {
      visitHeading: 'Visit Your Lancaster, PA Laundromat',
    },
  },
  es: {
    features: {
      badge: 'Por Qué Manor Laundromat',
      heading: 'Una Mejor Experiencia de Lavandería en Lancaster, PA',
      subheading:
        'Una lavandería de autoservicio limpia y renovada con máquinas de gran capacidad y comodidades sencillas diseñadas para facilitar el día de lavandería.',
      items: [
        {
          title: 'Máquinas Nuevas y de Gran Tamaño',
          description:
            'Con lavadoras comerciales Dexter X-Series de hasta 80 lbs. y secadoras de 50 lbs. Diseñadas para manejar cargas más grandes y voluminosas.',
        },
        {
          title: 'Espacio Completamente Renovado',
          description:
            'Disfrute de una lavandería renovada, bien iluminada y con control de temperatura diseñada para su comodidad, seguridad y limpieza.',
        },
        {
          title: 'Opciones de Pago Flexibles',
          description:
            'Múltiples formas de pago, incluyendo efectivo, tarjeta o teléfono inteligente a través de una aplicación, con el sistema de pago Laundroworks.',
        },
        {
          title: 'Lavado y Secado Rápido y Eficiente',
          description:
            'Potente rendimiento de lavado y secado con tiempos de ciclo más rápidos para ayudarle a terminar antes, incluso en días ocupados.',
        },
        {
          title: 'Wi-Fi Gratis y Asientos Cómodos',
          description:
            'Relájese, transmita contenido o trabaje mientras su ropa se lava, con Wi-Fi gratis y asientos diseñados para cargas largas.',
        },
        {
          title: 'Ubicación Conveniente en Lancaster',
          description:
            'Ubicado en Manor Street en Lancaster, PA con amplio estacionamiento — a minutos de Stone Mill Plaza y el Centro de Lancaster.',
        },
      ],
    },
    pricing: {
      planSizeLabels: { '30': 'Pequeña', '40': 'Mediana', '60': 'Grande', '80': 'Extra Grande' },
      plans: [
        {
          name: 'Lavadora de 30 lb',
          price: '$4.75',
          period: 'por ciclo',
          features: {
            loadCapacity: 'Pequeña-Mediana',
            machinesAvailable: 5,
            idealFor: 'Ropa diaria, toallas',
            comforterFriendly: false,
            bulkyItems: false,
            paymentOptions: 'Tarjeta, Efectivo o Teléfono',
          },
        },
        {
          name: 'Lavadora de 40 lb',
          price: '$6.25',
          period: 'por ciclo',
          features: {
            loadCapacity: 'Mediana-Grande',
            machinesAvailable: 10,
            idealFor: 'Cargas grandes de familia',
            comforterFriendly: false,
            bulkyItems: true,
            paymentOptions: 'Tarjeta, Efectivo o Teléfono',
          },
        },
        {
          name: 'Lavadora de 60 lb',
          price: '$8.00',
          period: 'por ciclo',
          features: {
            loadCapacity: 'Grande',
            machinesAvailable: 3,
            idealFor: 'Edredones, mantas',
            comforterFriendly: true,
            bulkyItems: true,
            paymentOptions: 'Tarjeta, Efectivo o Teléfono',
          },
        },
        {
          name: 'Lavadora de 80 lb',
          price: '$11.00',
          period: 'por ciclo',
          features: {
            loadCapacity: 'Extra Grande',
            machinesAvailable: 2,
            idealFor: 'Artículos voluminosos, cargas grandes',
            comforterFriendly: true,
            bulkyItems: true,
            paymentOptions: 'Tarjeta, Efectivo o Teléfono',
          },
        },
      ],
    },
    dryers: {
      subheading:
        'Todas las secadoras tienen capacidad de hasta 50 lbs, espacio suficiente para una carga completa, edredones y artículos voluminosos.',
      startDuration: '30 minutos',
      addTimeDuration: 'por 6 minutos',
    },
    bonus: {
      heading: 'Cargue $20, Reciba $24',
      subheading: 'Cada vez que agrega $20 a su tarjeta de lavandería o a la aplicación LaundryCat, le damos un bono de $4. Es 20% más lavado en cada recarga.',
      note: 'Las tarjetas de lavandería cuestan $1 en el quiosco adentro. Recargue con efectivo, crédito o débito.',
    },
    faq: {
      tabs: [
        {
          name: 'General',
          value: 'general',
          faqs: [
            { id: 'parking', question: '¿Hay estacionamiento disponible?', answer: 'Sí. Tenemos estacionamiento gratuito y conveniente en el local.' },
            { id: 'wifi', question: '¿Hay Wi-Fi gratuito disponible?', answer: 'Sí, ofrecemos Wi-Fi gratuito para todos los clientes. Transmita, navegue o trabaje mientras su ropa se lava.' },
            { id: 'climate', question: '¿Las instalaciones tienen control de temperatura?', answer: 'Sí. Tenemos aire acondicionado en verano y calefacción en invierno, así que es un lugar cómodo para pasar el tiempo durante todo el año.' },
            { id: 'supplies', question: '¿Venden detergente o artículos de lavandería?', answer: '¡Sí! Nuestra máquina expendedora en el local ofrece detergente, suavizante, hojas para secadora y más, incluyendo marcas conocidas como Ariel, Suavitel y Tide. ¿Olvidó algo en casa? Lo tenemos cubierto.' },
            { id: 'holidays', question: '¿Abren los días festivos?', answer: 'Sí, abrimos de 6 AM a 10 PM todos los días del año, incluidos los días festivos. Si alguna vez necesitamos cerrar o cambiar el horario, lo publicaremos en la lavandería y en nuestro Instagram ({{instagram}}).' },
            { id: 'last-wash', question: '¿Cuál es la última hora para empezar a lavar?', answer: 'Cerramos a las 10 PM, así que recomendamos comenzar su última lavada antes de las 9:00 PM.' },
            { id: 'bathroom', question: '¿Hay baño en el local?', answer: 'Todavía no, pero un baño es parte de una próxima remodelación y sabemos que es importante. Gracias por su paciencia mientras tanto.' },
            { id: 'security', question: '¿Es seguro el local?', answer: 'Sí. El local cuenta con cámaras de seguridad en todas las áreas, y el estacionamiento y el interior están bien iluminados durante todo el horario de operación. Queremos que todos se sientan cómodos haciendo su lavandería, de día o de noche.' },
            { id: 'lost-items', question: '¿Qué pasa si dejo ropa olvidada?', answer: "Tenemos cámaras de seguridad y haremos nuestro mejor esfuerzo para localizar cualquier artículo olvidado. Llámenos al (717) 925-7480 y verificaremos. Dicho esto, Manor Laundromat no se hace responsable por pertenencias perdidas o desatendidas, así que por favor cuide su ropa mientras esté aquí." },
          ],
        },
        {
          name: 'Pago',
          value: 'payment',
          faqs: [
            { id: 'payment-methods', question: '¿Qué métodos de pago aceptan?', answer: 'Aceptamos efectivo, tarjeta (crédito y débito), y pagos por teléfono a través de la aplicación LaundryCat.' },
            { id: 'laundry-card-cost', question: '¿Cuánto cuesta una tarjeta de lavandería?', answer: 'Las tarjetas de lavandería cuestan $1 cada una, disponibles en el kiosco dentro de la lavandería. Una vez que tenga una, puede recargarla con efectivo o tarjeta en cualquier momento.' },
            { id: 'attendant', question: '¿Hay alguien disponible para ayudar?', answer: 'Sí, hay varias formas de contactarnos. Llámenos al (717) 925-7480 durante el horario de operación para problemas con máquinas, reembolsos o preguntas generales. Para preguntas no urgentes, escríbanos por Instagram {{instagram}}. Para cualquier cosa que no podamos resolver por teléfono, iremos al local lo más rápido posible.' },
            { id: 'attendant-on-site', question: '¿Hay un empleado en el local?', answer: 'No. Manor Laundromat es una lavandería de autoservicio, por lo que no hay empleados en el local — pero siempre estamos disponibles para ayudarle. Llámenos al (717) 925-7480 durante el horario de operación con cualquier pregunta.' },
            { id: 'promotions', question: '¿Ofrecen promociones o recompensas?', answer: '¡Sí! Cargue $20 en su tarjeta de lavandería o en la aplicación LaundryCat y reciba $4 de bonificación — eso es un bono instantáneo del 20% en cada recarga. También tenemos promociones adicionales durante el año, así que síganos en {{instagram}} en Instagram para no perderse ninguna oferta.' },
          ],
        },
      ],
    },
    testimonials: {
      subheading: 'Reseñas reales de clientes de Manor Laundromat en Google.',
      ctaTitle: '¿Disfrutó su visita? Las reseñas ayudan a otros residentes de Lancaster a encontrarnos.',
    },
    contact: {
      reviewSubtitle: 'Las reseñas ayudan a otros residentes de Lancaster a encontrarnos. Nos encantaría escuchar sobre su experiencia.',
    },
    hoursLocation: {
      visitHeading: 'Visite Su Lavandería en Lancaster, PA',
    },
  },
}
