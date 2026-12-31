import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { DEFAULT_LANGUAGE, LANGUAGES } from './src/i18n/languages.ts';

// The public address of the site. Search engines need absolute links, so it must be right.
// SITE_URL is set in Cloudflare. The live build refuses to run without it.
const site = process.env.SITE_URL ?? 'http://localhost:4321';

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Pages that only appear when something is wrong.
      filter: (page) => !/\/(404|offline|error)\/?$/.test(page),
      i18n: {
        defaultLocale: DEFAULT_LANGUAGE,
        locales: Object.fromEntries(LANGUAGES.map((lang) => [lang, lang])),
      },
    }),
  ],
  build: { inlineStylesheets: 'auto' },
  // Never inline scripts into the HTML: the security policy in public/_headers only allows files.
  vite: { build: { assetsInlineLimit: 0 } },
});
