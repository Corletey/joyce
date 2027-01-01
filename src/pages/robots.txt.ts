import type { APIRoute } from 'astro';
import { AI_TRAINING, UNWANTED_CRAWLERS } from '@/constants';

const keepOut = (names: readonly string[]) => [
  ...names.map((name) => `User-agent: ${name}`),
  'Disallow: /',
  '',
];

export const GET: APIRoute = ({ site }) =>
  new Response(
    [
      'User-agent: *',
      'Allow: /',
      '',
      ...keepOut([AI_TRAINING]),
      ...keepOut(UNWANTED_CRAWLERS),
      `Sitemap: ${new URL('/sitemap-index.xml', site).href}`,
      '',
    ].join('\n'),
  );
