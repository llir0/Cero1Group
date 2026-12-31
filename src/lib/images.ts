import type { ImageMetadata } from 'astro';
import { clientId } from '../config/index.ts';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '@client/*.{jpg,jpeg,png,webp,avif,svg}',
);

/** Carga una foto de src/clients/<cliente>/ por su nombre de archivo. */
export async function clientImage(name: string): Promise<ImageMetadata> {
  const path = `/src/clients/${clientId}/${name}`;
  const load = files[path];
  if (!load) throw new Error(`No existe la foto "${name}". Colócala en ${path.slice(1)}`);
  return (await load()).default;
}

/** Mismos parámetros para la portada y su precarga; si difieren, la foto se baja dos veces. */
export const HERO_IMAGE = { widths: [480, 768, 1080, 1440, 1920], quality: 60 };
