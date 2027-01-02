import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { cap, glass, label, logo, tick } from '../../src/lib/logo.ts';

const drawing = (name: string) => readFileSync(`src/assets/logo/${name}.svg`, 'utf8');
const colours = (svg: string) =>
  [...svg.matchAll(/(?:fill|stroke)="var\(--(\w+)/g)].map(([, name]) => name);

describe('the logo', () => {
  // The opening picture fills the first shape with wine and drops the second one on top of it.
  test('starts with the bottle, its cap, its label and the tick', () => {
    expect(colours(logo.bottle)).toEqual(['shelf', 'sun', 'sun', 'awning']);
    expect([glass, cap, label, tick].every(Boolean)).toBe(true);
    expect(logo.letters).toContain('<path');
  });

  test('uses the colours of the design tokens in every form', () => {
    const tokens = readFileSync('src/styles/tokens.css', 'utf8');
    for (const name of ['wide', 'stack', 'badge', 'mark'])
      for (const [, token, usual] of drawing(name).matchAll(/var\(--([\w-]+), (#\w+)\)/g))
        expect(tokens, `${name}.svg`).toContain(`--${token}: ${usual};`);
  });

  test('has the same red in the browser tab', () => {
    const red = /--awning: (#\w+);/.exec(readFileSync('src/styles/tokens.css', 'utf8'))![1];
    expect(readFileSync('public/favicon.svg', 'utf8')).toContain(`rx="72" fill="${red}"`);
  });
});
