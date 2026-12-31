/**
 * Fails when anything on the site exists in one language only: page words, shop sections, products,
 * sizes and blog posts. Also refuses long dashes, which our writing rules do not use.
 */
import { readdirSync, readFileSync } from 'node:fs';
import {
  categoryTexts,
  DEFAULT_LANGUAGE,
  LANGUAGES,
  productNames,
  productTexts,
  texts,
} from '../src/i18n/index.ts';
import { findGaps, onlyInOne, plainFrenchSpaces } from '../src/lib/translations.ts';

const content = new URL('../src/content/', import.meta.url);
const read = (path: string) => readFileSync(new URL(path, content), 'utf8');
const problems: string[] = [];
const report = (title: string, items: string[]) =>
  problems.push(...items.map((item) => `${title}: ${item}`));

const ids = (items: { id: string }[] = []) => items.map(({ id }) => id);
const products = readdirSync(new URL('products/', content)).map((file) => {
  const { options, gallery } = JSON.parse(read(`products/${file}`));
  return { id: file.replace('.json', ''), options: ids(options), pictures: ids(gallery) };
});
const categories = ids(JSON.parse(read('categories.json')));
const posts = (lang: string) => readdirSync(new URL(`posts/${lang}/`, content));

for (const lang of LANGUAGES) {
  report(`${lang} words`, findGaps(texts[DEFAULT_LANGUAGE], texts[lang]));
  report(`${lang} sections`, findGaps(categoryTexts[DEFAULT_LANGUAGE], categoryTexts[lang]));
  report(`${lang} products`, findGaps(productTexts[DEFAULT_LANGUAGE], productTexts[lang]));
  report(`${lang} section ids`, onlyInOne(categories, Object.keys(categoryTexts[lang])));
  report(`${lang} product ids`, onlyInOne(ids(products), Object.keys(productTexts[lang])));
  const named = Object.keys(productNames[lang]);
  report(
    `${lang} name without a product`,
    named.filter((id) => !ids(products).includes(id)),
  );
  for (const { id, options, pictures } of products) {
    const text = productTexts[lang][id];
    report(`${lang} sizes of ${id}`, onlyInOne(options, Object.keys(text?.options ?? {})));
    report(`${lang} pictures of ${id}`, onlyInOne(pictures, Object.keys(text?.pictures ?? {})));
  }
  report(`${lang} posts`, onlyInOne(posts(DEFAULT_LANGUAGE), posts(lang)));
  for (const file of posts(lang)) {
    if (/[\u2013\u2014]/.test(read(`posts/${lang}/${file}`))) report('long dash', [file]);
  }
}
for (const file of readdirSync(new URL('../src/i18n/', import.meta.url))) {
  if (/[\u2013\u2014]/.test(read(`../i18n/${file}`))) report('long dash', [file]);
}

const french = Object.fromEntries(posts('fr').map((file) => [file, read(`posts/fr/${file}`)]));
report(
  'use a non-breaking space in French',
  [{ ...texts.fr, ...categoryTexts.fr, ...french }, productTexts.fr, productNames.fr].flatMap(
    (words) => plainFrenchSpaces(words),
  ),
);

if (problems.length > 0) {
  console.error(`Translation problems: ${problems.length}\n  - ${problems.join('\n  - ')}`);
  process.exitCode = 1;
} else {
  console.log(`Translations complete: ${LANGUAGES.join(', ')}, ${products.length} products.`);
}
