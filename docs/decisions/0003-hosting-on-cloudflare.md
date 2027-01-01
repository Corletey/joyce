# 0003: Hosting on Cloudflare

- Status: accepted. The service that shows the files, and what it needs, was replaced by
  [0006](0006-an-address-with-only-the-shops-name.md) on 1 January 2027.
- Date: 30 December 2026

## Why a decision was needed

The first plan was Netlify. The owner prefers Cloudflare.

## Decision

Serve the built files with Cloudflare Workers static assets. Cloudflare documents its older product,
Pages, separately, but its guide for Astro uses Workers.

## What follows

- `wrangler.jsonc` and `public/_headers` replace `netlify.toml`.
- The build needs `SITE_URL`, because Cloudflare does not tell the build its address.
- Requests for static files are free and unlimited on the free plan, according to Cloudflare's billing
  page on 30 December 2026.
- Protection against robots is in the same place as the hosting. See [security.md](../security.md).
