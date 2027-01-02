/**
 * Draws the flat artwork that the 3D scenes wear: the bottle labels and the name painted on the
 * shutter. It uses the website's own colours and lettering, so the two always match.
 *
 *   node studio/art.mjs <folder to write to>
 */
import { mkdirSync, readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { BLOCKS } from '../src/constants/index.ts';
import { logo } from './logo.mjs';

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

const blocks = (kind, colour, size) =>
  `background-image:url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="${colour}"><path d="${BLOCKS[kind]}" fill-rule="evenodd"/></svg>`)}');background-size:${size}px`;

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
  // The logo across the shutter, with the drop shade that sign painters use. One pixel is a millimetre.
  shutter: {
    wide: 2660,
    high: 2400,
    html: `<style>.logo { position: relative; width: 2250px } .logo svg { display: block; width: 100% } .logo svg + svg { position: absolute; top: 0; left: 0 }</style>
    <div style="width:100%;height:100%;display:grid;place-content:center;justify-items:center;padding-top:260px">
      <div class="logo">${[
        ...Array.from({ length: 24 }, (_, i) =>
          logo('stack', { shelf: ink, sun: ink, awning: ink }).replace(
            '<svg',
            `<svg style="translate: ${24 - i}px ${24 - i}px"`,
          ),
        ),
        logo('stack', { shelf: awning, sun, awning }),
      ].join('')}</div>
      <div style="margin-top:110px;padding:26px 90px 34px;background:${ink};color:${sun};font-size:190px">Wine & Spirits</div>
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
