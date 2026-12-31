import { fileURLToPath } from 'node:url';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { clientId, site } from './src/config/index.ts';

export default defineConfig({
  output: 'static',
  site: site.seo.siteUrl,
  integrations: [sitemap()],
  // Todo el CSS cabe en unos pocos KB: incrustarlo ahorra una petición que bloquea el render.
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  vite: {
    // Solo entran al build las fotos del cliente activo.
    resolve: {
      alias: {
        '@client': fileURLToPath(new URL(`./src/clients/${clientId}`, import.meta.url)),
      },
    },
    // @astrojs/sitemap instala Zod 4; sin esto el build lo usaría en lugar del Zod 3 de Astro.
    ssr: { noExternal: ['zod'] },
  },
});
