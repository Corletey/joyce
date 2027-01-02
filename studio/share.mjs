/**
 * Paints the signs in the pictures that WhatsApp and Facebook show beside a link: our logo, and where the
 * shop is. They are the same in every language. src/lib/share-picture.ts puts them together with the
 * goods when the site is built, which needs no browser and no letter files that way.
 *
 *   node studio/share.mjs
 */
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { logo } from './logo.mjs';

const file = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const font = file(
  'node_modules/@fontsource/protest-strike/files/protest-strike-latin-400-normal.woff2',
).toString('base64');

const red = 'var(--awning-deep)';
const pale = 'var(--wall-pale)';
/** The logo in red, for the wall. Copies in a pale colour behind it make its edge. */
const onWall =
  logo('stack', { shelf: pale, sun: pale, awning: pale }) +
  logo('stack', { shelf: red, sun: 'var(--sun)', awning: red });

const WORDS = {
  name: `<div class="name">${onWall}</div>`,
  place: '<p class="lettered outlined wall">Bomso,<br />Kumasi</p>',
  sign: `<div class="line">${logo('wide')}</div>`,
};

const page = `<!doctype html><style>
  ${file('src/styles/tokens.css')}
  ${file('src/styles/global.css')
    .toString()
    .replace(/@import[^;]+;/g, '')}
  @font-face { font-family: 'Protest Strike'; src: url(data:font/woff2;base64,${font}) }
  body { background: none }
  body > * { width: max-content; padding: 20px; background: none !important }
  svg { display: block; overflow: visible }
  p.lettered { max-width: none; text-align: center; font-size: 84px; line-height: 0.95; color: ${red} }
  .name { display: grid }
  .name svg { grid-area: 1 / 1; width: 264px }
  .name svg:first-child path { stroke: ${pale}; stroke-width: 20; stroke-linejoin: round }
  .line svg { width: 330px }
</style>
${Object.entries(WORDS)
  .map(([id, word]) => word.replace(' ', ` id="${id}" `))
  .join('')}`;

const browser = await chromium.launch({ channel: 'chrome' });
const tab = await browser.newPage();
await tab.setContent(page);
await tab.evaluate(() => document.fonts.ready);
for (const id of Object.keys(WORDS)) {
  const picture = await tab.locator(`#${id}`).screenshot({ omitBackground: true });
  const { width, height, size } = await sharp(picture)
    .trim()
    .webp({ lossless: true })
    .toFile(`src/assets/share/${id}.webp`);
  console.log(`src/assets/share/${id}.webp, ${width} x ${height}, ${Math.round(size / 1000)} kB`);
}
await browser.close();
