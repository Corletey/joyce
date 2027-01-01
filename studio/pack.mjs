/**
 * Turns the rendered frames into the files the website uses:
 *   src/assets/films/*.mp4     the films, forwards and backwards
 *   src/assets/films/stops.json   the second at which each film reaches each of its stops
 *   src/assets/scenes/*.webp   still pictures
 *   public/og.jpg              the picture that WhatsApp and other apps show beside a link
 *
 *   node studio/pack.mjs <folder with the frames> <path to blender> [name...]
 *
 * Without names it makes everything. "counter" makes one film, and "counter-tall" only its shape for
 * phones. studio/make.mjs lists the folders it expects.
 */
import { spawnSync } from 'node:child_process';
import { mkdir, stat, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import sharp from 'sharp';

const [source, blender, ...names] = process.argv.slice(2);
if (!source || !blender)
  throw new Error(
    'Usage: node studio/pack.mjs <folder with the frames> <path to blender> [name...]',
  );

/**
 * How much of each frame a film keeps. A lower number is a better picture and a larger file. With these
 * nobody sees a difference from a film of twice the size, because every picture is gone in a moment.
 * Phones get smaller files, because data costs money. A film is as large as the frames that make.mjs
 * rendered.
 */
const SHAPES = { wide: { quality: 26 }, tall: { quality: 28 } };
/** Frames a second, as in the cinema. */
const SPEED = 24;
/** At each stop the film stands still for this many frames, so that a browser can pause in time. */
const HOLD = 4;
/** The shot of each film and the frames on which its camera stops. "back" films also run backwards. */
const FILMS = {
  shutter: { shot: 'opening', stops: [1, 33] },
  'walk-in': { shot: 'opening', stops: [33, 93], back: true },
  counter: { shot: 'counter', stops: [1, 31, 61, 91, 121], back: true },
};
/** Which frame is each still picture. The browser shows them while the camera stands still. */
const SCENES = {
  closed: ['still-opening', 1],
  open: ['still-opening', 33],
  inside: ['still-opening', 93],
  dusk: ['still-dusk', 33],
  wall: ['still-wall', 1],
  home: ['still-counter', 1],
  party: ['still-counter', 31],
  dinner: ['still-counter', 61],
  wedding: ['still-counter', 91],
  gift: ['still-counter', 121],
};
/** One crate in five colours, put side by side in one picture. Frames of the shot "crate". */
const CRATES = { count: 5, width: 240, height: 182 };
const LINK_PREVIEW = { width: 1200, height: 630 };

const fileOf = (number) => `${String(number).padStart(3, '0')}.png`;
const frame = (shot, shape, number) => sharp(join(source, `${shot}-${shape}`, fileOf(number)));
const wanted = (name, shape) =>
  names.length === 0 || names.includes(name) || names.includes(`${name}-${shape}`);
const report = async (file) => {
  console.log(`${file}: ${Math.round((await stat(file)).size / 1000)} kB`);
};

/** Every frame from the first stop to the last. A stop is repeated, which makes the film stand still. */
const order = (stops) =>
  Array.from({ length: stops.at(-1) - stops[0] + 1 }, (_, index) => stops[0] + index).flatMap(
    (number) => Array(stops.includes(number) ? HOLD : 1).fill(number),
  );
/** The middle of each of those moments, in seconds from the start of the film. */
const times = (stops) =>
  stops.map((stop, index) => (stop - stops[0] + index * (HOLD - 1) + HOLD / 2) / SPEED);

async function makeFilms() {
  const plan = [];
  for (const [shape, { quality }] of Object.entries(SHAPES)) {
    for (const [name, { shot, stops, back }] of Object.entries(FILMS)) {
      if (!wanted(name, shape)) continue;
      const files = order(stops).map(fileOf);
      const { width, height } = await frame(shot, shape, stops[0]).metadata();
      const film = { folder: resolve(source, `${shot}-${shape}`), width, height, quality };
      const out = (ending) => resolve(`src/assets/films/${name}${ending}-${shape}.mp4`);
      plan.push({ ...film, speed: SPEED, files, out: out('') });
      if (back) plan.push({ ...film, speed: SPEED, files: files.toReversed(), out: out('-back') });
    }
  }
  if (!plan.length) return;
  const file = join(source, 'plan.json');
  await writeFile(file, JSON.stringify(plan));
  const { status } = spawnSync(
    blender,
    [
      '--background',
      '--factory-startup',
      '--python-exit-code',
      '1',
      '--python',
      'studio/film.py',
      '--',
      file,
    ],
    { stdio: ['ignore', 'ignore', 'inherit'] },
  );
  if (status !== 0) throw new Error(`Blender stopped with code ${status}.`);
  for (const { out } of plan) await report(out);
  const stops = Object.fromEntries(
    Object.entries(FILMS).map(([name, film]) => [name, times(film.stops)]),
  );
  await writeFile('src/assets/films/stops.json', `${JSON.stringify(stops, null, 2)}\n`);
}

async function makeScene(name, [shot, number], shape) {
  const file = `src/assets/scenes/${name}-${shape}.webp`;
  await frame(shot, shape, number).webp({ quality: 88 }).toFile(file);
  await report(file);
}

await mkdir('src/assets/films', { recursive: true });
await mkdir('src/assets/scenes', { recursive: true });
for (const shape of Object.keys(SHAPES)) {
  for (const [name, still] of Object.entries(SCENES)) {
    if (wanted(name, shape)) await makeScene(name, still, shape);
  }
}
await makeFilms();
if (wanted('crates')) {
  const { count, width, height } = CRATES;
  const crates = await Promise.all(
    Array.from({ length: count }, async (_, index) => ({
      input: await frame('crate', 'wide', index + 1)
        .resize({ width, height })
        .png()
        .toBuffer(),
      left: index * width,
      top: 0,
    })),
  );
  const empty = {
    width: count * width,
    height,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  };
  const file = 'src/assets/scenes/crates.webp';
  await sharp({ create: empty }).composite(crates).webp({ quality: 82 }).toFile(file);
  await report(file);
}
if (wanted('og')) {
  await frame('still-opening', 'wide', 1)
    .resize(LINK_PREVIEW)
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile('public/og.jpg');
  await report('public/og.jpg');
}
