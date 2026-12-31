import type { APIRoute } from 'astro';
import { UNWANTED_CRAWLERS } from '@/constants';

export const GET: APIRoute = ({ site }) =>
  new Response(
    [
      'User-agent: *',
      'Allow: /',
      '',
      ...UNWANTED_CRAWLERS.map((name) => `User-agent: ${name}`),
      'Disallow: /',
      '',
      `Sitemap: ${new URL('/sitemap-index.xml', site).href}`,
      '',
    ].join('\n'),
  );
