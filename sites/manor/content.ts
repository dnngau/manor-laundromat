// Manor Laundromat's own copy, in English and Spanish: features, washer plans, FAQ answers.
// Shared labels live in lib/ui-strings.ts; facts like phone and hours live in ./config.ts.

import type { SiteContent } from '../types'

export const content: SiteContent = {
  en: {
    home: {
      intro:
        'Manor Laundromat is a fully renovated, self-service laundromat at 876 Manor Street in Lancaster, PA, open every day from 6 AM to 10 PM. Brand-new Dexter washers from 30 to 80 lb handle everything from everyday loads to comforters, and you can pay by card, cash, or phone. Enjoy free Wi-Fi, free parking, and a clean, comfortable place to wait.',
    },
    // Prices written into sentences below repeat config.ts and the washer plans
    // further down. Update them together when prices change.
    services: {
      heading: 'Laundry Services in Lancaster, PA',
      subheading: 'Everything you need for laundry day, seven days a week.',
      pages: [
        {
          slug: 'self-service-laundry',
          name: 'Self-Service Laundry',
          summary:
            'Wash and dry on your own schedule with Dexter washers from 30 to 80 lb and 50 lb dryers, open daily 6 AM to 10 PM.',
          title: 'Self-Service Laundry',
          description:
            'Wash and dry on your own schedule at Manor Laundromat in Lancaster, PA. Dexter washers from 30 to 80 lb, 50 lb dryers, free Wi-Fi. Open daily 6AM–10PM. Pay by card, cash, or app.',
          heading: 'Self-Service Laundry in Lancaster, PA',
          intro:
            'Manor Laundromat is a fully renovated self-service laundromat at 876 Manor Street. Come in any day between 6:00 AM and 10:00 PM, pick the washer that fits your load, and get laundry day done in one trip. No appointment needed.',
          sections: [
            {
              heading: 'How It Works',
              bullets: [
                'Get a laundry card for $1 at the kiosk inside, or download the LaundryCat app to pay from your phone.',
                'Add money to your card at the kiosk with cash, credit, or debit. Load $20 and get $24.',
                'Choose a washer from 30 lb to 80 lb, then finish in one of our 50 lb dryers.',
              ],
            },
            {
              heading: 'Washers and Dryers for Every Load',
              paragraphs: [
                'Our Dexter X-Series washers come in four sizes: 30 lb for everyday laundry and towels, 40 lb for large family loads, 60 lb for comforters and blankets, and 80 lb for bulky, oversized loads. Every dryer holds up to 50 lbs.',
              ],
            },
            {
              heading: 'A Comfortable Place to Wait',
              paragraphs: [
                'Free Wi-Fi, comfortable seating, air conditioning in summer and heat in winter, and free on-site parking. A vending machine inside carries detergent, fabric softener, and dryer sheets. The laundromat and parking lot are well lit, with security cameras throughout.',
              ],
            },
            {
              heading: 'Need Help?',
              paragraphs: [
                'There is no attendant on-site, but we are a phone call away. Call (717) 925-7480 during open hours for machine issues, refunds, or questions.',
              ],
            },
          ],
        },
        {
          slug: 'comforter-washing',
          name: 'Comforter & Bulky Item Washing',
          summary:
            'Give comforters, blankets, and bulky bedding room to get clean in our 60 lb and 80 lb washers.',
          title: 'Comforter & Blanket Washing',
          description:
            'Wash comforters, blankets, and bulky bedding in 60 lb and 80 lb Dexter washers at Manor Laundromat in Lancaster, PA. 50 lb dryers. Open daily 6AM–10PM.',
          heading: 'Comforter, Blanket & Bulky Item Washing in Lancaster, PA',
          intro:
            'Comforters, blankets, and other bulky items need more room than a home washer has. Our 60 lb and 80 lb Dexter washers give bulky bedding the space to get clean, and our 50 lb dryers have room for a full comforter.',
          show: 'largeWashers',
          sections: [
            {
              heading: 'Which Washer Should I Use?',
              paragraphs: [
                'The 60 lb washer is our pick for comforters and blankets. For bulky, oversized loads, step up to the 80 lb washer.',
              ],
            },
            {
              heading: 'Tips for Washing a Comforter',
              bullets: [
                'Check the care label first for water temperature and drying instructions.',
                'Choose a washer with enough room for the comforter to move freely.',
                'Dry on the heat setting the care label recommends, and add time until it is dry all the way through.',
              ],
            },
            {
              heading: 'No Appointment Needed',
              paragraphs: [
                'Walk in any day from 6:00 AM to 10:00 PM. We recommend starting your last wash by 9:00 PM.',
              ],
            },
          ],
        },
        {
          slug: 'laundromat-prices',
          name: 'Washer & Dryer Prices',
          summary:
            'Washers from $4.75 per cycle and dryers from $1.75 for 30 minutes, plus a $4 bonus every time you load $20.',
          title: 'Laundromat Prices: Washers & Dryers',
          description:
            'Washer and dryer prices at Manor Laundromat in Lancaster, PA. Washers from $4.75 per cycle, dryers $1.75 for 30 minutes. Load $20 on your laundry card and get $24.',
          heading: 'Laundromat Prices in Lancaster, PA',
          intro:
            'Clear prices, posted up front. Washers start at $4.75 per cycle and dryers at $1.75 for 30 minutes, with a $4 bonus every time you load $20.',
          show: 'prices',
          sections: [
            {
              heading: 'How Much Does a Load of Laundry Cost?',
              paragraphs: [
                'A load in our 30 lb washer is $4.75, and drying starts at $1.75 for 30 minutes, so a wash and dry starts at $6.50. Larger washers cost more per cycle but let you wash more at once.',
              ],
            },
            {
              heading: 'How to Pay',
              paragraphs: [
                'Laundry cards are $1 at the kiosk inside and can be reloaded with cash, credit, or debit. You can also pay from your phone with the LaundryCat app.',
              ],
            },
          ],
        },
      ],
    },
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
            { id: 'load-cost', question: 'How much does it cost to do a load of laundry?', answer: 'Washers start at $4.75 per cycle for a 30 lb machine, and dryers are $1.75 for the first 30 minutes, so a wash and dry starts at $6.50. Larger washers (40, 60, and 80 lb) are $6.25 to $11.00 per cycle.' },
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
    seo: {
      title: 'Manor Laundromat | Lavandería en Lancaster, PA',
      description:
        'Lavandería de autoservicio en Lancaster, PA. Abierto a diario de 6AM a 10PM. Lavadoras Dexter de gran capacidad (30–80 lb), secadoras, Wi-Fi gratis, pago con tarjeta y efectivo. 876 Manor Street.',
      twitterDescription:
        'Lavandería de autoservicio en Lancaster, PA. Abierto a diario de 6AM a 10PM. Lavadoras Dexter de gran capacidad (30–80 lb), secadoras, Wi-Fi gratis.',
      homeHeading: 'Manor Laundromat — Lavandería de Autoservicio en Lancaster, PA',
      pages: {
        contact: {
          title: 'Contacto',
          description:
            'Contacte a Manor Laundromat en Lancaster, PA. Llame al (717) 925-7480 o visítenos en 876 Manor Street, Lancaster, PA 17603.',
        },
        faq: {
          title: 'Preguntas Frecuentes',
          description:
            'Preguntas frecuentes sobre Manor Laundromat en Lancaster, PA: tamaños de máquinas, precios, formas de pago y horario.',
        },
        hoursLocation: {
          title: 'Horario y Ubicación',
          description:
            'Manor Laundromat abre a diario de 6AM a 10PM en 876 Manor Street, Lancaster, PA 17603. Obtenga indicaciones y encuéntrenos en Google Maps.',
        },
        photos: {
          title: 'Fotos',
          description:
            'Vea Manor Laundromat por dentro en Lancaster, PA: nuestro espacio renovado, lavadoras Dexter e instalaciones limpias.',
        },
        services: {
          title: 'Servicios de Lavandería',
          description:
            'Servicios de lavandería en Manor Laundromat en Lancaster, PA: lavadoras y secadoras de autoservicio, lavado de edredones y artículos voluminosos, y precios claros. Abierto a diario de 6AM a 10PM.',
        },
      },
    },
    home: {
      intro:
        'Manor Laundromat es una lavandería de autoservicio completamente renovada en 876 Manor Street en Lancaster, PA, abierta todos los días de 6 AM a 10 PM. Nuestras lavadoras Dexter nuevas de 30 a 80 lb sirven para todo, desde la ropa diaria hasta edredones, y puede pagar con tarjeta, efectivo o teléfono. Disfrute de Wi-Fi gratis, estacionamiento gratis y un lugar limpio y cómodo para esperar.',
    },
    services: {
      heading: 'Servicios de Lavandería en Lancaster, PA',
      subheading: 'Todo lo que necesita para el día de lavandería, los siete días de la semana.',
      pages: [
        {
          slug: 'self-service-laundry',
          name: 'Lavandería de Autoservicio',
          summary:
            'Lave y seque a su propio ritmo con lavadoras Dexter de 30 a 80 lb y secadoras de 50 lb, abierto a diario de 6 AM a 10 PM.',
          title: 'Lavandería de Autoservicio',
          description:
            'Lave y seque a su propio ritmo en Manor Laundromat en Lancaster, PA. Lavadoras Dexter de 30 a 80 lb, secadoras de 50 lb, Wi-Fi gratis. Abierto a diario de 6AM a 10PM.',
          heading: 'Lavandería de Autoservicio en Lancaster, PA',
          intro:
            'Manor Laundromat es una lavandería de autoservicio completamente renovada en 876 Manor Street. Venga cualquier día entre las 6:00 AM y las 10:00 PM, elija la lavadora adecuada para su carga y termine su lavandería en un solo viaje. No necesita cita.',
          sections: [
            {
              heading: 'Cómo Funciona',
              bullets: [
                'Obtenga una tarjeta de lavandería por $1 en el quiosco adentro, o descargue la aplicación LaundryCat para pagar desde su teléfono.',
                'Agregue dinero a su tarjeta en el quiosco con efectivo, crédito o débito. Cargue $20 y reciba $24.',
                'Elija una lavadora de 30 lb a 80 lb y termine en una de nuestras secadoras de 50 lb.',
              ],
            },
            {
              heading: 'Lavadoras y Secadoras para Cada Carga',
              paragraphs: [
                'Nuestras lavadoras Dexter X-Series vienen en cuatro tamaños: 30 lb para ropa diaria y toallas, 40 lb para cargas grandes de familia, 60 lb para edredones y mantas, y 80 lb para cargas voluminosas y extra grandes. Todas las secadoras tienen capacidad de hasta 50 lbs.',
              ],
            },
            {
              heading: 'Un Lugar Cómodo para Esperar',
              paragraphs: [
                'Wi-Fi gratis, asientos cómodos, aire acondicionado en verano y calefacción en invierno, y estacionamiento gratis en el local. Una máquina expendedora adentro ofrece detergente, suavizante y hojas para secadora. La lavandería y el estacionamiento están bien iluminados y cuentan con cámaras de seguridad.',
              ],
            },
            {
              heading: '¿Necesita Ayuda?',
              paragraphs: [
                'No hay empleados en el local, pero estamos a una llamada de distancia. Llame al (717) 925-7480 durante el horario de operación para problemas con máquinas, reembolsos o preguntas.',
              ],
            },
          ],
        },
        {
          slug: 'comforter-washing',
          name: 'Lavado de Edredones y Artículos Voluminosos',
          summary:
            'Dé a sus edredones, mantas y ropa de cama voluminosa el espacio para quedar limpios en nuestras lavadoras de 60 lb y 80 lb.',
          title: 'Lavado de Edredones y Mantas',
          description:
            'Lave edredones, mantas y ropa de cama voluminosa en lavadoras Dexter de 60 lb y 80 lb en Manor Laundromat en Lancaster, PA. Secadoras de 50 lb. Abierto a diario de 6AM a 10PM.',
          heading: 'Lavado de Edredones, Mantas y Artículos Voluminosos en Lancaster, PA',
          intro:
            'Los edredones, las mantas y otros artículos voluminosos necesitan más espacio del que tiene una lavadora de casa. Nuestras lavadoras Dexter de 60 lb y 80 lb dan a la ropa de cama voluminosa el espacio para quedar limpia, y nuestras secadoras de 50 lb tienen lugar para un edredón completo.',
          show: 'largeWashers',
          sections: [
            {
              heading: '¿Qué Lavadora Debo Usar?',
              paragraphs: [
                'La lavadora de 60 lb es nuestra recomendación para edredones y mantas. Para cargas voluminosas y extra grandes, use la lavadora de 80 lb.',
              ],
            },
            {
              heading: 'Consejos para Lavar un Edredón',
              bullets: [
                'Revise primero la etiqueta de cuidado para ver la temperatura del agua y las instrucciones de secado.',
                'Elija una lavadora con suficiente espacio para que el edredón se mueva libremente.',
                'Seque con la temperatura que recomienda la etiqueta y agregue tiempo hasta que esté completamente seco.',
              ],
            },
            {
              heading: 'No Necesita Cita',
              paragraphs: [
                'Venga cualquier día de 6:00 AM a 10:00 PM. Recomendamos comenzar su última lavada antes de las 9:00 PM.',
              ],
            },
          ],
        },
        {
          slug: 'laundromat-prices',
          name: 'Precios de Lavadoras y Secadoras',
          summary:
            'Lavadoras desde $4.75 por ciclo y secadoras desde $1.75 por 30 minutos, más un bono de $4 cada vez que carga $20.',
          title: 'Precios de Lavandería: Lavadoras y Secadoras',
          description:
            'Precios de lavadoras y secadoras en Manor Laundromat en Lancaster, PA. Lavadoras desde $4.75 por ciclo, secadoras $1.75 por 30 minutos. Cargue $20 y reciba $24.',
          heading: 'Precios de Lavandería en Lancaster, PA',
          intro:
            'Precios claros y a la vista. Las lavadoras empiezan en $4.75 por ciclo y las secadoras en $1.75 por 30 minutos, con un bono de $4 cada vez que carga $20.',
          show: 'prices',
          sections: [
            {
              heading: '¿Cuánto Cuesta Lavar una Carga de Ropa?',
              paragraphs: [
                'Una carga en nuestra lavadora de 30 lb cuesta $4.75, y el secado empieza en $1.75 por 30 minutos, así que lavar y secar empieza en $6.50. Las lavadoras más grandes cuestan más por ciclo, pero le permiten lavar más ropa a la vez.',
              ],
            },
            {
              heading: 'Cómo Pagar',
              paragraphs: [
                'Las tarjetas de lavandería cuestan $1 en el quiosco adentro y se pueden recargar con efectivo, crédito o débito. También puede pagar desde su teléfono con la aplicación LaundryCat.',
              ],
            },
          ],
        },
      ],
    },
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
            { id: 'load-cost', question: '¿Cuánto cuesta lavar una carga de ropa?', answer: 'Las lavadoras empiezan en $4.75 por ciclo en una máquina de 30 lb, y las secadoras cuestan $1.75 por los primeros 30 minutos, así que lavar y secar empieza en $6.50. Las lavadoras más grandes (40, 60 y 80 lb) cuestan de $6.25 a $11.00 por ciclo.' },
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
