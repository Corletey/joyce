/**
 * What time does to printed things. "scuffs" are the white marks on an old record sleeve, and lie over the
 * birthday card. "ink" has holes where a wooden letter took no ink, and the poster of a party is seen
 * through it. Both have only to be clear or not clear, so their colours may be coarse.
 *
 *   node studio/invitations/worn.mjs
 */
import { clouds, dice, picture, save } from './tools.mjs';

const roll = dice(23);
const within = (value, low, high) => Math.max(low, Math.min(high, value));

async function scuffs(size) {
  const [wide, small, fine, dust] = await Promise.all([
    clouds(roll, size, size, 7),
    clouds(roll, size, size, 40),
    clouds(roll, size, size, 180),
    clouds(roll, size, size, size, 'nearest'),
  ]);
  const dots = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dot = y * size + x;
      // The record inside has rubbed a ring into the paper.
      const fromMiddle = Math.hypot(x - size / 2, y - size * 0.56);
      const near = (ring, width) => Math.exp(-(((fromMiddle - ring) / width) ** 2));
      const rubbed = Math.max(0, fine(dot) * 1.5 + small(dot) * 0.7 - 1.05);
      let white = (near(316, 4) * 0.8 + near(304, 15) * 0.5) * rubbed * (0.4 + wide(dot));
      // Spots, bare edges, dust, and a crease in two of the corners.
      white += Math.max(0, fine(dot) - 0.86) * 1.1 * wide(dot);
      const fromEdge = Math.min(x, y, size - 1 - x, size - 1 - y);
      white += Math.max(0, 1 - fromEdge / (5 + 12 * small(dot))) * 0.75 * fine(dot);
      white += (dust(dot) - 0.5) * 0.06;
      if (Math.abs(x + y - 92 - 10 * Math.sin(x / 9)) < 1.6) white += 0.5 * small(dot);
      if (Math.abs(2 * size - x - y - 118 - 8 * Math.sin(y / 7)) < 1.5) white += 0.45 * small(dot);
      dots.set([250, 242, 222, within(white * 255, 0, 200)], dot * 4);
    }
  }
  await save(picture(dots, size, size, 4), 'scuffs', { quality: 40, alphaQuality: 45 });
}

async function ink(size) {
  const [wide, small, fine, dust] = await Promise.all([
    clouds(roll, size, size, 5),
    clouds(roll, size, size, 34),
    clouds(roll, size, size, 150),
    clouds(roll, size, size, size, 'nearest'),
  ]);
  const dots = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dot = y * size + x;
      const thin = Math.max(0, wide(dot) * 1.2 - 0.35);
      let full = 1 - Math.max(0, fine(dot) - 0.9 + thin * 0.35) * 5;
      full -= Math.max(0, small(dot) - 0.82) * 1.6 * thin;
      if (dust(dot) > 0.985) full -= 0.5;
      // The grain of the wood.
      full -= Math.max(0, Math.sin(y * 0.9 + small(dot) * 3) - 0.93) * 2.2 * thin;
      dots[dot * 4 + 3] = within(full, 0.1, 1) * 255;
    }
  }
  await save(picture(dots, size, size, 4), 'ink', { quality: 10, alphaQuality: 40 });
}

await scuffs(720);
await ink(480);
