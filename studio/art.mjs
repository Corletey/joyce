/**
 * Draws the flat artwork that the 3D scenes wear: the bottle labels and the name painted on the
 * shutter. It uses the website's own colours and lettering, so the two always match.
 *
 *   node studio/art.mjs <folder to write to>
 */
import { mkdirSync, readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const out = process.argv[2] ?? 'studio/out/art';
const file = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const font = (path) =>
  `url(data:font/woff2;base64,${file(`node_modules/${path}`).toString('base64')})`;

const styles = `
  ${file('src/styles/tokens.css')}
  @font-face { font-family: Sign; src: ${font('@fontsource/protest-strike/files/protest-strike-latin-400-normal.woff2')} }
  * { box-sizing: border-box; margin: 0 }
  body { font-family: Sign; background: transparent }
  .art { position: relative; display: grid; overflow: hidden; text-align: center; line-height: 0.95 }
`;

const tick = (colour, size) =>
  `<svg viewBox="0 0 40 32" width="${size}" fill="none" stroke="${colour}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17l10 10L35 5"/></svg>`;

/** The pierced concrete blocks that shade so many walls in Kumasi, drawn flat. */
const BLOCKS = {
  petal:
    '<path d="M0 0C28 6 44 22 50 50C22 44 6 28 0 0ZM100 0C72 6 56 22 50 50C78 44 94 28 100 0ZM0 100C28 94 44 78 50 50C22 56 6 72 0 100ZM100 100C72 94 56 78 50 50C78 56 94 72 100 100Z"/>',
  diamond: '<path d="M50 4L96 50L50 96L4 50ZM50 30L30 50L50 70L70 50Z" fill-rule="evenodd"/>',
  arch: '<path d="M8 100V50a42 42 0 0184 0V100H66V52a16 16 0 00-32 0V100Z"/>',
  sun: '<path d="M0 0H100V12A88 88 0 0012 100H0ZM40 100A60 60 0 01100 40V66A34 34 0 0066 100Z"/>',
};
const blocks = (kind, colour, size) =>
  `background-image:url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="${colour}">${BLOCKS[kind]}</svg>`)}');background-size:${size}px`;

const colours = Object.fromEntries(
  [...styles.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/g)].map(([, name, value]) => [name, value]),
);
const { awning, sun, ink, shelf, leaf } = colours;
const wall = colours['wall-deep'];

/** One label: a band of pierced blocks, then what is in the bottle in one big word. */
const label = (word, paper, print, band, kind, wide = 900, high = 860) => ({
  wide,
  high,
  html: `<div style="width:100%;height:100%;display:grid;grid-template-rows:34% 1fr;background:${paper};color:${print}">
    <div style="background-color:${band};${blocks(kind, paper, wide / 6)}"></div>
    <div style="display:grid;place-content:center;justify-items:center;gap:${high * 0.02}px">
      ${tick(print, wide * 0.17)}
      <div style="font-size:${Math.min(wide * 0.3, (wide * 1.55) / word.length)}px">${word}</div>
      <div style="font-size:${wide * 0.072}px">Joyce's Choice, Kumasi</div>
    </div></div>`,
});

const ART = {
  wine: label('Red wine', shelf, awning, awning, 'petal'),
  'wine-blue': label('Sweet red', sun, ink, ink, 'arch'),
  fizz: label('Bubbly', shelf, wall, wall, 'sun', 900, 700),
  whisky: label('Whisky', ink, sun, sun, 'diamond', 760, 1170),
  'whisky-red': label('Blended', awning, shelf, shelf, 'arch', 760, 1170),
  gin: label('Dry gin', sun, awning, awning, 'sun', 900, 840),
  vodka: label('Vodka', shelf, wall, awning, 'diamond', 900, 840),
  bitters: label('Bitters', leaf, sun, sun, 'petal', 900, 780),
  stout: label('Stout', ink, shelf, sun, 'arch', 900, 700),
  cider: label('Cider', shelf, leaf, leaf, 'sun', 900, 700),
  // Only the letters: crates.py chooses their colour, because the crates have five.
  crate: {
    wide: 960,
    high: 280,
    html: `<div style="display:grid;grid-auto-flow:column;place-content:center;align-items:center;gap:30px;color:${ink};font-size:150px">${tick(ink, 150)}Joyce's</div>`,
  },
  // The name across the shutter, with the drop shade that sign painters use. One pixel is a millimetre.
  shutter: {
    wide: 2660,
    high: 2400,
    html: `<div style="width:100%;height:100%;display:grid;place-content:center;justify-items:center;padding-top:150px">
      <div style="font-size:640px;line-height:0.86;color:${awning};text-shadow:${Array.from({ length: 26 }, (_, i) => `${i}px ${i}px 0 ${ink}`).join(',')}">Joyce's<br>Choice</div>
      <div style="margin-top:90px;padding:26px 90px 34px;background:${ink};color:${sun};font-size:190px">Wine & Spirits</div>
    </div>`,
  },
};

mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome' });
const page = await browser.newPage();
for (const [name, { wide, high, html }] of Object.entries(ART)) {
  await page.setViewportSize({ width: wide, height: high });
  await page.setContent(
    `<style>${styles}</style><div class="art" style="width:${wide}px;height:${high}px">${html}</div>`,
  );
  await page.evaluate(() => document.fonts.load('100px Sign'));
  await page.screenshot({ path: `${out}/${name}.png`, omitBackground: true });
}
await browser.close();
console.log(`${Object.keys(ART).length} pieces of artwork written to ${out}`);
