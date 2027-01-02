import type { APIRoute } from 'astro';
import { INDEX_NOW } from '@/constants';

/** Proves to search engines that whoever announces our pages also owns the site. */
export const getStaticPaths = () => [{ params: { key: INDEX_NOW.key } }];

export const GET: APIRoute = () => new Response(INDEX_NOW.key);
