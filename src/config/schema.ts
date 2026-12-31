import { z } from 'astro/zod';
import { contrast, DARK, LIGHT, MIN_CONTRAST, SURFACE, textOn } from '../lib/contrast.ts';
import { DAYS } from '../lib/hours.ts';

export const SECTION_IDS = [
  'hero',
  'dailySpecials',
  'menu',
  'delivery',
  'about',
  'hours',
  'location',
  'gallery',
  'reviews',
  'contact',
] as const;
export type SectionId = (typeof SECTION_IDS)[number];

const text = z.string().trim().min(1, 'No puede quedar vacío');
const url = z.string().url('Debe ser una dirección completa, con https://');
const hexColor = z
  .string()
  .regex(/^#[0-9a-f]{6}$/i, 'Usa un color hexadecimal de 6 dígitos, ej. #1F4E5F');
const fileName = z
  .string()
  .regex(
    /^[^/\\]+\.(jpe?g|png|webp|avif|svg)$/i,
    'Escribe solo el nombre del archivo, ej. "hero.jpg"',
  );
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Usa formato de 24 horas, ej. 07:00');

const primaryColor = hexColor.superRefine((color, ctx) => {
  // El primario lleva texto blanco encima y también se usa como texto sobre la superficie clara.
  const ratio = Math.min(contrast(color, LIGHT), contrast(color, SURFACE));
  if (ratio < MIN_CONTRAST) {
    ctx.addIssue({
      code: 'custom',
      message: `Cambia brand.primaryColor (${color}): su contraste con blanco es ${ratio.toFixed(2)}:1 y se necesita ${MIN_CONTRAST}:1. Usa un tono más oscuro.`,
    });
  }
});

const accentColor = hexColor.superRefine((color, ctx) => {
  const ratio = contrast(color, textOn(color));
  if (ratio < MIN_CONTRAST) {
    ctx.addIssue({
      code: 'custom',
      message: `Cambia brand.accentColor (${color}): ni el texto blanco ni el oscuro (${DARK}) llegan a ${MIN_CONTRAST}:1 encima (máximo ${ratio.toFixed(2)}:1). Usa un tono más claro o más oscuro.`,
    });
  }
});

const dayHours = z.union([
  z.literal('cerrado'),
  z
    .object({ open: time, close: time })
    .strict()
    .refine((h) => h.open !== h.close, 'La hora de abrir y la de cerrar no pueden ser iguales'),
]);

const byDay = <T extends z.ZodTypeAny>(value: T) =>
  z
    .object(Object.fromEntries(DAYS.map((day) => [day, value])) as Record<(typeof DAYS)[number], T>)
    .strict();

/* ---------- Versión restaurante ---------- */

const id = z
  .string()
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Usa minúsculas, números y guiones, ej. "arroz-con-pollo"');
const price = z
  .number()
  .positive('El precio debe ser mayor que 0')
  .refine((p) => Math.abs(p * 100 - Math.round(p * 100)) < 1e-6, 'Usa máximo dos decimales');
const dishText = { name: text, description: text.max(120, 'Máximo 120 caracteres'), price };

const menuItem = z
  .object({
    id,
    ...dishText,
    image: fileName.optional(),
    imageAlt: text.optional(),
    tags: z.array(z.enum(['picante', 'vegetariano', 'sin gluten', 'más pedido'])).default([]),
    available: z.boolean().default(true),
  })
  .strict()
  .refine((item) => !item.image || item.imageAlt, {
    path: ['imageAlt'],
    message: 'Si el plato tiene foto, describe la foto en imageAlt',
  });

const restaurant = z
  .object({
    currency: z.string().length(3).default('USD'),
    currencySymbol: text.default('$'),
    servesCuisine: z.array(text).min(1),
    priceRange: text,
    acceptsReservations: z.boolean(),
    menuCategories: z
      .array(
        z
          .object({ id, name: text, description: text.optional(), items: z.array(menuItem).min(1) })
          .strict(),
      )
      .min(1),
    dailySpecials: z
      .object({
        enabled: z.boolean(),
        title: text.default('Plato del día'),
        days: byDay(z.array(z.union([id, z.object(dishText).strict()])).default([])),
      })
      .strict(),
    delivery: z
      .object({
        enabled: z.boolean(),
        minimumOrder: price.optional(),
        fee: z.number().nonnegative().optional(),
        zones: z.array(text).default([]),
        hours: text.optional(),
        note: text.optional(),
      })
      .strict()
      .refine((d) => !d.enabled || d.zones.length > 0, {
        path: ['zones'],
        message: 'Si hay delivery, escribe al menos una zona',
      }),
    takeaway: z.object({ enabled: z.boolean() }).strict(),
    paymentMethods: z.array(z.enum(['Efectivo', 'Yappy', 'Tarjeta', 'ACH'])).min(1),
  })
  .strict()
  .superRefine((r, ctx) => {
    const seen = new Set<string>();
    const unique = (value: string, path: (string | number)[]) => {
      if (seen.has(value))
        ctx.addIssue({ code: 'custom', path, message: `El id "${value}" está repetido` });
      seen.add(value);
    };
    r.menuCategories.forEach((c, i) => {
      c.items.forEach((item, j) => unique(item.id, ['menuCategories', i, 'items', j, 'id']));
    });
    const dishIds = new Set(seen);
    seen.clear();
    r.menuCategories.forEach((c, i) => unique(c.id, ['menuCategories', i, 'id']));
    for (const day of DAYS) {
      r.dailySpecials.days[day].forEach((special, i) => {
        if (typeof special === 'string' && !dishIds.has(special)) {
          ctx.addIssue({
            code: 'custom',
            path: ['dailySpecials', 'days', day, i],
            message: `No hay ningún plato con id "${special}" en el menú`,
          });
        }
      });
    }
  });

/* ---------- Versión distribuidora ---------- */

const product = z
  .object({
    id,
    name: text,
    description: text.max(120, 'Máximo 120 caracteres').optional(),
    /** Medidas o presentaciones que se cotizan por separado. */
    options: z.array(text).min(2).optional(),
    image: fileName,
    imageAlt: text,
  })
  .strict();

const distributor = z
  .object({
    categories: z
      .array(
        z
          .object({ id, name: text, description: text.optional(), items: z.array(product).min(1) })
          .strict(),
      )
      .min(1),
    /** Pasos de compra que se muestran en la sección "Cómo comprar". */
    steps: z
      .array(z.object({ title: text, text }).strict())
      .min(2)
      .max(4),
    note: text.optional(),
  })
  .strict()
  .superRefine((d, ctx) => {
    const check = (ids: string[], path: string) =>
      ids
        .filter((value, i) => ids.indexOf(value) !== i)
        .forEach((value) =>
          ctx.addIssue({
            code: 'custom',
            path: [path],
            message: `El id "${value}" está repetido`,
          }),
        );
    check(
      d.categories.map((c) => c.id),
      'categories',
    );
    check(
      d.categories.flatMap((c) => c.items.map((item) => item.id)),
      'categories',
    );
  });

/* ---------- Configuración completa ---------- */

export const siteSchema = z
  .object({
    business: z
      .object({
        name: text,
        slogan: text,
        shortDescription: text.max(160, 'Máximo 160 caracteres'),
        longDescription: text,
        type: z.enum(['base', 'restaurante', 'salon', 'distribuidora']),
        logo: fileName.optional(),
        icon: fileName.optional(),
        foundedYear: z.number().int().min(1800).max(2100).optional(),
        highlights: z
          .array(text)
          .max(2, 'Máximo 2: el año de fundación cuenta como el tercero')
          .default([]),
      })
      .strict(),
    brand: z
      .object({
        primaryColor,
        accentColor,
        fontFamily: z
          .object({
            name: text,
            file: z
              .string()
              .regex(/^[^/\\]+\.woff2$/, 'Debe ser un archivo .woff2 de public/fonts'),
          })
          .strict()
          .optional(),
        radius: z.enum(['none', 'sm', 'md']).default('sm'),
        darkMode: z.boolean().default(false),
      })
      .strict(),
    contact: z
      .object({
        person: text.optional(),
        whatsapp: z
          .string()
          .regex(/^\d{8,15}$/, 'Solo números, con código de país, ej. 50760000000'),
        whatsappDefaultMessage: text,
        phone: z.string().regex(/^\+\d[\d\s-]{7,}$/, 'Con código de país, ej. +507 6000-0000'),
        email: z.string().email().optional(),
        instagram: url.optional(),
        facebook: url.optional(),
        tiktok: url.optional(),
      })
      .strict(),
    location: z
      .object({
        addressLine: text,
        district: text,
        province: text,
        country: z.string().length(2),
        lat: z.number().min(-90).max(90),
        lng: z.number().min(-180).max(180),
        googleMapsUrl: url,
        reference: text,
      })
      .strict()
      .optional(),
    hours: z
      .object({ days: byDay(dayHours), note: text.optional() })
      .strict()
      .optional(),
    hero: z
      .object({
        title: text,
        subtitle: text,
        image: fileName,
        imageAlt: text,
        ctaLabel: text,
        featured: z
          .object({ image: fileName, imageAlt: text, spin: z.boolean().default(true) })
          .strict()
          .optional(),
      })
      .strict(),
    gallery: z
      .array(z.object({ image: fileName, alt: text, caption: text.optional() }).strict())
      .min(3)
      .max(12)
      .optional(),
    reviews: z
      .object({
        averageRating: z.number().min(1).max(5),
        totalReviews: z.number().int().positive(),
        googleReviewsUrl: url,
        items: z
          .array(
            z
              .object({
                author: text,
                rating: z.number().int().min(1).max(5),
                text,
                date: z.string().date('Usa el formato AAAA-MM-DD'),
                source: z.literal('Google'),
              })
              .strict(),
          )
          .min(3)
          .max(6),
      })
      .strict()
      .optional(),
    seo: z
      .object({
        title: text,
        description: text.max(160, 'Máximo 160 caracteres'),
        ogImage: fileName,
        siteUrl: url,
        keywords: z.array(text).default([]),
      })
      .strict(),
    sections: z
      .object({
        ...(Object.fromEntries(SECTION_IDS.map((s) => [s, z.boolean().default(true)])) as Record<
          SectionId,
          z.ZodDefault<z.ZodBoolean>
        >),
        order: z
          .array(z.enum(SECTION_IDS))
          .refine((o) => new Set(o).size === o.length, 'Hay una sección repetida')
          .optional(),
      })
      .strict()
      .default({}),
    creditUrl: url.optional(),
    vertical: z
      .object({ restaurant: restaurant.optional(), distributor: distributor.optional() })
      .strict()
      .optional(),
  })
  .strict()
  .refine((s) => s.business.type !== 'restaurante' || s.vertical?.restaurant, {
    path: ['vertical', 'restaurant'],
    message: 'business.type es "restaurante": falta llenar vertical.restaurant',
  })
  .refine((s) => s.business.type !== 'distribuidora' || s.vertical?.distributor, {
    path: ['vertical', 'distributor'],
    message: 'business.type es "distribuidora": falta llenar vertical.distributor',
  });

export type SiteConfigInput = z.input<typeof siteSchema>;
export type SiteConfig = z.output<typeof siteSchema>;
export type Product = z.output<typeof product>;
export type Restaurant = z.output<typeof restaurant>;

/** Valida la configuración y, si algo falla, detiene el build con una lista legible. */
export function parseConfig(client: string, input: SiteConfigInput): SiteConfig {
  const result = siteSchema.safeParse(input);
  if (result.success) return result.data;
  const problems = result.error.issues.map(
    (i) => `  • ${i.path.join('.') || 'config'}: ${i.message}`,
  );
  throw new Error(
    `\nConfiguración inválida en src/clients/${client}/config.ts\n${problems.join('\n')}\n`,
  );
}
