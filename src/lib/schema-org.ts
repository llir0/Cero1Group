import { distributor, restaurant, site } from '../config/index.ts';
import { DAYS } from './hours.ts';
import { hasSection } from './sections.ts';
import { absoluteUrl } from './seo.ts';

const TYPES = {
  base: 'LocalBusiness',
  restaurante: 'Restaurant',
  salon: 'BeautySalon',
  distribuidora: 'WholesaleStore',
} as const;

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

function restaurantData() {
  if (!restaurant) return {};
  const { currency } = restaurant;
  return {
    servesCuisine: restaurant.servesCuisine,
    priceRange: restaurant.priceRange,
    acceptsReservations: restaurant.acceptsReservations,
    paymentAccepted: restaurant.paymentMethods.join(', '),
    hasMenu: hasSection('menu')
      ? {
          '@type': 'Menu',
          url: absoluteUrl('/#menu'),
          hasMenuSection: restaurant.menuCategories.map((category) => ({
            '@type': 'MenuSection',
            name: category.name,
            description: category.description,
            hasMenuItem: category.items.map((item) => ({
              '@type': 'MenuItem',
              name: item.name,
              description: item.description,
              offers: {
                '@type': 'Offer',
                price: item.price.toFixed(2),
                priceCurrency: currency,
              },
            })),
          })),
        }
      : undefined,
  };
}

function distributorData() {
  if (!distributor || !hasSection('menu')) return {};
  return {
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Catálogo',
      url: absoluteUrl('/#catalogo'),
      itemListElement: distributor.categories.map((category) => ({
        '@type': 'OfferCatalog',
        name: category.name,
        itemListElement: category.items.map((item) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Product', name: item.name, description: item.description },
        })),
      })),
    },
  };
}

/** Datos estructurados del negocio, listos para insertar en un <script type="application/ld+json">. */
export function businessJsonLd(image: string): string {
  const { business, contact, location, hours, reviews } = site;
  const store = {
    '@type': TYPES[business.type],
    '@id': absoluteUrl('/#negocio'),
    name: business.name,
    slogan: business.slogan,
    description: business.shortDescription,
    url: absoluteUrl('/'),
    image,
    telephone: contact.phone,
    email: contact.email,
    foundingDate: business.foundedYear?.toString(),
    ...(location && {
      address: {
        '@type': 'PostalAddress',
        streetAddress: location.addressLine,
        addressLocality: location.district,
        addressRegion: location.province,
        addressCountry: location.country,
      },
      geo: { '@type': 'GeoCoordinates', latitude: location.lat, longitude: location.lng },
      hasMap: location.googleMapsUrl,
    }),
    openingHoursSpecification:
      hours &&
      DAYS.flatMap((day, i) => {
        const h = hours.days[day];
        if (h === 'cerrado') return [];
        return {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: `https://schema.org/${WEEKDAYS[i]}`,
          opens: h.open,
          closes: h.close,
        };
      }),
    aggregateRating:
      reviews && hasSection('reviews')
        ? {
            '@type': 'AggregateRating',
            ratingValue: reviews.averageRating,
            reviewCount: reviews.totalReviews,
            bestRating: 5,
          }
        : undefined,
    sameAs: [contact.instagram, contact.facebook, contact.tiktok].filter(Boolean),
    ...restaurantData(),
    ...distributorData(),
  };
  // WebSite le dice a Google qué nombre mostrar sobre el enlace.
  const website = {
    '@type': 'WebSite',
    '@id': absoluteUrl('/#sitio'),
    name: business.name,
    url: absoluteUrl('/'),
    inLanguage: 'es-PA',
    publisher: { '@id': store['@id'] },
  };
  const data = { '@context': 'https://schema.org', '@graph': [website, store] };
  // Escapar "<" impide que un texto de la configuración cierre la etiqueta <script>.
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}
