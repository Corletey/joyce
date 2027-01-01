/**
 * The pictures that WhatsApp, Facebook and others show beside a link to this site: the goods in the window
 * of the shop. They are put together when the site is built, from the photographs of the pages, the
 * colours of the design tokens and the painted words in src/assets/share.
 */
import { readFileSync } from 'node:fs';
import sharp, { type OverlayOptions, type Sharp } from 'sharp';
import { SHARE_PICTURE } from '../constants/index.ts';

const { width: WIDTH, height: HEIGHT } = SHARE_PICTURE;
const tokens = readFileSync('src/styles/tokens.css', 'utf8');
/** A colour of the design tokens, such as "wall-deep". */
const paint = (name: string) => tokens.match(new RegExp(`--${name}: (#\\w{6})`))![1]!;

/** All in pixels of the finished picture. */
const LAYOUT = {
  /** Where the goods stand, and the darker band at the foot of the wall. */
  floor: 548,
  foot: 46,
  board: 30,
  /** The cloth over the window: its height, how far it hangs over each side, and one scallop. */
  cloth: 92,
  overhang: 34,
  scallop: 46,
  /** Room between the goods and the frame, and between two goods. */
  room: { side: 64, top: 44 },
  gap: 26,
  /** The largest that one thing may be, alone or among others. */
  alone: { width: 740, height: 418 },
  among: { width: 250, height: 392 },
  /** The narrowest window, and the widest that leaves room for the words on both sides. */
  window: { least: 400, most: 1060 },
  print: { width: 372, height: 465, edge: 9, gap: 21, top: 126 },
};

const svg = (...shapes: string[]): OverlayOptions => ({
  input: Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">${shapes.join('')}</svg>`,
  ),
});

/** The striped cloth with its scallops and white trim, and the shadow that it throws. */
function awning(left: number, width: number, top: number, overhang = LAYOUT.overhang) {
  const count = Math.round((width + 2 * overhang) / LAYOUT.scallop);
  const step = (width + 2 * overhang) / count;
  const bottom = top + LAYOUT.cloth;
  const edge = `a${step / 2} ${step * 0.42} 0 0 1 ${-step} 0 `.repeat(count);
  const start = `${left + width + overhang} ${bottom}`;
  const cloth = `M${left} ${top}H${left + width}L${start}${edge}Z`;
  const seams = Array.from({ length: count - 1 }, (_, index) => {
    const share = (index + 1) / count;
    const foot = left - overhang + step * (index + 1);
    return `M${left + width * share} ${top}L${foot} ${bottom}`;
  }).join('');
  return [
    `<defs>
      <linearGradient id="cloth" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${paint('awning-deep')}"/>
        <stop offset="0.5" stop-color="${paint('awning')}"/>
      </linearGradient>
      <filter id="soft"><feGaussianBlur stdDeviation="5"/></filter>
    </defs>`,
    `<path d="${cloth}" transform="translate(12 24)" fill="${paint('ink')}" opacity="0.34" filter="url(#soft)"/>`,
    `<path d="${cloth}" fill="url(#cloth)"/>`,
    `<path d="${seams}" stroke="${paint('awning-shade')}" stroke-width="2" opacity="0.4"/>`,
    `<path d="M${start}${edge}" fill="none" stroke="${paint('shelf')}" stroke-width="5"/>`,
  ];
}

/** A window in the wall, as wide as the goods need, with a white board at its foot. */
function opening(left: number, width: number, top: number) {
  const { floor, foot, board } = LAYOUT;
  return svg(
    `<defs>
      <linearGradient id="inside" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${paint('line-day')}"/>
        <stop offset="0.45" stop-color="${paint('shelf')}"/>
      </linearGradient>
      <linearGradient id="board" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${paint('shelf')}"/>
        <stop offset="1" stop-color="${paint('line-day')}"/>
      </linearGradient>
      <filter id="soft"><feGaussianBlur stdDeviation="9"/></filter>
    </defs>`,
    `<rect y="${HEIGHT - foot}" width="${WIDTH}" height="${foot}" fill="${paint('wall-deep')}"/>`,
    `<rect x="${left}" y="${top + 16}" width="${width + 14}" height="${floor + board - top}" fill="${paint('ink')}" opacity="0.4" filter="url(#soft)"/>`,
    `<rect x="${left}" y="${top}" width="${width}" height="${floor + 12 - top}" fill="url(#inside)" stroke="${paint('shelf')}" stroke-width="12"/>`,
    `<path d="M${left + 6} ${floor - 10}H${left + width - 6}L${left + width + 16} ${floor + 12}H${left - 16}Z" fill="${paint('shade')}"/>`,
    `<rect x="${left - 16}" y="${floor + 12}" width="${width + 32}" height="${board}" fill="url(#board)"/>`,
  );
}

interface Goods {
  /** Where the photograph is, seen from the folder of the project. */
  file: string;
  /** As on the pages: on white, with a background of its own, or on a hanger. */
  kind: 'cutout' | 'photo' | 'hanging';
}

/** Makes a photograph small enough for its place. Ordinary photographs get a white edge, like a print. */
async function prepare({ file, kind }: Goods, room: { width: number; height: number }) {
  const photo = sharp(file).resize({ ...room, fit: 'inside' });
  if (kind === 'photo') {
    const { edge } = LAYOUT.print;
    photo.extend({ top: edge, right: edge, bottom: edge, left: edge, background: paint('shelf') });
  }
  const { data, info } = await photo.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  return { kind, data, width, height, raw: { width, height, channels } };
}

const asJpeg = (picture: Sharp) => picture.jpeg({ quality: SHARE_PICTURE.quality }).toBuffer();

/** The same behind every picture, so it is made once. */
const wall = sharp('src/assets/scenes/wall-wide.webp')
  .resize({ width: WIDTH, height: HEIGHT, position: 'top' })
  .raw()
  .toBuffer({ resolveWithObject: true });
async function onWall(layers: OverlayOptions[]) {
  const { data, info } = await wall;
  const { width, height, channels } = info;
  return asJpeg(sharp(data, { raw: { width, height, channels } }).composite(layers));
}

/** One thing in the window, or as many of a section as fit, with the words painted on both sides. */
export async function drawWindow(goods: Goods[]): Promise<Buffer> {
  const { floor, room, gap, alone, among } = LAYOUT;
  const prepared = await Promise.all(
    goods.map((thing) => prepare(thing, goods.length > 1 ? among : alone)),
  );
  const most = LAYOUT.window.most - 2 * room.side;
  const shown: typeof prepared = [];
  let across = -gap;
  for (const thing of prepared) {
    if (across + gap + thing.width > most) continue;
    shown.push(thing);
    across += gap + thing.width;
  }
  const width = Math.max(LAYOUT.window.least, across + 2 * room.side);
  const left = Math.round((WIDTH - width) / 2);
  const tallest = Math.max(...shown.map(({ height }) => height));
  const top = floor - tallest - room.top;

  let x = Math.round((WIDTH - across) / 2);
  const things: OverlayOptions[] = [];
  const shadows: string[] = [];
  for (const { kind, data, raw, width: w, height: h } of shown) {
    const hangs = kind === 'hanging';
    things.push({
      input: data,
      raw,
      left: x,
      top: hangs ? top + room.top / 2 : floor - h,
      // White backgrounds disappear into the wall of the window, as on the pages.
      blend: kind === 'cutout' ? 'multiply' : 'over',
    });
    if (!hangs)
      shadows.push(
        `<ellipse cx="${x + w / 2 + 6}" cy="${floor}" rx="${w * 0.5}" ry="8" fill="${paint('ink')}" opacity="0.5" filter="url(#soft)"/>`,
      );
    x += w + gap;
  }

  const narrow = left > 300;
  const words: OverlayOptions[] = narrow
    ? await Promise.all([painted('name', left / 2), painted('place', WIDTH - left / 2)])
    : [await painted('sign', WIDTH / 2, top - LAYOUT.cloth / 2)];
  return onWall([
    opening(left, width, top),
    svg(`<defs><filter id="soft"><feGaussianBlur stdDeviation="6"/></filter></defs>`, ...shadows),
    ...things,
    svg(...awning(left - 6, width + 12, top - LAYOUT.cloth + 8)),
    ...words,
  ]);
}

/** Words on the wall, by their middle. */
async function painted(id: 'name' | 'place' | 'sign', x: number, y = HEIGHT / 2) {
  const input = `src/assets/share/${id}.webp`;
  const { width, height } = await sharp(input).metadata();
  return { input, left: Math.round(x - width / 2), top: Math.round(y - height / 2) };
}

/** Three pictures of clothes, hung side by side under the cloth, the whole piece in the middle. */
export async function drawPrints([whole, ...details]: string[]): Promise<Buffer> {
  const { width, height, edge, gap, top } = LAYOUT.print;
  const files = [details[0]!, whole!, details[1]!];
  const across = files.length * width + (files.length - 1) * gap;
  const prints = await Promise.all(
    files.map(async (file, index) => ({
      input: await sharp(file)
        .resize(width - 2 * edge, height - 2 * edge)
        .extend({ top: edge, right: edge, bottom: edge, left: edge, background: paint('shelf') })
        .png()
        .toBuffer(),
      left: Math.round((WIDTH - across) / 2 + index * (width + gap)),
      top,
    })),
  );
  const shadows = prints.map(
    ({ left }) =>
      `<rect x="${left + 8}" y="${top + 12}" width="${width}" height="${height}" fill="${paint('ink')}" opacity="0.42" filter="url(#soft)"/>`,
  );
  return onWall([
    svg(`<defs><filter id="soft"><feGaussianBlur stdDeviation="8"/></filter></defs>`, ...shadows),
    ...prints,
    svg(...awning(0, WIDTH, 0, LAYOUT.scallop)),
    await painted('sign', WIDTH / 2, LAYOUT.cloth / 2),
  ]);
}

/** One of the scenes, with the name of the shop on a sign in the corner. */
export async function drawScene(name: string): Promise<Buffer> {
  return asJpeg(
    sharp(`src/assets/scenes/${name}-wide.webp`)
      .resize(WIDTH, HEIGHT)
      .composite([await painted('name', 190, HEIGHT - 120)]),
  );
}
