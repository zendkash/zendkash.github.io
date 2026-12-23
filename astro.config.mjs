import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kashino.info',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'jp'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
