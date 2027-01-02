import { readFileSync } from 'node:fs';

/**
 * One of the drawings in src/assets/logo, in other colours. They use three design tokens: "shelf" for
 * the letters and the bottle, "sun" for its cap and label, and "awning" for the tick and the ground.
 */
export const logo = (name, colours = {}) =>
  readFileSync(new URL(`../src/assets/logo/${name}.svg`, import.meta.url), 'utf8').replace(
    /var\(--([\w-]+), (#\w+)\)/g,
    (_, token, usual) => colours[token] ?? usual,
  );
