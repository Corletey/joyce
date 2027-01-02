/**
 * Stamps the cloth of the funeral invitation: adinkra, the cloth of mourning. Printers draw lines with a
 * comb dipped in ink, and fill the squares between them with stamps cut out of calabash. The strips are
 * sewn together with bright thread. The picture repeats in both directions.
 *
 *   node studio/invitations/adinkra.mjs
 */
import sharp from 'sharp';
import { clouds, dice, picture, save } from './tools.mjs';

/** In dots: a square of stamps, the room for the combed lines, and the whole cloth. */
const SQUARE = 300;
const LINES = 42;
const SIZE = 2 * (SQUARE + LINES);

const roll = dice(11);
/** A hand is never quite exact. */
const about = (most) => (roll() - 0.5) * 2 * most;

/** A horn that curls up. Corners are in degrees of a stamp of 100 by 100. */
function horn(x, y, start, direction) {
  const points = Array.from({ length: 27 }, (_, step) => {
    const turn = start + direction * (step / 20) * 2 * Math.PI;
    const reach = 20 * (1 - step / 32);
    return `${(x + reach * Math.cos(turn)).toFixed(1)} ${(y + reach * Math.sin(turn)).toFixed(1)}`;
  });
  return `<path d="M${points.join('L')}"/>`;
}

// Four symbols that belong to a farewell. README.md in this folder says what they mean.
const STAMPS = {
  adinkrahene:
    '<circle cx="50" cy="50" r="40"/><circle cx="50" cy="50" r="25"/><circle class="full" cx="50" cy="50" r="6"/>',
  owuoAtwedee: '<path d="M32 8V92M68 8V92M32 22H68M32 41H68M32 60H68M32 79H68"/>',
  dwennimmen: `${horn(30, 30, 0.6, 1)}${horn(70, 30, Math.PI - 0.6, -1)}${horn(30, 70, -0.6, -1)}${horn(70, 70, Math.PI + 0.6, 1)}<path d="M47 41V59M53 41V59"/>`,
  nyameDua:
    '<path d="M50 50V14M50 50V86M50 50H14M50 50H86M39 10H61M39 90H61M10 39V61M90 39V61"/><circle class="full" cx="50" cy="50" r="13"/>',
};

const stamp = (drawing, x, y) => {
  const place = `translate(${(x + about(3)).toFixed(1)} ${(y + about(3)).toFixed(1)})`;
  const turn = `rotate(${about(3).toFixed(1)}) scale(0.84) translate(-50 -50)`;
  const ink = (0.82 + roll() * 0.18).toFixed(2);
  return `<g transform="${place} ${turn}" opacity="${ink}">${drawing}</g>`;
};

/** Five lines that the comb draws in one go, a little bent. */
const combed = (isUpright, at) =>
  [-14, -7, 0, 7, 14]
    .map((tooth) => {
      const line = at + tooth;
      const bent = line + about(2.2);
      return isUpright
        ? `M${line} 0Q${bent} ${SIZE / 2} ${line} ${SIZE}`
        : `M0 ${line}Q${SIZE / 2} ${bent} ${SIZE} ${line}`;
    })
    .map((d) => `<path class="comb" d="${d}"/>`)
    .join('');

const printed = Object.values(STAMPS).flatMap((drawing, square) =>
  Array.from({ length: 9 }, (_, index) =>
    stamp(
      drawing,
      LINES / 2 + (square % 2) * (SQUARE + LINES) + 50 + (index % 3) * 100,
      LINES / 2 + Math.floor(square / 2) * (SQUARE + LINES) + 50 + Math.floor(index / 3) * 100,
    ),
  ),
);
const between = [0, SIZE / 2, SIZE];
printed.push(...between.map((at) => combed(false, at)), ...between.map((at) => combed(true, at)));

const print = `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}"><style>
  * { fill: none; stroke: #fff; stroke-width: 11; stroke-linecap: round; stroke-linejoin: round }
  .full { fill: #fff }
  .comb { stroke-width: 2.8 }
</style>${printed.join('')}</svg>`;
const mask = await sharp(Buffer.from(print))
  .ensureAlpha()
  .extractChannel(3)
  .blur(0.6)
  .raw()
  .toBuffer();

const CLOTH = [112, 22, 20];
const INK = [17, 11, 12];
const THREADS = [
  [226, 160, 32],
  [34, 106, 62],
  [206, 196, 176],
  [30, 62, 128],
];

// The dye is uneven, the ink is thin in places, and no two threads are the same.
const [dye, wet, fibre] = await Promise.all(
  [9, 60, 240].map((cells) => clouds(roll, SIZE, SIZE, cells)),
);
const along = Array.from({ length: SIZE }, () => 0.9 + roll() * 0.2);
const across = Array.from({ length: SIZE }, () => 0.9 + roll() * 0.2);

const dots = Buffer.alloc(SIZE * SIZE * 3);
for (let y = 0; y < SIZE; y++) {
  for (let x = 0; x < SIZE; x++) {
    const dot = y * SIZE + x;
    const thread = (x + y) % 2 ? along[x] : across[y];
    const weave = ((x >> 1) + (y >> 1)) % 2 ? 1.07 : 0.93;
    const light = (0.9 + 0.2 * dye(dot)) * thread * (0.94 + 0.1 * fibre(dot)) * weave;
    const ink = Math.min(
      0.97,
      (mask[dot] / 255) * Math.min(1, 0.62 + 0.75 * wet(dot)) * (0.9 + 0.1 * fibre(dot)),
    );
    // Slanting stitches over the seam, which runs down the side of the picture.
    const fromSeam = Math.min(x + 0.5, SIZE - x - 0.5);
    const stitch = Math.abs(((y + fromSeam * 0.35) % 6) - 3) / 3;
    const yarn = THREADS[Math.floor((y / SIZE) * 12) % 4];
    for (let part = 0; part < 3; part++) {
      let colour = CLOTH[part] * light * (1 - ink) + INK[part] * (0.9 + 0.35 * fibre(dot)) * ink;
      if (fromSeam < 11) colour *= 0.55;
      if (fromSeam < 9 && stitch > 0.2)
        colour = yarn[part] * (0.55 + 0.5 * Math.sin(Math.PI * stitch)) * (1 - fromSeam / 30);
      dots[dot * 3 + part] = Math.max(0, Math.min(255, colour));
    }
  }
}

await save(picture(dots, SIZE, SIZE, 3), 'adinkra', { quality: 55 });
