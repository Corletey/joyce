/**
 * Paints the words on the wall in the pictures that WhatsApp and Facebook show beside a link. They are the
 * same in every language: the name of the shop, and where it is. src/lib/share-picture.ts puts them
 * together with the goods when the site is built, which needs no browser and no letter files that way.
 *
 *   node studio/share.mjs
 */
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const file = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const font = file(
  'node_modules/@fontsource/protest-strike/files/protest-strike-latin-400-normal.woff2',
).toString('base64');

const WORDS = {
  name: { class: 'wall', text: "Joyce's<br />Choice" },
  place: { class: 'wall', text: 'Bomso,<br />Kumasi' },
  sign: { class: 'awning', text: "Joyce's Choice, Kumasi" },
};

const page = `<!doctype html><style>
  ${file('src/styles/tokens.css')}
  ${file('src/styles/global.css')
    .toString()
    .replace(/@import[^;]+;/g, '')}
  @font-face { font-family: 'Protest Strike'; src: url(data:font/woff2;base64,${font}) }
  body { background: none }
  p { width: max-content; max-width: none; padding: 20px; text-align: center; background: none !important }
  p.lettered { font-size: 84px; line-height: 0.95 }
  p.wall { color: var(--awning-deep) }
  p.awning { font-size: 52px }
</style>
${Object.entries(WORDS)
  .map(([id, word]) => `<p id="${id}" class="lettered outlined ${word.class}">${word.text}</p>`)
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
