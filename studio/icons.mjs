/**
 * Draws the small square pictures of the shop from the J of the logo: for the tab of a browser, for the
 * home screen of a phone and for search engines. Colours come from the drawing itself.
 *
 *   node studio/icons.mjs
 */
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { logo } from './logo.mjs';

const AWNING = '#cc3316';
const J = logo('mark').match(/<path.*(?=<\/svg>)/s)[0];

/** The J on a red square. Phones cut their own shape out of it, so only the tab gets round corners. */
const square = (corner = 0) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" rx="${corner}" fill="${AWNING}"/><g transform="translate(108 52) scale(.97)">${J}</g></svg>\n`;

const png = (size, corner) =>
  sharp(Buffer.from(square(corner)), { density: 300 })
    .resize(size, size)
    .png({ palette: true });

/** The old kind of icon file, which some search engines and readers still ask for. It holds one PNG. */
const ico = (picture, size) => {
  const head = Buffer.alloc(22);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(1, 4);
  head.writeUInt8(size, 6);
  head.writeUInt8(size, 7);
  head.writeUInt16LE(1, 10);
  head.writeUInt16LE(32, 12);
  head.writeUInt32LE(picture.length, 14);
  head.writeUInt32LE(head.length, 18);
  return Buffer.concat([head, picture]);
};

writeFileSync('public/favicon.svg', square(72));
writeFileSync('public/favicon.ico', ico(await png(48, 72).toBuffer(), 48));
for (const size of [192, 512]) await png(size).toFile(`public/icon-${size}.png`);
console.log('public/favicon.svg, favicon.ico, icon-192.png and icon-512.png');
