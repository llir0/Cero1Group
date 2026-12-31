import { distributor, restaurant, site } from '../config/index.ts';
import type { SectionId } from '../config/schema.ts';
import { DAYS } from './hours.ts';

type Section = { id: SectionId; anchor: string; label: string; inNav: boolean };

const specials = restaurant?.dailySpecials;

/** Días que tienen plato del día. */
export const specialDays = DAYS.filter((day) => specials?.days[day].length);

/** El pedido por WhatsApp existe si hay delivery o retiro; una distribuidora siempre cotiza. */
export const orderingEnabled = Boolean(
  distributor || restaurant?.delivery.enabled || restaurant?.takeaway.enabled,
);

const all: Record<
  SectionId,
  Omit<Section, 'id' | 'inNav'> & { inNav?: false; available?: boolean }
> = {
  hero: { anchor: 'inicio', label: 'Inicio' },
  dailySpecials: {
    anchor: 'plato-del-dia',
    label: specials?.title ?? '',
    available: Boolean(specials?.enabled && specialDays.length),
  },
  menu: distributor
    ? { anchor: 'catalogo', label: 'Catálogo' }
    : { anchor: 'menu', label: 'Menú', available: Boolean(restaurant) },
  delivery: distributor
    ? { anchor: 'como-comprar', label: 'Cómo comprar' }
    : {
        anchor: 'delivery',
        label: 'Delivery',
        inNav: false,
        available: Boolean(restaurant?.delivery.enabled),
      },
  about: { anchor: 'nosotros', label: 'Nosotros' },
  hours: { anchor: 'horario', label: 'Horario', available: Boolean(site.hours) },
  location: { anchor: 'ubicacion', label: 'Ubicación', available: Boolean(site.location) },
  gallery: { anchor: 'galeria', label: 'Galería', available: Boolean(site.gallery) },
  reviews: { anchor: 'resenas', label: 'Reseñas', available: Boolean(site.reviews) },
  contact: { anchor: 'contacto', label: 'Contacto' },
};

const defaultOrder: SectionId[] = restaurant
  ? [
      'hero',
      'dailySpecials',
      'menu',
      'delivery',
      'gallery',
      'reviews',
      'hours',
      'location',
      'contact',
    ]
  : distributor
    ? ['hero', 'about', 'menu', 'delivery', 'gallery', 'reviews', 'hours', 'location', 'contact']
    : ['hero', 'about', 'hours', 'location', 'gallery', 'reviews', 'contact'];

/** Secciones que se muestran, en orden: activadas en la configuración y con datos. */
export const activeSections: Section[] = (site.sections.order ?? defaultOrder)
  .filter((id) => site.sections[id] && all[id].available !== false)
  .map((id) => ({
    id,
    anchor: all[id].anchor,
    label: all[id].label,
    inNav: all[id].inNav ?? true,
  }));

export const navSections = activeSections.filter((s) => s.inNav);
export const hasSection = (id: SectionId) => activeSections.some((s) => s.id === id);
