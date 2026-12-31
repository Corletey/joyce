import { SCREEN_GROWTH, SHELF_ROOM } from '../constants/index.ts';

/** Browsers count one rem as 16 pixels when they choose a picture. */
const REM = 16;
const round = (value: number) => Math.round(value * 100) / 100;

/**
 * The files to make of a product picture, and how wide it will appear. Bottles are tall and thin, so
 * the height of the shelf decides how large they are, and their width follows from their shape.
 * Browsers choose a file by its width. Without this a phone would download pictures three times
 * larger than it can show.
 */
export function pictureSizes(
  place: keyof typeof SHELF_ROOM,
  { width, height }: { width: number; height: number },
) {
  const { phone, computer, from, steps } = SHELF_ROOM[place];
  const across = (room: { tall: number; wide: number }) =>
    round(Math.min((room.tall * width) / height, room.wide));
  const wide = across(computer);
  const wanted = steps.map((step) => Math.min(Math.round(wide * REM * step), width));
  return {
    widths: [...new Set(wanted)],
    sizes: [
      `(min-width: ${SCREEN_GROWTH.from}rem) ${round(wide * SCREEN_GROWTH.by)}vw`,
      `(min-width: ${from}rem) ${wide}rem`,
      `${across(phone)}rem`,
    ].join(', '),
  };
}
