/**
 * The public address of the site, or nothing when nobody has said it, as on your own computer. Search
 * engines need absolute links, so it must be right.
 */
export function siteAddress({ SITE_URL, CF_PAGES_URL }: NodeJS.ProcessEnv): string | undefined {
  // The shop's own domain, once it has one.
  if (SITE_URL) return SITE_URL;
  // Cloudflare tells every build where it will be: https://0a1b2c3d.joyces-choice.pages.dev. Customers use
  // the address without the first part, and that is the one which search engines should show.
  return CF_PAGES_URL?.replace(/^https:\/\/[^.]+\.(?=[^.]+\.pages\.dev)/, 'https://');
}
