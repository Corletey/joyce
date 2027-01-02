import { describe, expect, it } from 'vitest';
import { INVITATION } from '../../src/constants/index.ts';
import { coupleIn, posterLines } from '../../src/lib/lettering.ts';

describe('two names', () => {
  it('get a line each, whatever word stands between them', () => {
    for (const word of ['and', 'And', '&', '+', 'et', 'ne', 'kple'])
      expect(coupleIn(`FIXTURE One ${word} Two`), word).toEqual(['FIXTURE One', word, 'Two']);
  });

  it('stay together when the first is only a title', () => {
    for (const title of ['Mr', 'Mr.', 'Dr', 'Rev.', 'M.', 'mme'])
      expect(coupleIn(`${title} and Mrs FIXTURE`), title).toBeNull();
  });

  it('are two, not one and not three', () => {
    for (const names of ['FIXTURE', 'FIXTURE Andrews', 'Ferdinand', 'One and Two and Three', ''])
      expect(coupleIn(names), names).toBeNull();
  });
});

describe('a poster', () => {
  const shape = { letter: 2, highest: 0.8 };
  const height = (line: string) => Math.min(shape.highest, shape.letter / line.length);

  it('keeps every word, in its order, however little room there is', () => {
    const text = 'FIXTURE Class of 2012, fifteen years on';
    for (const room of [-1, 0, 0.1, 0.5, 1, 2, 9])
      expect(posterLines(text, room, shape).join(' '), String(room)).toBe(text);
  });

  it('fills the room and stays inside it', () => {
    expect(posterLines('END OF YEAR PARTY', 0.9, shape)).toEqual(['END OF YEAR', 'PARTY']);
    // With less room the lines are longer, so their letters are smaller.
    expect(posterLines('END OF YEAR PARTY', 0.4, shape)).toEqual(['END OF YEAR PARTY']);
    for (const room of [0.3, 0.6, 1, 1.5]) {
      const lines = posterLines('FIXTURE School, fifteen years on', room, shape);
      expect(lines.map(height).reduce((sum, one) => sum + one, 0)).toBeLessThanOrEqual(room);
    }
  });

  it('makes no giant of a little word', () => {
    const lines = posterLines('CELEBRATION OF FIFTEEN YEARS ON', 9, shape);
    const heights = lines.map(height);
    expect(Math.max(...heights) / Math.min(...heights)).toBeLessThan(3);
  });

  it('has an answer for one long word, and for the longest text that a link can hold', () => {
    const word = 'F'.repeat(INVITATION.names);
    expect(posterLines(word, 1, shape)).toEqual([word]);
    const letters = Array.from({ length: INVITATION.names / 2 }, () => 'F').join(' ');
    expect(posterLines(letters, 1, shape).join(' ')).toBe(letters);
  });
});
