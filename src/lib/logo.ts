import drawing from '../assets/logo/wide.svg?raw';

/** The parts of the sign of the shop: its J, which is a bottle, and the other letters. */
const shapes = drawing.match(/<path[^>]*>/g) ?? [];
const outline = (shape = '') => /\bd="([^"]+)"/.exec(shape)?.[1];

export const logo = {
  viewBox: /viewBox="([^"]+)"/.exec(drawing)?.[1],
  bottle: shapes.slice(0, 4).join(''),
  letters: shapes.slice(4).join(''),
};

/** The same bottle as single lines, for the picture in which it fills up. */
export const [glass, cap, label, tick] = shapes.slice(0, 4).map(outline);
