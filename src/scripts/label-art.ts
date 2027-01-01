import { BLOCKS, LABEL_PAINT, LABELS, site } from '../constants';
import {
  largestLetters,
  placesOnSheet,
  sheetAsPdf,
  type LabelLook,
  type LabelShape,
} from '../lib/labels';

/** Draws the labels for souvenirs, in the paint and the letters of the shop. All sizes are millimetres. */
export interface Label {
  shape: LabelShape;
  look: LabelLook;
  names: string;
  day: string;
  message: string;
}

/**
 * The height of the lines, and the white space at the sides of a panel. "leading" and "drop" are parts
 * of the size of the letters, the same as in global.css.
 */
const SIZE = {
  message: 4,
  day: 3.6,
  shop: 2.3,
  names: 14,
  leading: 1.02,
  side: 4,
  drop: 0.055,
} as const;
/** A row of blocks across the top of a sticker, and beside the words on the band of a bottle. */
const BLOCK = { sticker: 10, band: LABELS.shapes.band.height / 3 } as const;

const style = getComputedStyle(document.documentElement);
const token = (name: string) => style.getPropertyValue(`--${name}`).trim();

/** Starts a canvas in which one millimetre is "scale" dots wide. */
function startCanvas(width: number, height: number, scale: number) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const pen = canvas.getContext('2d')!;
  pen.scale(canvas.width / width, canvas.height / height);
  pen.fillStyle = token('paper');
  pen.fillRect(0, 0, width, height);
  return { canvas, pen };
}

interface Wall {
  /** How wide and high one block is. */
  size: number;
  columns: number;
  rows: number;
  x: number;
  /** Starts with a block that is turned round. */
  turned?: boolean;
}

/**
 * Lays pierced blocks side by side, as a mason does. Every second one is turned round, which makes a half
 * circle out of two suns. The other patterns look the same from both sides.
 */
function layBlocks(
  pen: CanvasRenderingContext2D,
  look: LabelLook,
  { size, columns, rows, x, turned = false }: Wall,
) {
  pen.fillStyle = token(LABEL_PAINT[look].blocks);
  pen.fillRect(x, 0, columns * size, rows * size);
  pen.fillStyle = token('paper');
  const block = new Path2D(BLOCKS[look]);
  for (let index = 0; index < columns * rows; index++) {
    const column = index % columns;
    const isTurned = (column % 2 === 1) !== turned;
    pen.save();
    pen.translate(x + (column + Number(isTurned)) * size, Math.floor(index / columns) * size);
    pen.scale(((isTurned ? -1 : 1) * size) / 100, size / 100);
    pen.fill(block, 'evenodd');
    pen.restore();
  }
}

/** The words of a label, one below the other, in the middle of a panel. */
function write(
  pen: CanvasRenderingContext2D,
  { names, day, message, look }: Label,
  { x, y, width, height }: Record<'x' | 'y' | 'width' | 'height', number>,
) {
  const middle = x + width / 2;
  const room = { width: width - 2 * SIZE.side, height: SIZE.names };
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  const setLetters = (size: number, font: 'font' | 'font-display', weight: number) => {
    pen.font = `${weight} ${size}px ${token(font)}`;
  };
  // Letters are measured at a large size, because browsers round the width of tiny ones.
  const measure = (font: 'font' | 'font-display', weight: number) => (text: string) => {
    setLetters(100, font, weight);
    return pen.measureText(text).width / 100;
  };

  /** One line, in smaller letters if it is too long. */
  const line = (text: string, size: number, colour: string) => ({
    height: text ? size : 0,
    draw(at: number) {
      setLetters(Math.min(size, room.width / measure('font', 600)(text)), 'font', 600);
      pen.fillStyle = token(colour);
      pen.fillText(text, middle, at);
    },
  });
  const sign = {
    height: SIZE.names,
    draw(at: number) {
      const display = measure('font-display', 400);
      const { lines, size } = largestLetters(names, room, SIZE.leading, display);
      setLetters(size, 'font-display', 400);
      const first = at - ((lines.length - 1) * size * SIZE.leading) / 2;
      for (const [index, text] of lines.entries()) {
        const level = first + index * size * SIZE.leading;
        // The drop shade of the sign painters, in the paint of the pattern.
        pen.fillStyle = token(LABEL_PAINT[look].drop);
        pen.fillText(text, middle + size * SIZE.drop, level + size * SIZE.drop);
        pen.fillStyle = token('ink');
        pen.fillText(text, middle, level);
      }
    },
  };
  const shop = `${site.name}, ${site.address.area}, ${site.address.city}`;
  const rows = [
    line(message, SIZE.message, 'ink'),
    sign,
    line(day, SIZE.day, 'ink'),
    line(shop, SIZE.shop, 'ink-soft'),
  ].filter((row) => row.height > 0);

  // The same space above, between and below the lines.
  const used = rows.reduce((sum, row) => sum + row.height, 0);
  const gap = (height - used) / (rows.length + 1);
  let top = y + gap;
  for (const row of rows) {
    row.draw(top + row.height / 2);
    top += row.height + gap;
  }
}

/** The letters have to be there before anything is drawn. Rare ones are in files of their own. */
const lettersFor = (text: string) =>
  Promise.all([
    document.fonts.load(`400 1em ${token('font-display')}`, text),
    document.fonts.load(`600 1em ${token('font')}`, text),
  ]);

/** Draws one label. "scale" is the number of dots in a millimetre. */
export async function drawLabel(label: Label, scale: number): Promise<HTMLCanvasElement> {
  await lettersFor(label.names + label.message + label.day);
  const { width, height } = LABELS.shapes[label.shape];
  const { canvas, pen } = startCanvas(width, height, scale);
  const size = BLOCK[label.shape];
  const { look } = label;
  if (label.shape === 'sticker') {
    layBlocks(pen, look, { size, columns: width / size, rows: 1, x: 0 });
    write(pen, label, { x: 0, y: size, width, height: height - size });
  } else {
    // The words stand twice on the band, so that they can be read from both sides of the bottle. The
    // blocks at its two ends meet at the back.
    const panel = (width - 4 * size) / 2;
    layBlocks(pen, look, { size, columns: 1, rows: 3, x: 0, turned: true });
    write(pen, label, { x: size, y: 0, width: panel, height });
    layBlocks(pen, look, { size, columns: 2, rows: 3, x: size + panel });
    write(pen, label, { x: 3 * size + panel, y: 0, width: panel, height });
    layBlocks(pen, look, { size, columns: 1, rows: 3, x: width - size });
  }
  // A thin line shows where to cut.
  pen.strokeStyle = token('line-day');
  pen.lineWidth = 0.3;
  pen.strokeRect(0.15, 0.15, width - 0.3, height - 0.3);
  return canvas;
}

/** The bottle in the picture below, seen from the front. The band reaches once round it. */
const BOTTLE = {
  radius: LABELS.shapes.band.width / (2 * Math.PI),
  height: 102,
  cap: 11,
  neck: 13,
  /** Where the sides become straight, where the band begins, and how round the foot is. */
  shoulder: 31,
  band: 36,
  foot: 7,
} as const;

/** Puts a band round a bottle. Towards the sides it turns away from the eye and gets narrower. */
export function showOnBottle(band: HTMLCanvasElement, scale: number): HTMLCanvasElement {
  const { radius, height, cap, neck, shoulder, foot } = BOTTLE;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(2 * radius * scale);
  canvas.height = Math.round(height * scale);
  const pen = canvas.getContext('2d')!;
  const blend = (...stops: [number, string][]) => {
    const gradient = pen.createLinearGradient(0, 0, canvas.width, 0);
    for (const [at, colour] of stops) gradient.addColorStop(at, token(colour));
    return gradient;
  };
  const fill = (path: string, colour: CanvasGradient | string) => {
    const shape = new Path2D();
    shape.addPath(new Path2D(path), new DOMMatrix().scale(scale));
    pen.fillStyle = colour;
    pen.fill(shape);
  };
  const [left, right, side] = [radius - neck, radius + neck, 2 * radius];
  const slope = (cap + shoulder) / 2;
  fill(
    `M${left} ${cap}C${left} ${slope} 0 ${slope} 0 ${shoulder}V${height - foot}q0 ${foot} ${foot} ${foot}H${side - foot}q${foot} 0 ${foot} -${foot}V${shoulder}C${side} ${slope} ${right} ${slope} ${right} ${cap}Z`,
    blend([0, 'wall-lit'], [0.25, 'shelf'], [0.6, 'wall-pale'], [1, 'wall-deep']),
  );
  fill(`M${left - 2} 2q0 -2 2 -2H${right}q2 0 2 2V${cap}H${left - 2}Z`, token('wall-deep'));

  // One upright slice of the band for every dot across the bottle.
  const middle = canvas.width / 2;
  const at = (x: number) => (band.width / 4) * (1 + (2 / Math.PI) * Math.asin(x / middle - 1));
  const top = BOTTLE.band * scale;
  for (let x = 0; x < canvas.width; x++) {
    const from = at(x);
    pen.drawImage(band, from, 0, at(x + 1) - from, band.height, x, top, 1, band.height);
  }
  pen.fillStyle = blend([0, 'shadow-soft'], [0.3, 'clear'], [0.6, 'clear'], [1, 'shadow-hard']);
  pen.fillRect(0, top, canvas.width, band.height);
  return canvas;
}

/** A whole sheet of labels, ready for the printer. */
export async function drawSheet(label: Label): Promise<Blob> {
  const one = await drawLabel(label, LABELS.sharpness);
  const { width, height } = LABELS.sheet;
  const { canvas, pen } = startCanvas(width, height, LABELS.sharpness);
  const size = LABELS.shapes[label.shape];
  for (const { x, y } of placesOnSheet(label.shape))
    pen.drawImage(one, x, y, size.width, size.height);
  const picture = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/jpeg', 0.92));
  // A phone with too little memory gives back nothing.
  if (!picture) throw new Error('The sheet could not be drawn.');
  const bytes = new Uint8Array(await picture.arrayBuffer());
  return new Blob([sheetAsPdf(bytes, canvas.width, canvas.height)], { type: 'application/pdf' });
}
