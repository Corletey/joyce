# 0002: English and French, with the words kept apart from the facts

- Status: accepted
- Date: 30 December 2026

## Why a decision was needed

The site must work in English and French. If every page existed twice, a price or a layout would have
to be changed in two places, and the two would soon disagree.

## Decision

- Each page is written once, under `src/pages/[...lang]/`, and built for each language. English is at
  `/shop/` and French is at `/fr/shop/`.
- Facts such as prices are in `src/content/`. Words are in `src/i18n/`, one file for each language.
- `npm run check:translations` fails when a word, product, size or blog post is missing in one
  language. CI runs it.
- French pages also show the health warnings in English, because that is the wording the FDA requires.

## Other options

- **An automatic translation button:** no work, but the quality is uneven, search engines do not see
  the French pages, and it loads another company's code.
- **French added later:** it would mean touching every page twice.

## What follows

- Anyone adding a product writes it in both languages.
- The order message is in the customer's language, so the shop will receive some orders in French.
- A third language needs its own files and an entry in `src/i18n/languages.ts`.

## Note, 31 December 2026

The order message is now always in English, whatever language the customer reads. The shop works in
English and could not read French orders. The French page tells the customer so before they send it.
