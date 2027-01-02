import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { DEFAULT_LANGUAGE, LANGUAGES } from './src/i18n/languages.ts';
import { lastChange } from './src/lib/last-change.ts';
import { siteAddress } from './src/lib/site-address.ts';

export default defineConfig({
  site: siteAddress(process.env) ?? 'http://localhost:4321',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Pages that only appear when something is wrong, and those that open with an invitation.
      filter: (page) => !/\/(404|offline|error)\/?$|\/invited\//.test(page),
      serialize: (item) => ({ ...item, lastmod: lastChange(new URL(item.url).pathname) }),
      i18n: {
        defaultLocale: DEFAULT_LANGUAGE,
        locales: Object.fromEntries(LANGUAGES.map((lang) => [lang, lang])),
      },
    }),
  ],
  build: { inlineStylesheets: 'auto' },
  // Cloudflare stops a build after 20 minutes, and avif pictures take most of that time. One step less
  // effort than usual makes them three times faster and only about 6 % larger.
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
      config: { avif: { effort: 3 } },
    },
  },
  // Never inline scripts into the HTML: the security policy in public/_headers only allows files.
  vite: { build: { assetsInlineLimit: 0 } },
});
