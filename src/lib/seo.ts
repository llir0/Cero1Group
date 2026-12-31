import { getImage } from 'astro:assets';
import { site } from '../config/index.ts';
import { clientImage } from './images.ts';

export const absoluteUrl = (path: string) => new URL(path, site.seo.siteUrl).href;

/** Imagen para compartir en redes, siempre de 1200 × 630. */
export async function ogImageUrl(): Promise<string> {
  const image = await getImage({
    src: await clientImage(site.seo.ogImage),
    width: 1200,
    height: 630,
    fit: 'cover',
    format: 'jpg',
  });
  return absoluteUrl(image.src);
}
