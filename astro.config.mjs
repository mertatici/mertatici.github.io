import { defineConfig } from 'astro/config';

// Static site deployed at https://mertatici.github.io
export default defineConfig({
  site: 'https://mertatici.github.io',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'tr'],
    routing: { prefixDefaultLocale: false },
  },
});
