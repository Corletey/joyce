/**
 * Cuts the first morning of a child out of coloured paper, for the invitation to an outdooring. Every
 * sheet lies above the one behind it and throws a shadow on it. The name stands in the sun.
 *
 *   node studio/invitations/sunrise.mjs
 */
import sharp from 'sharp';
import { dice, save } from './tools.mjs';

const [WIDTH, HEIGHT] = [936, 1720];
const SUN = { x: WIDTH / 2, y: 632 };
/** Sheets are larger than the picture, so that their outer edges throw no shadow into it. */
const PAST = 60;
const roll = dice(5);

const SHEET = `M-${PAST} -${PAST}H${WIDTH + PAST}V${HEIGHT + PAST}H-${PAST}Z`;

/** A sheet with a round hole for the sun. Its edge is a little wavy. */
function hole(size) {
  const start = roll() * 6;
  const points = Array.from({ length: 181 }, (_, step) => {
    const turn = (step / 180) * 2 * Math.PI;
    const reach = size + 5 * Math.sin(turn * 26 + start);
    const x = SUN.x + reach * Math.cos(turn);
    return `${x.toFixed(1)} ${(SUN.y + reach * Math.sin(turn)).toFixed(1)}`;
  });
  return `${SHEET} M${points.join('L')}Z`;
}

/** Ground made of soft waves, each with its height, its length and where it starts. */
function hill(top, waves) {
  let path = `M-40 ${HEIGHT + 40}V${top}`;
  for (let x = -40; x <= WIDTH + 40; x += 12) {
    const wave = waves.reduce(
      (sum, [height, length, start]) => sum + height * Math.sin((x / length) * 2 * Math.PI + start),
      0,
    );
    // No hand cuts a perfectly smooth line.
    path += `L${x} ${(top + wave + (roll() - 0.5) * 1.6).toFixed(1)}`;
  }
  return `${path}V${HEIGHT + 40}Z`;
}

/** A palm whose trunk leans to one side, with leaves that hang down and are cut into fringes. */
function palm(x, y, size, lean) {
  const top = { x: x + lean * size, y: y - 300 * size };
  const bend = { x: x + lean * size * 0.3, y: y - 160 * size };
  let path =
    `M${x - 9 * size} ${y}Q${bend.x} ${bend.y} ${top.x - 5 * size} ${top.y}` +
    `H${top.x + 6 * size}Q${bend.x + 14 * size} ${bend.y} ${x + 13 * size} ${y}Z`;
  for (const degrees of [-170, -146, -118, -64, -36, -12, 12, 168]) {
    const turn = (degrees * Math.PI) / 180;
    const length = (128 + 20 * Math.sin(degrees)) * size;
    const tip = {
      x: top.x + length * Math.cos(turn),
      y: top.y + length * Math.sin(turn) + 44 * size,
    };
    const middle = {
      x: top.x + length * 0.55 * Math.cos(turn),
      y: top.y + length * 0.62 * Math.sin(turn) - 16 * size,
    };
    path += `M${top.x} ${top.y}Q${middle.x} ${middle.y} ${tip.x} ${tip.y}`;
    // Back to the trunk along the lower edge, one fringe after the other.
    for (let fringe = 1; fringe <= 9; fringe++) {
      const way = fringe / 9;
      const on = (axis) =>
        (1 - way) ** 2 * tip[axis] + 2 * way * (1 - way) * middle[axis] + way ** 2 * top[axis];
      const hang = 22 * size * Math.sin(Math.PI * Math.min(1, way * 1.1));
      path += `L${(on('x') + 3 * size).toFixed(1)} ${(on('y') + hang).toFixed(1)}`;
      path += `L${on('x').toFixed(1)} ${(on('y') + 5 * size).toFixed(1)}`;
    }
    path += 'Z';
  }
  return path;
}

const bird = (x, y, size) => {
  const s = (...numbers) => numbers.map((number) => number * size).join(' ');
  return (
    `M${x} ${y}q${s(14, -20, 34, -12)}q${s(-14, 2, -22, 16)}q${s(-2, 6, -12, 6)}` +
    `q${s(-10, 0, -12, -6)}q${s(-8, -14, -22, -16)}q${s(20, -8, 34, 12)}Z`
  );
};

/** Three round houses with pointed roofs. */
const houses = (x, y, size) =>
  [
    [0, 1],
    [120, 0.8],
    [-96, 0.72],
  ]
    .map(([beside, scale]) => {
      const middle = x + beside * size;
      const half = 44 * size * scale;
      const eaves = y - 30 * size * scale;
      return (
        `M${middle - half} ${y + 40}V${eaves}H${middle - half * 1.5}` +
        `L${middle} ${y - 96 * size * scale}L${middle + half * 1.5} ${eaves}H${middle + half}V${y + 40}Z`
      );
    })
    .join('');

/** From the back to the front: the shapes, their colour, and how high they lie above the sheet behind. */
const SHEETS = [
  [[SHEET], '#fff3cf', 0],
  [[hole(318)], '#ffe2a0', 9],
  [[hole(405)], '#ffcb78', 10],
  [[hole(500)], '#fdb061', 11],
  [[hole(610)], '#f7925a', 12],
  [[hole(735)], '#ec7458', 13],
  [[hole(875)], '#d95a5c', 14],
  [[bird(150, 250, 1), bird(226, 205, 0.7), bird(770, 300, 0.85)], '#8b2f55', 5],
  [
    [
      hill(1040, [
        [30, 620, 0.4],
        [12, 260, 1],
      ]),
    ],
    '#bf4561',
    14,
  ],
  [
    [
      houses(700, 1118, 0.62),
      hill(1104, [
        [30, 760, 2.4],
        [10, 300, 2],
      ]),
    ],
    '#933460',
    14,
  ],
  [
    [
      palm(92, 1260, 1.02, 30),
      hill(1220, [
        [22, 840, 1],
        [8, 240, 0],
      ]),
    ],
    '#6b2653',
    14,
  ],
  [
    [
      palm(868, 1400, 1.16, -34),
      hill(1372, [
        [26, 700, 3.6],
        [9, 210, 1],
      ]),
    ],
    '#4c1b45',
    15,
  ],
  [
    [
      palm(44, 1560, 0.9, 22),
      hill(1536, [
        [24, 640, 0.9],
        [8, 180, 2],
      ]),
    ],
    '#331233',
    16,
  ],
];

const drawing = (content) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">${content}</svg>`,
  );
const shapes = (paths, look) =>
  paths.map((path) => `<path d="${path}" fill-rule="evenodd" ${look}/>`).join('');
/** The light comes from above and a little from the left. */
const shadow = (paths, drop, blur, strength) => {
  const dark = shapes(paths, 'fill="#4a1030"');
  const place = `translate(${drop * 0.35} ${drop})`;
  return sharp(drawing(`<g opacity="${strength}" transform="${place}">${dark}</g>`))
    .blur(blur)
    .png()
    .toBuffer();
};

const layers = [];
for (const [paths, colour, lift] of SHEETS) {
  if (lift) {
    layers.push({ input: await shadow(paths, lift * 0.9, lift * 1.1, 0.5) });
    layers.push({ input: await shadow(paths, 2.5, 1.6, 0.35) });
  }
  const cut = shapes(paths, 'fill="none" stroke="#fff" stroke-width="2.4"');
  const sheet = shapes(paths, `fill="${colour}"`);
  layers.push({ input: drawing(`<g opacity=".3">${cut}</g>${sheet}`) });
}

const grain = drawing(`
  <filter id="grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="4"/>
    <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0.9 0 0 0 -0.32"/>
  </filter>
  <rect width="100%" height="100%" filter="url(#grain)"/>`);
const ground = { width: WIDTH, height: HEIGHT, channels: 3, background: SHEETS[0][1] };
const sheets = await sharp({ create: ground }).composite(layers).png().toBuffer();
await save(sharp(sheets).composite([{ input: grain, blend: 'soft-light' }]), 'sunrise', {
  quality: 74,
});
