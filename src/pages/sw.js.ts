import type { APIRoute } from 'astro';
import { LANGUAGES, localPath } from '@/i18n';
import worker from '@/scripts/service-worker.js?raw';

const spare = LANGUAGES.map((lang) => ({
  folder: localPath(lang, '/'),
  offline: localPath(lang, '/offline/'),
  broken: localPath(lang, '/error/'),
}));

/**
 * The service worker must be at the root of the site to look after all of it. The number of the build
 * changes the file, which tells browsers to fetch the spare pages again after every release.
 */
export const GET: APIRoute = () =>
  new Response(
    `const BUILD = ${Date.now()};\nconst SPARE = ${JSON.stringify(spare)};\n\n${worker}`,
    {
      headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
    },
  );
