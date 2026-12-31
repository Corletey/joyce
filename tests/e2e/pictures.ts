import type { Locator, Page } from '@playwright/test';
import sharp from 'sharp';

/**
 * Contrast on top of pictures. Automatic checkers give up when words stand on a picture, so these look
 * at the dots that are really on the screen.
 */
interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** The hardest dots to read on decide, but a few stray ones do not. */
const STRAY = 0.02;

/** How light a colour looks, from 0 to 1, as WCAG 2.2 defines it. */
function light([r = 0, g = 0, b = 0]: number[]): number {
  const [red = 0, green = 0, blue = 0] = [r, g, b].map((part) => {
    const share = part / 255;
    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** The lowest contrast between a colour and what is on screen in a box. `hole` is left out. */
async function lowest(page: Page, box: Box, colour: string, hole?: Box): Promise<number> {
  const picture = await page.screenshot({ clip: box, scale: 'css' });
  const { data, info } = await sharp(picture).removeAlpha().raw().toBuffer({
    resolveWithObject: true,
  });
  const words = light(colour.match(/[\d.]+/g)!.map(Number));
  const contrasts: number[] = [];
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const inHole =
        hole &&
        x >= hole.x - box.x &&
        x < hole.x - box.x + hole.width &&
        y >= hole.y - box.y &&
        y < hole.y - box.y + hole.height;
      if (inHole) continue;
      const at = 3 * (y * info.width + x);
      const ground = light([data[at]!, data[at + 1]!, data[at + 2]!]);
      contrasts.push((Math.max(words, ground) + 0.05) / (Math.min(words, ground) + 0.05));
    }
  }
  contrasts.sort((a, b) => a - b);
  return contrasts[Math.floor(contrasts.length * STRAY)] ?? 0;
}

/** How well words can be read, and how well they have to be: large letters need less. */
export async function wordContrast(page: Page, words: Locator) {
  await words.scrollIntoViewIfNeeded();
  const { colour, needed } = await words.evaluate((item) => {
    const { color, fontSize } = getComputedStyle(item);
    // The letters go away, so that only the ground they stand on is left.
    item.setAttribute('style', 'color: transparent; text-shadow: none');
    return { colour: color, needed: parseFloat(fontSize) >= 24 ? 3 : 4.5 };
  });
  return { contrast: await lowest(page, (await words.boundingBox())!, colour), needed };
}

/** How well the ring round a focused item shows against what is just outside it. */
export async function ringContrast(page: Page, item: Locator): Promise<number> {
  await item.focus();
  const { colour, ring, around } = await item.evaluate((element) => {
    const { outlineColor, outlineWidth, outlineOffset } = getComputedStyle(element);
    const { x, y, width, height } = element.getBoundingClientRect();
    const grown = (by: number) => ({
      x: x - by,
      y: y - by,
      width: width + 2 * by,
      height: height + 2 * by,
    });
    const edge = parseFloat(outlineOffset) + parseFloat(outlineWidth);
    // One dot is left out, because the edge of the ring may fall between two dots.
    return { colour: outlineColor, ring: grown(edge + 1), around: grown(edge + 3) };
  });
  return lowest(page, around, colour, ring);
}
