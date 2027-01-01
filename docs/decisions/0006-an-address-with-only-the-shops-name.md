# 0006: An address with only the shop's name

- Status: accepted
- Date: 1 January 2027
- Replaces: the first sentence of the decision in [0003](0003-hosting-on-cloudflare.md), about the Cloudflare
  service that shows the files. The site stays at Cloudflare.

## Why a decision was needed

The free address of a Cloudflare Worker is `https://<project>.<account>.workers.dev`. The word in the middle
names the whole account. It can be changed but not left out. The owner wants a free address with the shop's
name and nothing else.

## Decision

Show the site with Cloudflare Pages. Its free address is `https://<project>.pages.dev`, so ours is
`https://joyces-choice.pages.dev`.

## Other options

- **A Worker with a neutral word in the middle,** such as the name of the city. The address is longer and
  harder to say.
- **A domain of the shop's own.** The best address, but it costs money every year. It can be added to Pages
  at any time.
- **Netlify,** whose free addresses also have one name only. The owner prefers Cloudflare, and a later domain
  gets its protection against robots in the same place.

## What follows

- Cloudflare recommends Workers for new sites and calls Pages the "legacy" way in its menu. On 1 January
  2027 its documentation named no date on which Pages ends. If it does one day, a Worker can show the same
  files, and Cloudflare has
  [a guide for the move](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/).
  The free address would change then. A domain of its own would stay the same.
- There is less to fill in: no token, no commands for publishing and no variable. Cloudflare tells every
  build its address, and `src/lib/site-address.ts` turns it into the one for customers.
- `wrangler.jsonc` is gone, because Pages does not need it.
- Pages allows other sites to read our files by script, unless it is told not to. A line in
  `public/_headers` takes that permission away.
- The repository can be private. Cloudflare's documentation says that Pages works with both kinds.
