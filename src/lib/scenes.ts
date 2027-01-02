import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import stops from '../assets/films/stops.json';

/**
 * The pictures and films made in studio/. Each comes in two shapes: wide for computers and tall for
 * phones. Only what never fills a phone, such as the picture of a post, may do without the tall one.
 * Pages ask for them by name.
 */
const pictures = import.meta.glob<{ default: ImageMetadata }>('../assets/scenes/*.webp', {
  eager: true,
});
const films = import.meta.glob<{ default: string }>('../assets/films/*.mp4', {
  eager: true,
  query: '?url',
});

function find<T>(files: Record<string, { default: T }>, name: string, ending: string) {
  const get = (shape: string) => {
    const key = Object.keys(files).find((path) => path.endsWith(`/${name}-${shape}.${ending}`));
    if (!key)
      throw new Error(`src/assets has no ${name}-${shape}.${ending}. See studio/README.md.`);
    return files[key]!.default;
  };
  return {
    wide: get('wide'),
    /** Looked up only when somebody asks for it. */
    get tall() {
      return get('tall');
    },
  };
}

export const scene = (name: string) => find(pictures, name, 'webp');
export const film = (name: string) => find(films, name, 'mp4');
/** The seconds at which the camera stands still in a film. */
export const filmStops = (name: keyof typeof stops) => stops[name];

/** The widths that are made of every picture, so that a phone never downloads the large one. */
export const SCENE_WIDTHS = {
  wide: [960, 1440, 1920],
  /** The phone with which Google tests pages is 721 dots wide. With 720 it would load the largest. */
  tall: [480, 724, 1080],
  /** For pictures that fill only a part of the page. */
  part: [480, 800, 1200],
  /** Five crates side by side, each as sharp as the largest that is drawn. */
  crates: 900,
};

/**
 * How good the pictures for phones are, from 0 to 100. The dots of a phone are so small that nobody sees
 * the difference from a file of twice the size.
 */
export const PHONE_QUALITY = { avif: 35, webp: 65 };

/**
 * The same picture for use as a background. It is downloaded only where a style really uses the
 * --picture tokens.
 */
export async function sceneStyle(name: string): Promise<string> {
  const { wide, tall } = scene(name);
  const [large, small] = await Promise.all([
    getImage({ src: wide, width: SCENE_WIDTHS.wide[1], format: 'webp' }),
    getImage({
      src: tall,
      width: SCENE_WIDTHS.tall[1],
      format: 'webp',
      quality: PHONE_QUALITY.webp,
    }),
  ]);
  return `--picture: url(${large.src}); --picture-tall: url(${small.src})`;
}
