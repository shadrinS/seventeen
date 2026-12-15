// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Адрес сайта. Когда купим домен — поменять здесь (влияет на canonical, sitemap, OG).
const SITE = process.env.SITE_URL ?? 'https://seventeen-thailand.com';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'ru', locales: { ru: 'ru-RU' } },
    }),
  ],
});
