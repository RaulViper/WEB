import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://2cuates.com',
  trailingSlash: 'always',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin') && !page.includes('/gracias') && !page.includes('/thanks'),
      i18n: { defaultLocale: 'es', locales: { es: 'es-PE', en: 'en-US' } },
    }),
  ],
});
