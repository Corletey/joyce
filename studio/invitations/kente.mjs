/**
 * Weaves the cloth of the engagement invitation: kente, thread by thread. Two strips lie side by side.
 * On each of them a patterned block and a plain part with long stripes take turns, and where one strip has
 * a block its neighbour is plain. The picture repeats in both directions.
 *
 *   node studio/invitations/kente.mjs
 */
import { dice, picture, save } from './tools.mjs';

/** In dots: the width of a strip, the height of a block, and one thread. */
const STRIP = 198;
const BLOCK = 312;
const THREAD = 4;
/** A strip is this many stitches wide. */
const STITCHES = 22;

const YARN = {
  k: [22, 17, 15],
  g: [238, 168, 28],
  r: [178, 30, 26],
  e: [16, 112, 62],
  b: [28, 62, 148],
  w: [244, 232, 205],
};

// Every line is one thread, and every letter the colour of a stitch. A drawing holds only the left half,
// and the right half mirrors it.
const diamond = [
  'kkkkkkkkkkg',
  'kkkkkkkkkgg',
  'kkkkkkkkggr',
  'kkkkkkkggrr',
  'kkkkkkggrrk',
  'kkkkkggrrkk',
  'kkkkggrrkkg',
  'kkkggrrkkgg',
  'kkggrrkkggw',
  'kggrrkkggww',
];
const points = [5, 4, 3, 2, 1, 0].map((reach) =>
  Array.from({ length: 11 }, (_, stitch) => (Math.abs(stitch - 5) <= reach ? 'g' : 'e')).join(''),
);
const drums = ['rrrrrrrrrrr', 'rrkrrrrrkrr', 'rkgkrrrkgkr', 'kgwgkrkgwgk'];

const line = (yarn, threads = 1) => Array(threads).fill(yarn.repeat(STITCHES));
/** Both halves of a drawing, with two threads for every line. */
const drawing = (rows) => rows.flatMap((row) => Array(2).fill(row + [...row].reverse().join('')));
/** A block from its edge to its middle and back again, with plain threads above and below. */
function block(half, yarn) {
  const rows = [...half, ...[...half].reverse()];
  const spare = BLOCK / THREAD - rows.length;
  return [...line(yarn, Math.floor(spare / 2)), ...rows, ...line(yarn, Math.ceil(spare / 2))];
}

const BLOCKS = [
  block(
    [
      ...line('k', 2),
      ...line('g'),
      ...line('r', 2),
      ...line('g'),
      ...line('k', 2),
      ...line('e', 2),
      ...line('g'),
      ...line('k', 2),
      ...drawing(diamond),
    ],
    'k',
  ),
  block(
    [
      ...line('r', 2),
      ...line('g'),
      ...line('k'),
      ...line('g'),
      ...line('r', 2),
      ...line('b', 2),
      ...line('g'),
      ...line('k'),
      ...drawing(points),
      ...line('k'),
      ...line('g'),
      ...line('k'),
      ...drawing(drums),
    ],
    'r',
  ),
];

/** The long stripes of the plain parts, from the edge of a strip to its middle: up to where, and what. */
const STRIPES = [
  [8, 'k'],
  [20, 'g'],
  [26, 'r'],
  [44, 'e'],
  [50, 'g'],
  [56, 'k'],
  [62, 'g'],
  [84, 'r'],
  [90, 'k'],
  [STRIP, 'g'],
];

const width = STRIP * 2;
const height = BLOCK * 2;
const roll = dice(7);
// No two threads are quite the same.
const across = Array.from({ length: (height / THREAD) * 2 }, () => 0.93 + roll() * 0.12);
const along = Array.from({ length: width }, () => 0.9 + roll() * 0.16);

/** A thread is round: bright in its middle and dark at its sides. */
const round = (place) => Math.sin(Math.PI * place);

/** Threads from side to side that cover the long ones, which only pull them in a little. */
function patterned(strip, x, y) {
  const thread = Math.floor(y / THREAD);
  const bend = Math.sin(thread * 1.7 + strip) * 0.6;
  const stitch = Math.min(STITCHES - 1, Math.max(0, Math.floor((x + bend) / 9)));
  const row = Math.floor((y % BLOCK) / THREAD);
  const pull = (x + (thread % 2) * 3) % 6;
  return {
    yarn: YARN[BLOCKS[strip][row][stitch]],
    light:
      (0.66 + 0.42 * round(((y % THREAD) + 0.5) / THREAD)) *
      across[thread * 2 + strip] *
      (pull < 1 ? 0.86 : pull < 2 ? 0.95 : 1.02) *
      (1 + 0.035 * Math.sin(x * 0.09 + thread * 2.1)),
  };
}

/** Long threads, with a few thin lines across, as weavers put them between two blocks. */
function plain(strip, x, y) {
  const fromSide = Math.min(x, STRIP - 1 - x);
  const fromEnd = Math.min(y % BLOCK, BLOCK - 1 - (y % BLOCK));
  const dent = (y + (Math.floor(x / 3) % 2) * 3) % 6;
  let yarn = STRIPES.find(([until]) => fromSide < until)[1];
  if (fromEnd > 118 && fromEnd < 126) yarn = 'k';
  if (fromEnd > 138 && fromEnd < 142) yarn = 'w';
  return {
    yarn: YARN[yarn],
    light:
      (0.7 + 0.36 * round(((x % 3) + 0.5) / 3)) *
      along[Math.floor((strip * STRIP + x) / 3)] *
      (dent < 1 ? 0.8 : dent < 2 ? 0.93 : 1.03),
  };
}

const dots = Buffer.alloc(width * height * 3);
for (let y = 0; y < height; y++) {
  for (let left = 0; left < width; left++) {
    const strip = Math.floor(left / STRIP);
    const x = left % STRIP;
    const isPatterned = (strip + Math.floor(y / BLOCK)) % 2 === 0;
    const stitch = isPatterned ? patterned(strip, x, y) : plain(strip, x, y);
    let { light } = stitch;
    // The seam between two strips, and the shadow of a block on the plain part below it.
    const fromSeam = Math.min(x, STRIP - 1 - x);
    light *= fromSeam < 1 ? 0.35 : fromSeam < 2 ? 0.55 : fromSeam < 4 ? 0.82 : 1;
    light *= 0.95 + 0.09 * round(x / STRIP);
    const fromTop = y % BLOCK;
    if (isPatterned && (fromTop < 2 || fromTop > BLOCK - 3)) light *= 0.8;
    if (!isPatterned && fromTop < 5) light *= 0.62 + fromTop * 0.07;
    for (const [part, colour] of stitch.yarn.entries()) {
      const shine = light > 1 ? (light - 1) * 60 : 0;
      dots[(y * width + left) * 3 + part] = Math.max(0, Math.min(255, colour * light + shine));
    }
  }
}

await save(picture(dots, width, height, 3), 'kente', { quality: 62, smartSubsample: true });
