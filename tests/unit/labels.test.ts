import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { LABEL_PAINT, LABELS } from '../../src/constants/index.ts';
import {
  LABEL_SHAPES,
  labelsFor,
  largestLetters,
  placesOnSheet,
  sheetAsPdf,
  sheetName,
  souvenirsFor,
} from '../../src/lib/labels.ts';

describe('a sheet of labels', () => {
  it('holds as many as fit beside each other', () => {
    expect(placesOnSheet('sticker')).toHaveLength(10);
    expect(placesOnSheet('band')).toHaveLength(6);
  });

  it.each(LABEL_SHAPES)('leaves room for the printer and the scissors: %s', (shape) => {
    const { sheet, edge, gap, shapes } = LABELS;
    const { width, height } = shapes[shape];
    const places = placesOnSheet(shape);
    for (const { x, y } of places) {
      expect(Math.min(x, sheet.width - x - width)).toBeGreaterThanOrEqual(edge);
      expect(Math.min(y, sheet.height - y - height)).toBeGreaterThanOrEqual(edge);
    }
    for (const [index, one] of places.entries()) {
      for (const other of places.slice(index + 1)) {
        const apart = Math.max(
          Math.abs(one.x - other.x) - width,
          Math.abs(one.y - other.y) - height,
        );
        expect(apart).toBeGreaterThanOrEqual(gap - 0.001);
      }
    }
    // The same room on the left as on the right, and above as below.
    const last = places.at(-1)!;
    expect(places[0]!.x).toBeCloseTo(sheet.width - last.x - width);
    expect(places[0]!.y).toBeCloseTo(sheet.height - last.y - height);
  });

  it('is counted for every guest or for every second one', () => {
    expect(souvenirsFor(51, true)).toBe(51);
    expect(souvenirsFor(51, false)).toBe(26);
  });

  it('is counted once for every kind of souvenir that it fits on', () => {
    expect(labelsFor(50, 'sticker', ['soap'])).toBe(50);
    expect(labelsFor(50, 'sticker', ['soap', 'sweets', 'water'])).toBe(100);
    expect(labelsFor(50, 'band', ['soap', 'sweets', 'water'])).toBe(50);
    // Nothing from our shelf: the host has souvenirs from somewhere else.
    expect(labelsFor(50, 'sticker', [])).toBe(50);
    expect(labelsFor(50, 'band', ['soap'])).toBe(50);
  });

  it('gets a file name that every phone and computer accepts', () => {
    expect(sheetName('labels', 'FIXTURE One & Two')).toBe('labels-fixture-one-two.pdf');
    expect(sheetName('labels', 'Élodie / André: 40!')).toBe('labels-elodie-andre-40.pdf');
    expect(sheetName('labels', 'Nhyirɛ')).toBe('labels-nhyirɛ.pdf');
    expect(sheetName('labels', '❤')).toBe('labels.pdf');
  });
});

describe('the names on a label', () => {
  /** Every letter is half as wide as it is high. */
  const measure = (text: string) => text.length / 2;
  const room = { width: 60, height: 14 };
  const fit = (names: string) => largestLetters(names, room, 1, measure);

  it('take one line while that gives larger letters', () => {
    expect(fit('FIXTURE')).toEqual({ lines: ['FIXTURE'], size: 14 });
  });

  it('take two lines of much the same length when there are many', () => {
    expect(fit('FIXTURE One and FIXTURE Two').lines).toEqual(['FIXTURE One', 'and FIXTURE Two']);
  });

  it('always stay inside the label', () => {
    for (const names of [
      'F'.repeat(60),
      'FIXTURE One and FIXTURE Two, aged 84',
      'F '.repeat(29) + 'F',
    ]) {
      const { lines, size } = fit(names);
      expect(lines.join(' ')).toBe(names);
      expect(lines.length * size).toBeLessThanOrEqual(room.height + 0.001);
      for (const line of lines)
        expect(measure(line) * size).toBeLessThanOrEqual(room.width + 0.001);
    }
  });
});

describe('the PDF', () => {
  const picture = Uint8Array.from({ length: 300 }, (_, index) => index % 256);
  const file = sheetAsPdf(picture, 2480, 3508);
  const text = Buffer.from(file).toString('latin1');

  it('has the size of a sheet of A4', () => {
    const [, width, height] = text.match(/\/MediaBox \[0 0 ([\d.]+) ([\d.]+)\]/)!.map(Number);
    // A point is one part in 72 of an inch.
    expect((width! / 72) * 25.4).toBeCloseTo(LABELS.sheet.width, 1);
    expect((height! / 72) * 25.4).toBeCloseTo(LABELS.sheet.height, 1);
  });

  it('holds the picture as it is', () => {
    expect(text).toContain('/Width 2480 /Height 3508');
    const [whole, length] = text.match(/\/DCTDecode \/Length (\d+) >>\nstream\n/)!;
    const start = text.indexOf(whole!) + whole!.length;
    expect(Number(length)).toBe(picture.length);
    expect(file.slice(start, start + picture.length)).toEqual(picture);
    expect(text.slice(start + picture.length)).toMatch(/^\nendstream\nendobj\n/);
  });

  it('says correctly where each of its parts starts', () => {
    const table = Number(text.match(/startxref\n(\d+)\n%%EOF\n$/)![1]);
    expect(text.slice(table)).toMatch(/^xref\n0 6\n0000000000 65535 f \n/);
    const starts = [...text.slice(table).matchAll(/^(\d{10}) 00000 n $/gm)].map(([, at]) =>
      Number(at),
    );
    expect(starts).toHaveLength(5);
    for (const [index, at] of starts.entries()) {
      expect(text.slice(at)).toMatch(new RegExp(`^${index + 1} 0 obj\\n`));
    }
  });
});

it('every paint for the labels is a design token', () => {
  // A misspelt name gives no error when a label is drawn. It only makes the paint black.
  const tokens = readFileSync('src/styles/tokens.css', 'utf8');
  const code = readFileSync('src/scripts/label-art.ts', 'utf8');
  const used = [
    ...Object.values(LABEL_PAINT).flatMap(Object.values<string>),
    ...[...code.matchAll(/token\('([\w-]+)'\)/g)].map(([, name]) => name!),
    ...[...code.matchAll(/\[[\d.]+, '([\w-]+)'\]/g)].map(([, name]) => name!),
  ];
  expect(used).toContain('paper');
  expect(used).toContain('shadow-hard');
  expect(used.filter((name) => !tokens.includes(`  --${name}: `))).toEqual([]);
});
