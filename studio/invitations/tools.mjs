/** What the scripts in this folder share. */
import { statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const FOLDER = new URL('../../src/assets/invitations/', import.meta.url);

/** Chance that falls the same way every time, so that a picture can be made again exactly as it was. */
export function dice(seed) {
  let state = seed;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
}

/**
 * Soft clouds of light and dark, from 0 to 1, for threads and ink that are not the same everywhere. The
 * more cells, the finer the clouds. Gives a function that knows the value of every dot.
 */
export async function clouds(roll, width, height, cells, kernel = 'cubic') {
  const rows = Math.max(2, Math.round((cells * height) / width));
  const coarse = Buffer.from(Array.from({ length: cells * rows }, () => Math.floor(roll() * 256)));
  const { data, info } = await sharp(coarse, { raw: { width: cells, height: rows, channels: 1 } })
    .resize(width, height, { fit: 'fill', kernel })
    .raw()
    .toBuffer({ resolveWithObject: true });
  return (dot) => data[dot * info.channels] / 255;
}

/** Turns a list of colours, dot by dot, into a picture. */
export const picture = (dots, width, height, channels) =>
  sharp(dots, { raw: { width, height, channels } });

/** Saves a picture for the site and says how heavy it is. */
export async function save(image, name, options) {
  const path = fileURLToPath(new URL(`${name}.webp`, FOLDER));
  await image.webp({ effort: 6, ...options }).toFile(path);
  console.log(`${name}.webp, ${Math.round(statSync(path).size / 1000)} kB`);
}
