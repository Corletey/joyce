/** Rules for the labels that hosts print and stick on their souvenirs. All sizes are millimetres. */
import { BLOCKS, LABELS } from '../constants/index.ts';

export type LabelShape = keyof typeof LABELS.shapes;
export type LabelLook = keyof typeof BLOCKS;
export const LABEL_SHAPES = Object.keys(LABELS.shapes) as LabelShape[];
export const LABEL_LOOKS = Object.keys(BLOCKS) as LabelLook[];

/**
 * The places on the shelf with souvenirs, the section of the shop that fills each of them, and the label
 * that fits on them.
 */
export const SOUVENIRS = [
  { id: 'soap', category: 'toiletries', shape: 'sticker' },
  { id: 'sweets', category: 'snacks-pantry', shape: 'sticker' },
  { id: 'water', category: 'water', shape: 'band' },
] as const satisfies readonly { id: string; category: string; shape: LabelShape }[];

/** Where the labels go on a sheet: as many as fit, in the middle of the paper. */
export function placesOnSheet(shape: LabelShape): { x: number; y: number }[] {
  const { sheet, edge, gap, shapes } = LABELS;
  const { width, height } = shapes[shape];
  const fit = (paper: number, size: number) => Math.floor((paper - 2 * edge + gap) / (size + gap));
  const [columns, rows] = [fit(sheet.width, width), fit(sheet.height, height)];
  const start = (paper: number, count: number, size: number) =>
    (paper - count * size - (count - 1) * gap) / 2;
  const [left, top] = [start(sheet.width, columns, width), start(sheet.height, rows, height)];
  return Array.from({ length: columns * rows }, (_, index) => ({
    x: left + (index % columns) * (width + gap),
    y: top + Math.floor(index / columns) * (height + gap),
  }));
}

/** One souvenir for every guest, or one for two of them. */
export const souvenirsFor = (guests: number, forEverybody: boolean): number =>
  forEverybody ? guests : Math.ceil(guests / 2);

/**
 * Somebody who gives away soap and chocolate needs a label for each. "chosen" are the filled places on the
 * shelf. If the label fits on none of them, the souvenir comes from somewhere else.
 */
export function labelsFor(souvenirs: number, shape: LabelShape, chosen: readonly string[]): number {
  const kinds = SOUVENIRS.filter((kind) => kind.shape === shape && chosen.includes(kind.id));
  return souvenirs * Math.max(1, kinds.length);
}

/**
 * Writes a text on one line or on two, whichever allows the larger letters. "measure" gives the width of
 * a text in letters of size 1, and "leading" the height of a line as a part of the size of its letters.
 */
export function largestLetters(
  text: string,
  room: { width: number; height: number },
  leading: number,
  measure: (text: string) => number,
): { lines: string[]; size: number } {
  const words = text.split(' ');
  const inTwo = words
    .slice(1)
    .map((_, index) => [words.slice(0, index + 1).join(' '), words.slice(index + 1).join(' ')]);
  return [[text], ...inTwo]
    .map((lines) => ({
      lines,
      size: Math.min(
        room.height / (lines.length * leading),
        room.width / Math.max(...lines.map(measure)),
      ),
    }))
    .reduce((best, next) => (next.size > best.size ? next : best));
}

/** The name of the file, such as "labels-esi-and-kwame.pdf". */
export const sheetName = (start: string, names: string) => {
  const plain = names.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  return `${[start, ...(plain.match(/[\p{L}\p{N}]+/gu) ?? [])].join('-')}.pdf`;
};

/** Points in a millimetre. Sizes in a PDF are in points. */
const POINTS = 72 / 25.4;

/**
 * Puts a picture of a whole sheet into a PDF. People print a PDF at its true size and can send it to a
 * printing shop, which a picture alone does not promise. The file holds the picture and nothing else, so
 * these few lines do the work of a large library.
 */
export function sheetAsPdf(
  jpeg: Uint8Array,
  width: number,
  height: number,
): Uint8Array<ArrayBuffer> {
  const encode = (text: string) => new TextEncoder().encode(text);
  const parts: Uint8Array[] = [];
  const starts: number[] = [];
  let size = 0;
  const add = (...pieces: (string | Uint8Array)[]) => {
    for (const piece of pieces) {
      const bytes = typeof piece === 'string' ? encode(piece) : piece;
      parts.push(bytes);
      size += bytes.length;
    }
  };
  const addObject = (...pieces: (string | Uint8Array)[]) => {
    starts.push(size);
    add(`${starts.length} 0 obj\n`, ...pieces, '\nendobj\n');
  };
  const [wide, high] = [LABELS.sheet.width, LABELS.sheet.height].map((mm) =>
    (mm * POINTS).toFixed(2),
  );
  const drawing = `q ${wide} 0 0 ${high} 0 0 cm /Sheet Do Q`;

  // The second line tells other programs that this is not a text file.
  add('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n');
  addObject('<< /Type /Catalog /Pages 2 0 R >>');
  addObject('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  addObject(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${wide} ${high}] /Contents 4 0 R`,
    ' /Resources << /XObject << /Sheet 5 0 R >> >> >>',
  );
  addObject(`<< /Length ${drawing.length} >>\nstream\n${drawing}\nendstream`);
  addObject(
    `<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB`,
    ` /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`,
    jpeg,
    '\nendstream',
  );
  // A table that says at which byte each part starts.
  const table = size;
  const rows = starts.map((start) => `${String(start).padStart(10, '0')} 00000 n \n`);
  add(
    `xref\n0 ${starts.length + 1}\n0000000000 65535 f \n${rows.join('')}`,
    `trailer\n<< /Size ${starts.length + 1} /Root 1 0 R >>\nstartxref\n${table}\n%%EOF\n`,
  );

  const file = new Uint8Array(size);
  let place = 0;
  for (const part of parts) {
    file.set(part, place);
    place += part.length;
  }
  return file;
}
