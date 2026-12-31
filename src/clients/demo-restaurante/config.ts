import type { SiteConfigInput } from '../../config/schema.ts';

// DATOS DE MUESTRA: negocio, precios y reseñas inventados.
export const demoRestaurante: SiteConfigInput = {
  business: {
    name: 'Fonda El Fogón',
    slogan: 'Comida típica como en casa',
    shortDescription:
      'Comida típica panameña hecha al momento en Chitré, para comer aquí, retirar o pedir a domicilio.',
    longDescription:
      'Cocinamos comida típica panameña todos los días con ingredientes de productores de Herrera.',
    type: 'restaurante',
    foundedYear: 2012,
  },
  brand: {
    primaryColor: '#8A2B1D',
    accentColor: '#F2B33D',
    radius: 'md',
  },
  contact: {
    whatsapp: '50760000000',
    whatsappDefaultMessage: 'Hola, vi su página y quiero hacer un pedido.',
    phone: '+507 6000-0000',
    instagram: 'https://www.instagram.com/example',
    facebook: 'https://www.facebook.com/example',
  },
  location: {
    addressLine: 'Calle Manuel María Correa',
    district: 'Chitré',
    province: 'Herrera',
    country: 'PA',
    lat: 7.9625,
    lng: -80.4305,
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=7.9625,-80.4305',
    reference: 'A dos cuadras del parque',
  },
  hours: {
    days: {
      lunes: { open: '06:00', close: '15:00' },
      martes: { open: '06:00', close: '15:00' },
      miércoles: { open: '06:00', close: '15:00' },
      jueves: { open: '06:00', close: '15:00' },
      viernes: { open: '06:00', close: '20:00' },
      sábado: { open: '06:00', close: '20:00' },
      domingo: 'cerrado',
    },
    note: 'En feriados el horario puede cambiar. Escríbenos antes de venir.',
  },
  hero: {
    title: 'Fonda El Fogón',
    subtitle: 'Comida típica panameña hecha al momento, en Chitré.',
    image: 'hero.jpg',
    imageAlt: 'Ilustración de ejemplo de una mesa con platos típicos',
    ctaLabel: 'Pedir por WhatsApp',
    featured: {
      image: 'destacado.jpg',
      imageAlt: 'Ilustración de ejemplo de un plato de arroz con pollo',
    },
  },
  gallery: [
    { image: 'galeria-1.jpg', alt: 'Ilustración de ejemplo de dos almuerzos servidos' },
    {
      image: 'galeria-2.jpg',
      alt: 'Ilustración de ejemplo de una olla de sancocho sobre el fogón',
    },
    { image: 'galeria-3.jpg', alt: 'Ilustración de ejemplo de un plato de sancocho' },
  ],
  // DATOS DE MUESTRA: reseñas inventadas. Reemplázalas por reseñas reales antes de publicar.
  reviews: {
    averageRating: 4.6,
    totalReviews: 124,
    googleReviewsUrl: 'https://www.google.com/maps/search/?api=1&query=7.9625,-80.4305',
    items: [
      {
        author: 'Yaritza M.',
        rating: 5,
        text: 'El sancocho sabe al de mi abuela. Porción generosa.',
        date: '2026-11-08',
        source: 'Google',
      },
      {
        author: 'José V.',
        rating: 5,
        text: 'Pedí por WhatsApp y llegó caliente a La Arena.',
        date: '2026-10-19',
        source: 'Google',
      },
      {
        author: 'Delia C.',
        rating: 4,
        text: 'Muy buen almuerzo. Al mediodía se llena, mejor llegar temprano.',
        date: '2026-09-27',
        source: 'Google',
      },
    ],
  },
  seo: {
    title: 'Fonda El Fogón | Comida típica en Chitré',
    description:
      'Desayunos, almuerzos y sopas típicas en Chitré. Mira el menú con precios y pide por WhatsApp para retirar o a domicilio.',
    ogImage: 'og.jpg',
    siteUrl: 'https://demo-restaurante.example.com',
    keywords: ['fonda en Chitré', 'comida típica Chitré', 'delivery Chitré'],
  },
  creditUrl: 'https://example.com', // Cambia por la página de Centrix.
  vertical: {
    restaurant: {
      servesCuisine: ['Panameña', 'Comida típica'],
      priceRange: '$1 - $12',
      acceptsReservations: false,
      // DATOS DE MUESTRA
      menuCategories: [
        {
          id: 'desayunos',
          name: 'Desayunos',
          description: 'De 6:00 a. m. a 10:30 a. m.',
          items: [
            {
              id: 'tortilla-con-queso',
              name: 'Tortilla con queso',
              description: 'Tortilla de maíz asada con queso blanco del país.',
              price: 2.5,
              image: 'plato-tortilla.jpg',
              imageAlt: 'Ilustración de ejemplo de una tortilla con queso',
              tags: ['vegetariano', 'más pedido'],
            },
            {
              id: 'carimanola',
              name: 'Carimañola',
              description: 'Yuca frita rellena de carne molida. Precio por unidad.',
              price: 1.25,
            },
            {
              id: 'hojaldre-con-bistec',
              name: 'Hojaldre con bistec',
              description: 'Hojaldre recién frita con bistec encebollado.',
              price: 4.5,
            },
            {
              id: 'huevos-al-gusto',
              name: 'Huevos al gusto',
              description: 'Dos huevos con tortilla frita o pan.',
              price: 3,
              tags: ['vegetariano'],
            },
            {
              id: 'salchichas-guisadas',
              name: 'Salchichas guisadas',
              description: 'Salchichas en salsa criolla con hojaldre.',
              price: 3.25,
              tags: ['picante'],
            },
          ],
        },
        {
          id: 'almuerzos',
          name: 'Almuerzos',
          description: 'Incluyen arroz, granos o ensalada, y tajadas.',
          items: [
            {
              id: 'arroz-con-pollo',
              name: 'Arroz con pollo',
              description: 'Con ensalada de papa y tajadas de plátano maduro.',
              price: 4.5,
              image: 'plato-arroz.jpg',
              imageAlt: 'Ilustración de ejemplo de arroz con pollo',
              tags: ['más pedido'],
            },
            {
              id: 'bistec-picado',
              name: 'Bistec picado',
              description: 'Carne de res en trozos con cebolla y pimentón.',
              price: 5.5,
              image: 'plato-bistec.jpg',
              imageAlt: 'Ilustración de ejemplo de bistec picado',
            },
            {
              id: 'pollo-guisado',
              name: 'Pollo guisado',
              description: 'Pollo en salsa criolla con culantro.',
              price: 4.75,
            },
            {
              id: 'ropa-vieja',
              name: 'Ropa vieja',
              description: 'Carne desmechada en salsa de tomate de la casa.',
              price: 5.75,
            },
            {
              id: 'puerco-asado',
              name: 'Puerco asado',
              description: 'Puerco adobado y asado a fuego lento.',
              price: 6,
            },
            {
              id: 'corvina-frita',
              name: 'Corvina frita',
              description: 'Corvina entera con patacones y ensalada.',
              price: 12,
              available: false,
            },
            {
              id: 'plato-de-vegetales',
              name: 'Plato de vegetales',
              description: 'Lentejas, arroz con coco, ensalada y tajadas.',
              price: 4,
              tags: ['vegetariano'],
            },
          ],
        },
        {
          id: 'sopas',
          name: 'Sopas',
          description: 'Se sirven con arroz blanco.',
          items: [
            {
              id: 'sancocho',
              name: 'Sancocho de gallina',
              description: 'Gallina de patio, ñame y culantro.',
              price: 4.5,
              image: 'plato-sancocho.jpg',
              imageAlt: 'Ilustración de ejemplo de un plato de sancocho',
              tags: ['sin gluten', 'más pedido'],
            },
            {
              id: 'sopa-de-carne',
              name: 'Sopa de carne',
              description: 'Costilla de res con yuca, otoe y mazorca.',
              price: 4.75,
            },
            {
              id: 'sopa-de-mariscos',
              name: 'Sopa de mariscos',
              description: 'Camarones, almejas y pescado en leche de coco.',
              price: 8.5,
              tags: ['picante'],
            },
          ],
        },
        {
          id: 'bebidas',
          name: 'Bebidas',
          items: [
            {
              id: 'chicha-de-tamarindo',
              name: 'Chicha de tamarindo',
              description: 'Natural, vaso de 16 onzas.',
              price: 1.5,
              tags: ['más pedido'],
            },
            {
              id: 'chicha-de-maracuya',
              name: 'Chicha de maracuyá',
              description: 'Natural, vaso de 16 onzas.',
              price: 1.5,
            },
            {
              id: 'chicheme',
              name: 'Chicheme',
              description: 'Maíz pilado con leche, canela y vainilla.',
              price: 2,
            },
            {
              id: 'cafe-negro',
              name: 'Café negro',
              description: 'Café panameño colado.',
              price: 1,
            },
            {
              id: 'soda',
              name: 'Soda en lata',
              description: 'Pregunta por los sabores disponibles.',
              price: 1.25,
            },
          ],
        },
      ],
      // DATOS DE MUESTRA
      dailySpecials: {
        enabled: true,
        title: 'Plato del día',
        days: {
          lunes: ['pollo-guisado'],
          martes: ['ropa-vieja'],
          miércoles: [
            {
              name: 'Lengua en salsa',
              description: 'Lengua de res guisada con arroz y ensalada.',
              price: 5.5,
            },
          ],
          jueves: ['sancocho'],
          viernes: [
            {
              name: 'Guacho de mariscos',
              description: 'Arroz caldoso con camarones, almejas y culantro.',
              price: 7.5,
            },
          ],
          sábado: ['puerco-asado', 'sopa-de-carne'],
          domingo: [],
        },
      },
      delivery: {
        enabled: true,
        minimumOrder: 5,
        fee: 1.5,
        zones: ['Chitré centro', 'La Arena', 'Monagrillo', 'San Juan Bautista'],
        hours: 'Lunes a sábado de 10:30 a. m. a 2:30 p. m.',
        note: 'El costo puede variar según la distancia.',
      },
      takeaway: { enabled: true },
      paymentMethods: ['Efectivo', 'Yappy', 'Tarjeta', 'ACH'],
    },
  },
};
