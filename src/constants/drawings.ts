/**
 * The pierced concrete blocks that shade so many walls in Kumasi, drawn flat in a square of 100 by 100.
 * They are on the bottles of our films, which studio/ makes, and on the labels for souvenirs.
 */
export const BLOCKS = {
  petal:
    'M0 0C28 6 44 22 50 50C22 44 6 28 0 0ZM100 0C72 6 56 22 50 50C78 44 94 28 100 0ZM0 100C28 94 44 78 50 50C22 56 6 72 0 100ZM100 100C72 94 56 78 50 50C78 56 94 72 100 100Z',
  arch: 'M8 100V50a42 42 0 0184 0V100H66V52a16 16 0 00-32 0V100Z',
  diamond: 'M50 4L96 50L50 96L4 50ZM50 30L30 50L50 70L70 50Z',
  sun: 'M0 0H100V12A88 88 0 0012 100H0ZM40 100A60 60 0 01100 40V66A34 34 0 0066 100Z',
} as const;

/** The paint for the blocks and for the drop shade of the names on a label, as named in tokens.css. */
export const LABEL_PAINT = {
  petal: { blocks: 'awning', drop: 'awning' },
  arch: { blocks: 'wall-deep', drop: 'wall' },
  diamond: { blocks: 'leaf', drop: 'sun' },
  sun: { blocks: 'sun', drop: 'sun' },
} as const satisfies Record<keyof typeof BLOCKS, object>;
