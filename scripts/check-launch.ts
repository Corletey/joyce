/**
 * Lists what still needs the owner before the site goes live.
 * With --strict it fails on blockers, so `npm run build:production` cannot publish a dead number.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { site } from '../src/constants/index.ts';
import { productTexts } from '../src/i18n/index.ts';
import { isValidGhanaPhone } from '../src/lib/phone.ts';

interface ProductFile {
  id: string;
  name: string;
  image?: unknown;
  options: { id: string; price: number | null }[];
}

const folder = new URL('../src/content/products/', import.meta.url);
const products = readdirSync(folder).map(
  (file) =>
    ({
      ...JSON.parse(readFileSync(new URL(file, folder), 'utf8')),
      id: file.replace('.json', ''),
    }) as ProductFile,
);

const blockers: string[] = [];
if (!isValidGhanaPhone(site.phone)) {
  blockers.push('Phone number in src/constants/business.ts must be +233 followed by nine digits.');
}

if (!process.env.SITE_URL?.startsWith('https://')) {
  blockers.push('SITE_URL must be the full address of the site, starting with https://.');
}

const noPrice = products.flatMap(({ id: product, name, options }) =>
  options
    .filter(({ price }) => price === null)
    .map(({ id }) => `${name} (${productTexts.en[product]?.options[id]})`),
);
const noImage = products.filter(({ image }) => !image).map(({ name }) => name);

const print = (title: string, items: string[]) =>
  console.log(`\n${title}: ${items.length}${items.map((item) => `\n  - ${item}`).join('')}`);
print('BLOCKERS', blockers);
print('Prices still missing', noPrice);
print('Photos still missing', noImage);

if (process.argv.includes('--strict') && blockers.length > 0) process.exitCode = 1;
