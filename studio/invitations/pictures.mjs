/**
 * Takes pictures of the finished invitations:
 *   public/invited/<kind>.jpg              the closed envelope, which WhatsApp shows beside a link
 *   public/invited/cards-<language>.jpg    all six cards, for links to the page of the hosts
 *   src/assets/invitations/card-<kind>-<language>.webp    a small card, to choose from
 *   src/assets/invitations/cards-<language>.webp          all six, for the top of that page
 * Run it again when a look or its words have changed.
 *
 *   npm run build && npm run preview, and in a second window:
 *   node studio/invitations/pictures.mjs <address of the site>
 */
import { mkdirSync, readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { en } from '../../src/i18n/en.ts';
import { fr } from '../../src/i18n/fr.ts';
import { localPath } from '../../src/i18n/languages.ts';
import { guestPath, writeInvitation } from '../../src/lib/invitation.ts';
import { save } from './tools.mjs';

const [address = 'http://localhost:4321'] = process.argv.slice(2);
/** The shape that WhatsApp, Facebook and the others ask for. */
const LINK = { width: 1200, height: 630 };
const PHONE = { width: 390, height: 760 };
const LINKS = 'public/invited';

/** An example of every kind. The days are Saturdays. In this order they stand side by side. */
const EXAMPLES = {
  outdooring: { date: '2027-09-04', place: 'Ayeduase, Kumasi' },
  engagement: { date: '2027-10-09', place: 'Bantama, Kumasi' },
  wedding: { date: '2027-11-13', place: 'KNUST Great Hall, Kumasi' },
  birthday: { date: '2027-08-07', place: 'Bomso, Kumasi' },
  party: { date: '2027-12-18', place: 'Adum, Kumasi' },
  funeral: { date: '2027-10-30', place: 'Asokwa, Kumasi' },
};
/** How each of them hangs: how far it is turned, in degrees, and how far down. */
const HANGING = [
  [-5, 54],
  [3, 20],
  [-2, 44],
  [4, 24],
  [-3, 58],
  [5, 30],
];

mkdirSync(LINKS, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });

async function open(path, options) {
  const page = await browser.newPage({ serviceWorkers: 'block', ...options });
  await page.goto(address + path, { waitUntil: 'networkidle' });
  // The development server adds a bar of its own.
  await page.addStyleTag({ content: 'astro-dev-toolbar { display: none }' });
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function envelope(kind) {
  const page = await open(guestPath(kind), { viewport: LINK });
  await page.evaluate(() => {
    for (const movement of document
      .querySelector('[data-envelope]')
      .getAnimations({ subtree: true })) {
      movement.pause();
      movement.currentTime = 0;
    }
  });
  const path = `${LINKS}/${kind}.jpg`;
  const { size } = await sharp(await page.screenshot())
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path);
  console.log(`${path}, ${Math.round(size / 1000)} kB`);
  await page.close();
}

async function card(kind, language, text) {
  const { example, programme } = text.invitation.kinds[kind];
  const code = writeInvitation({
    kind,
    names: example,
    ...EXAMPLES[kind],
    programme: Object.entries(programme).map(([time, what]) => ({ time, what })),
    phone: '',
  });
  // Without movement there is no envelope in front of the card.
  const page = await open(`${localPath(language, guestPath(kind))}#${code}`, {
    viewport: PHONE,
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
  });
  const picture = await page.screenshot();
  await page.close();
  await save(sharp(picture).resize({ width: 320 }), `card-${kind}-${language}`, { quality: 78 });
  return picture;
}

/** All cards in front of the wall of the shop. The sun is low and comes from the left. */
async function all(cards, language) {
  const wall = readFileSync('src/assets/scenes/wall-wide.webp').toString('base64');
  const hung = cards.map((picture, index) => {
    const [turn, down] = HANGING[index];
    const style = `left: ${index * 193 - 17}px; top: ${down}px; rotate: ${turn}deg`;
    return `<img style="${style}" src="data:image/png;base64,${picture.toString('base64')}">`;
  });
  const page = await browser.newPage({ viewport: LINK, deviceScaleFactor: 1.5 });
  await page.setContent(`<style>
    body { margin: 0; height: 100vh; overflow: hidden; background: url(data:image/webp;base64,${wall}) 50% 0 / cover }
    img { position: absolute; width: 268px; border-radius: 3px; box-shadow: 14px 16px 26px rgb(10 31 43 / 0.5), 0 0 2px rgb(10 31 43 / 0.5) }
  </style>${hung.join('')}`);
  await page.waitForTimeout(300);
  const picture = await page.screenshot();
  await page.close();
  await save(sharp(picture), `cards-${language}`, { quality: 82 });
  const path = `${LINKS}/cards-${language}.jpg`;
  const { size } = await sharp(picture)
    .resize(LINK)
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path);
  console.log(`${path}, ${Math.round(size / 1000)} kB`);
}

const kinds = Object.keys(EXAMPLES);
await Promise.all([
  ...kinds.map(envelope),
  ...Object.entries({ en, fr }).map(async ([language, text]) =>
    all(await Promise.all(kinds.map((kind) => card(kind, language, text))), language),
  ),
]);
await browser.close();
