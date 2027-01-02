/** How names stand on an invitation. Only text comes in and goes out, so that tests can check it. */

/** "And" in English, French, Twi and Ewe, and the signs for it. */
const AND = / (and|&|\+|et|ne|kple) /i;
/** "Mr and Mrs Mensah" are one line. Apart, the first of them would have no name. */
const TITLE = /^(?:mr|mrs|ms|miss|dr|prof|rev|m|mme|mlle)\.?$/i;

/** The first name, the word between them, and the second name. Null for anything but two names. */
export function coupleIn(names: string): [string, string, string] | null {
  const [first, and, second, ...more] = names.split(AND);
  if (!first || !and || !second || more.length > 0 || TITLE.test(first)) return null;
  return [first, and, second];
}

/** The shape of a typeface. Everything is measured in parts of the width of a line. */
export interface Shape {
  /** How high a line is, times the number of its letters: wide letters make a low line. */
  letter: number;
  /** No line is higher than this, however short it is. */
  highest: number;
}

/** The largest line may be this many times as high as the smallest, or a little "on" would be a giant. */
const CONTRAST = 2.6;

/**
 * Breaks a text into lines for a poster on which every line is as wide as the paper. The fewer letters a
 * line has, the larger they are. "room" is the height that all lines together may fill.
 */
export function posterLines(text: string, room: number, { letter, highest }: Shape): string[] {
  const words = text.split(' ');
  const longest = Math.max(...words.map((word) => word.length));
  const ways: string[][] = [];
  // Fills one line after the other, first with the shortest lines that are possible, then with longer ones.
  for (let limit = longest; limit <= text.length; limit++) {
    const lines: string[] = [];
    for (const word of words) {
      const last = lines.at(-1);
      if (last !== undefined && last.length + 1 + word.length <= limit)
        lines[lines.length - 1] = `${last} ${word}`;
      else lines.push(word);
    }
    ways.push(lines);
  }
  const heights = (lines: string[]) =>
    lines.map((line) => Math.min(highest, letter / line.length)).sort((one, other) => one - other);
  const total = (lines: string[]) => heights(lines).reduce((sum, height) => sum + height, 0);
  const isGood = (lines: string[]) =>
    total(lines) <= room && heights(lines).at(-1)! <= heights(lines)[0]! * CONTRAST;
  // The highest of the good ways. The last of all ways is a single line, which is the lowest one.
  return ways
    .filter(isGood)
    .reduce((best, lines) => (total(lines) > total(best) ? lines : best), ways.at(-1)!);
}
