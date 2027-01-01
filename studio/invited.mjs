/**
 * Makes public/invited.jpg, the picture that WhatsApp shows beside an invitation: the canopy and the
 * chairs of the page for guests. One picture has to serve every language and every kind of event, so it has
 * no words, and no lamps, which would be wrong for a funeral.
 *
 *   npm run build && npm run preview, and in a second window:
 *   node studio/invited.mjs <address of the site>
 */
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const [address = 'http://localhost:4321'] = process.argv.slice(2);
/** The shape that WhatsApp, Facebook and the others ask for. */
const SIZE = { width: 1200, height: 630 };

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: SIZE, serviceWorkers: 'block', bypassCSP: true });
await page.goto(`${address}/invited/`, { waitUntil: 'networkidle' });
await page.evaluate(() => {
  const event = document.querySelector('[data-invitation]');
  const chairs = document.querySelector('[data-chair]').parentElement;
  for (const chair of chairs.children) chair.hidden = false;
  document.querySelector('.under').replaceChildren(chairs);
  document.body.replaceChildren(event);
});
await page.addStyleTag({
  content: `
    :root { --roof: 330px; --chair: 106px; --band: 46px; --foot: 120px; --pole: 16px }
    .event { height: 100vh }
    .venue.venue { width: 1130px; padding-top: 22px }
    .under.under { grid-template-columns: 1fr; align-content: end; padding: 0 0 14px }
    .under ul { padding: 0; background: none }
    .lamps { display: none }
    li { transition: none !important }
  `,
});
// The chairs fall into their places when they appear.
await page.waitForTimeout(1000);
const picture = await page.screenshot();
await browser.close();

const { size } = await sharp(picture)
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/invited.jpg');
console.log(`public/invited.jpg, ${Math.round(size / 1000)} kB`);
