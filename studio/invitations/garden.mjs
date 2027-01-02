/**
 * Picks the flowers of the wedding invitation: flamboyant and cocoa, which grow in Ghana too, torch ginger
 * and crape myrtle. They come from a book first printed in 1863, "Fleurs, fruits et feuillages choisis de
 * l'île de Java" by Berthe Hoola van Nooten. She died in 1892, so the plates belong to everybody. The
 * Internet Archive has scans of the copy in the library of the Missouri Botanical Garden:
 * https://archive.org/details/mobot31753000666211
 *
 *   node studio/invitations/garden.mjs
 *
 * The scans are kept in studio/out/plates, so they are fetched only once.
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { picture, save } from './tools.mjs';

const BOOK = 'https://archive.org/download/mobot31753000666211/page';
const PLATES = 'studio/out/plates';

/**
 * The page of every plant, the part of it that holds the plant, and the pencil sketches beside it that we
 * leave out. Each part is: from the left, from the top, width, height, all as parts of the whole page.
 */
const PLANTS = {
  flamboyant: {
    page: 157,
    part: [0.1, 0.085, 0.76, 0.735],
    sketches: [
      [0.1, 0.085, 0.15, 0.24],
      [0.1, 0.3, 0.115, 0.085],
      [0.205, 0.318, 0.035, 0.035],
      [0.13, 0.68, 0.05, 0.15],
      [0.36, 0.67, 0.045, 0.16],
      [0.455, 0.775, 0.05, 0.05],
      [0.752, 0.668, 0.1, 0.05],
      [0.778, 0.7, 0.08, 0.13],
      [0.842, 0.24, 0.03, 0.08],
    ],
  },
  ginger: {
    page: 35,
    part: [0.11, 0.1, 0.76, 0.73],
    sketches: [
      [0.39, 0.1, 0.16, 0.12],
      [0.6, 0.1, 0.27, 0.13],
      [0.11, 0.66, 0.145, 0.17],
      [0.69, 0.53, 0.2, 0.31],
    ],
  },
  cocoa: {
    page: 27,
    part: [0.08, 0.1, 0.8, 0.69],
    sketches: [
      [0.64, 0.56, 0.24, 0.24],
      [0.08, 0.63, 0.145, 0.2],
      [0.46, 0.635, 0.2, 0.2],
      [0.29, 0.785, 0.1, 0.05],
      [0.89, 0.6, 0.05, 0.1],
    ],
  },
  myrtle: {
    page: 99,
    part: [0.1, 0.085, 0.78, 0.745],
    sketches: [
      [0.1, 0.535, 0.235, 0.16],
      [0.1, 0.69, 0.23, 0.15],
    ],
  },
};

/** Where the plants lie: their size, how far they are turned, and where their middle is, in dots. */
const WIDTH = 936;
const BEDS = {
  'garden-top': {
    height: 470,
    plants: [
      { name: 'flamboyant', size: 0.48, turn: 196, x: 756, y: -86 },
      { name: 'flamboyant', size: 0.4, turn: 150, x: 50, y: -150, isMirrored: true },
    ],
  },
  'garden-bottom': {
    height: 560,
    plants: [
      { name: 'myrtle', size: 0.38, turn: 30, x: 850, y: 440 },
      { name: 'ginger', size: 0.5, turn: -16, x: 215, y: 420 },
      { name: 'cocoa', size: 0.33, turn: -6, x: 690, y: 520 },
    ],
  },
};

async function plate(page) {
  const path = `${PLATES}/${page}.jpg`;
  if (!existsSync(path)) {
    const answer = await fetch(`${BOOK}/n${page}_w2200.jpg`);
    if (!answer.ok) throw new Error(`Page ${page}: the Internet Archive answers ${answer.status}`);
    mkdirSync(PLATES, { recursive: true });
    writeFileSync(path, Buffer.from(await answer.arrayBuffer()));
  }
  return sharp(path);
}

/**
 * The colour of the empty paper at every dot. It is darker near the edges of a page. We take a light spot
 * out of every square of a coarse net, fill squares without any from their neighbours, and smooth it.
 */
async function emptyPaper(data, width, height) {
  const square = 50;
  const across = Math.ceil(width / square);
  const down = Math.ceil(height / square);
  const net = Buffer.alloc(across * down * 3);
  for (let row = 0; row < down; row++) {
    for (let column = 0; column < across; column++) {
      const light = [];
      for (let y = row * square; y < Math.min(height, (row + 1) * square); y += 3) {
        for (let x = column * square; x < Math.min(width, (column + 1) * square); x += 3) {
          const [r, g, b] = data.subarray((y * width + x) * 3);
          if (r > 190 && r - b < 48 && Math.abs(r - g) < 20) light.push([r, g, b]);
        }
      }
      light.sort((one, other) => other[0] + other[1] + other[2] - (one[0] + one[1] + one[2]));
      if (light.length > 12)
        net.set(light[Math.floor(light.length * 0.3)], (row * across + column) * 3);
    }
  }
  for (let pass = 0; pass < 40; pass++) {
    for (let cell = 0; cell < across * down; cell++) {
      if (net[cell * 3]) continue;
      const near = neighbours(cell, across, down).filter((other) => net[other * 3]);
      if (!near.length) continue;
      for (let part = 0; part < 3; part++)
        net[cell * 3 + part] =
          near.reduce((sum, other) => sum + net[other * 3 + part], 0) / near.length;
    }
  }
  return picture(net, across, down, 3)
    .blur(1.2)
    .resize(width, height, { fit: 'fill', kernel: 'cubic' })
    .raw()
    .toBuffer();
}

const neighbours = (cell, width, height) => {
  const x = cell % width;
  return [
    ...(x > 0 ? [cell - 1] : []),
    ...(x < width - 1 ? [cell + 1] : []),
    ...(cell >= width ? [cell - width] : []),
    ...(cell < width * (height - 1) ? [cell + width] : []),
  ];
};

/** All patches of dots that touch each other and for which "belongs" is true. */
function patches(width, height, belongs) {
  const seen = new Uint8Array(width * height);
  const found = [];
  for (let start = 0; start < seen.length; start++) {
    if (seen[start] || !belongs(start)) continue;
    seen[start] = 1;
    const patch = [start];
    for (let next = 0; next < patch.length; next++) {
      for (const dot of neighbours(patch[next], width, height)) {
        if (seen[dot] || !belongs(dot)) continue;
        seen[dot] = 1;
        patch.push(dot);
      }
    }
    found.push(patch);
  }
  return found;
}

/** Takes a plant off its paper, and makes its colours as strong as they were. */
async function cutOut({ page, part, sketches }) {
  const source = await plate(page);
  const whole = await source.metadata();
  const [left, top, wide, high] = part;
  const { data, info } = await source
    .extract({
      left: Math.round(left * whole.width),
      top: Math.round(top * whole.height),
      width: Math.round(wide * whole.width),
      height: Math.round(high * whole.height),
    })
    .resize({ width: 1500 })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const paper = await emptyPaper(data, width, height);
  const size = width * height;

  // How different a dot is from the paper under it: by its colour, or because it is darker.
  const paint = new Float32Array(size);
  for (let dot = 0; dot < size; dot++) {
    const light = [0, 1, 2].map((one) => data[dot * 3 + one] / paper[dot * 3 + one]);
    const dark = 1 - (light[0] + light[1] + light[2]) / 3;
    paint[dot] = Math.max((Math.max(...light) - Math.min(...light)) * 1.5, dark * 1.15);
  }
  for (const [x, y, w, h] of sketches) {
    const from = [((x - left) / wide) * width, ((y - top) / high) * height].map(Math.round);
    const to = [((x + w - left) / wide) * width, ((y + h - top) / high) * height].map(Math.round);
    for (let row = Math.max(0, from[1]); row < Math.min(height, to[1]); row++)
      paint.fill(0, row * width + Math.max(0, from[0]), row * width + Math.min(width, to[0]));
  }

  const isPainted = (dot) => paint[dot] >= 0.11;
  const mask = Buffer.from(Uint8Array.from(paint, (_, dot) => (isPainted(dot) ? 255 : 0)));
  const isAtEdge = (dot) =>
    dot < width || dot >= size - width || dot % width === 0 || dot % width === width - 1;
  // Small pale spots inside a plant are light petals, not paper. Small painted ones outside are specks.
  for (const patch of patches(width, height, (dot) => !isPainted(dot)))
    if (patch.length < 420 && !patch.some(isAtEdge)) for (const dot of patch) mask[dot] = 255;
  for (const patch of patches(width, height, (dot) => mask[dot] > 0))
    if (patch.length < 60) for (const dot of patch) mask[dot] = 0;
  const soft = await picture(mask, width, height, 1)
    .blur(0.7)
    .linear(1.5, -60)
    .extractChannel(0)
    .raw()
    .toBuffer();

  const plant = Buffer.alloc(size * 4);
  for (let dot = 0; dot < size; dot++) {
    for (let one = 0; one < 3; one++) {
      const light = Math.min(1, data[dot * 3 + one] / paper[dot * 3 + one]);
      plant[dot * 4 + one] = Math.round(255 * light ** 1.12);
    }
    plant[dot * 4 + 3] = soft[dot];
  }
  return picture(plant, width, height, 4).modulate({ saturation: 1.12 }).png().toBuffer();
}

/** Lays a plant into a bed. What sticks out is cut off. */
async function planted(plant, { size, turn, x, y, isMirrored = false }, height) {
  const small = await sharp(plant)
    .flop(isMirrored)
    .resize({ width: Math.round(1500 * size) })
    .png()
    .toBuffer();
  const { data, info } = await sharp(small)
    .rotate(turn, { background: '#0000' })
    .png()
    .toBuffer({ resolveWithObject: true });
  const left = Math.round(x - info.width / 2);
  const top = Math.round(y - info.height / 2);
  const inside = { left: Math.max(0, -left), top: Math.max(0, -top) };
  const input = await sharp(data)
    .extract({
      ...inside,
      width: Math.min(info.width - inside.left, WIDTH - Math.max(0, left)),
      height: Math.min(info.height - inside.top, height - Math.max(0, top)),
    })
    .png()
    .toBuffer();
  return { input, left: Math.max(0, left), top: Math.max(0, top) };
}

const names = Object.keys(PLANTS);
const cut = await Promise.all(names.map((name) => cutOut(PLANTS[name])));
for (const [bed, { height, plants }] of Object.entries(BEDS)) {
  const layers = await Promise.all(
    plants.map((plant) => planted(cut[names.indexOf(plant.name)], plant, height)),
  );
  // On white, because the page multiplies the picture with its own paper.
  const ground = { width: WIDTH, height, channels: 3, background: '#fff' };
  const garden = await sharp({ create: ground }).composite(layers).png().toBuffer();
  await save(sharp(garden), bed, { quality: 72, smartSubsample: true });
}
