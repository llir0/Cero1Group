import type { SiteConfigInput } from '../../config/schema.ts';

// DATOS DE MUESTRA: negocio inventado.
export const demoBase: SiteConfigInput = {
  business: {
    name: 'Café La Esquina',
    slogan: 'Café de altura en el centro de Chitré',
    shortDescription: 'Café recién molido, desayunos y dulces caseros frente al parque, en Chitré.',
    longDescription:
      'Tostamos café de altura cada semana y lo servimos junto a desayunos y dulces hechos en casa. Ven a trabajar un rato, a conversar con calma o a llevarte tu café para el camino.',
    type: 'base',
    foundedYear: 2010,
    highlights: ['Café 100 % panameño', 'Wifi gratis'],
  },
  brand: {
    primaryColor: '#1F4E5F',
    accentColor: '#E07A2E',
    radius: 'sm',
  },
  contact: {
    whatsapp: '50760000000',
    whatsappDefaultMessage: 'Hola, vi su página y quiero información.',
    phone: '+507 6000-0000',
    email: 'hola@example.com',
    instagram: 'https://www.instagram.com/example',
    facebook: 'https://www.facebook.com/example',
  },
  location: {
    addressLine: 'Avenida Herrera',
    district: 'Chitré',
    province: 'Herrera',
    country: 'PA',
    lat: 7.9608,
    lng: -80.4291,
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=7.9608,-80.4291',
    reference: 'Frente al parque',
  },
  hours: {
    days: {
      lunes: { open: '07:00', close: '18:00' },
      martes: { open: '07:00', close: '18:00' },
      miércoles: { open: '07:00', close: '18:00' },
      jueves: { open: '07:00', close: '18:00' },
      viernes: { open: '07:00', close: '18:00' },
      sábado: { open: '07:00', close: '18:00' },
      domingo: 'cerrado',
    },
    note: 'En feriados el horario puede cambiar. Escríbenos antes de venir.',
  },
  hero: {
    title: 'Café La Esquina',
    subtitle: 'Café recién molido, desayunos y dulces caseros frente al parque.',
    image: 'hero.jpg',
    imageAlt: 'Ilustración de ejemplo de una mesa con café, desayuno y dulces',
    ctaLabel: 'Escribir por WhatsApp',
    featured: {
      image: 'destacado.jpg',
      imageAlt: 'Ilustración de ejemplo de una taza de café con un corazón dibujado en la espuma',
    },
  },
  gallery: [
    {
      image: 'galeria-1.jpg',
      alt: 'Ilustración de ejemplo de una taza de café',
      caption: 'Café de la casa',
    },
    {
      image: 'galeria-2.jpg',
      alt: 'Ilustración de ejemplo de un desayuno',
      caption: 'Desayuno completo',
    },
    { image: 'galeria-3.jpg', alt: 'Ilustración de ejemplo de la vitrina de dulces' },
    { image: 'galeria-4.jpg', alt: 'Ilustración de ejemplo de una mesa con café y dulces' },
    { image: 'galeria-5.jpg', alt: 'Ilustración de ejemplo de seis tazas de café' },
    { image: 'galeria-6.jpg', alt: 'Ilustración de ejemplo de granos de café' },
  ],
  // DATOS DE MUESTRA: reseñas inventadas. Reemplázalas por reseñas reales antes de publicar.
  reviews: {
    averageRating: 4.7,
    totalReviews: 86,
    googleReviewsUrl: 'https://www.google.com/maps/search/?api=1&query=7.9608,-80.4291',
    items: [
      {
        author: 'María G.',
        rating: 5,
        text: 'El mejor café del centro y la atención siempre es amable.',
        date: '2026-10-12',
        source: 'Google',
      },
      {
        author: 'Luis R.',
        rating: 5,
        text: 'Los desayunos llegan rápido y calientes. Muy recomendado.',
        date: '2026-09-03',
        source: 'Google',
      },
      {
        author: 'Ana P.',
        rating: 4,
        text: 'Lugar tranquilo para trabajar. A veces cuesta encontrar mesa.',
        date: '2026-08-21',
        source: 'Google',
      },
      {
        author: 'Carlos D.',
        rating: 5,
        text: 'El dulce de tres leches es buenísimo. Vuelvo cada semana.',
        date: '2026-07-15',
        source: 'Google',
      },
    ],
  },
  seo: {
    title: 'Café La Esquina | Café y desayunos en Chitré',
    description:
      'Café recién molido, desayunos y dulces caseros frente al parque, en Chitré, Herrera. Escríbenos por WhatsApp.',
    ogImage: 'og.jpg',
    siteUrl: 'https://demo-base.example.com',
    keywords: ['café en Chitré', 'desayunos en Chitré', 'cafetería Herrera'],
  },
  creditUrl: 'https://example.com', // Cambia por la página de Centrix.
};
