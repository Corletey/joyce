/** The most of one thing on a list. Enough for a large party, and it stops damaged numbers. */
export const MAX_QUANTITY = 999;
export const ORDER_LIMITS = { name: 60, where: 120, note: 200 } as const;

/**
 * How many days a customer can choose from to collect an order. Closed days do not count. If the shop
 * takes a long break, we look for open days no further than this many days ahead.
 */
export const PICKUP = { days: 7, within: 60 } as const;

/** How long a button says "Copied", in milliseconds. */
export const COPIED_MESSAGE_MS = 1500;
/** Two presses closer together than this count as one double press. The same as in Windows. */
export const DOUBLE_PRESS_MS = 500;

/** How many of something a page shows. */
export const SHOWN = {
  relatedProducts: 10,
  posts: 3,
  /** Bottles beside the gap on the "not found" page. */
  missing: 4,
  /** On a sliding shelf with no more products than this, the sign at the end is a wide one. */
  halfShelf: 4,
} as const;

/** Pixels across, for the photographs that search engines show beside a product. */
export const SEARCH_PICTURE = { width: 800 } as const;

/**
 * The picture beside a link that somebody shares. This is the shape that WhatsApp, Facebook and X ask for.
 * WhatsApp shows no picture if the file is heavy: a test allows "most" kilobytes.
 */
export const SHARE_PICTURE = { width: 1200, height: 630, quality: 80, most: 250 } as const;

/**
 * The room for a picture on a shelf, in rem: --shelf-card and --shelf-product in the design tokens
 * without their padding, and the width of a column. "from" is the screen width where the shelf has
 * reached its full height. "steps" are the files to make, for ordinary and for sharper screens.
 */
export const SHELF_ROOM = {
  card: {
    phone: { tall: 13, wide: 10.5 },
    computer: { tall: 17.5, wide: 14 },
    from: 64,
    steps: [1, 1.5, 2.25],
  },
  page: {
    phone: { tall: 19, wide: 22 },
    computer: { tall: 31, wide: 40 },
    from: 40,
    steps: [1, 1.25, 2],
  },
} as const;

/** On screens wider than this many rem, everything grows with the screen. See global.css. */
export const SCREEN_GROWTH = { from: 119, by: 0.84 } as const;

/** The films on the home page and behind the age question. */
export const FILM = {
  /** The camera leaves for the next scene when its words have risen to this share of the picture. */
  line: 0.67,
  /** How far, as a share of the picture, the words must go back down before the camera returns. */
  slack: 0.06,
  /** Top speed, for visitors who scroll past several scenes at once. */
  fastest: 3,
  /** A film may be this many seconds away from its stop without anybody seeing it. */
  exact: 0.05,
  /** A film and the first picture of its scene start to load when they are this many screens away. */
  ahead: 1.5,
  /** The longest wait for the first picture of a film, in milliseconds. */
  patience: 800,
  /** A film that takes more milliseconds than this to start, to find its place or to go on is given up. */
  start: 1500,
  /** A screen that somebody is looking at is drawn again within this many milliseconds. */
  gap: 100,
  /** The shutter takes about 1.6 seconds to roll up. After this many milliseconds we open anyway. */
  shutter: 3000,
} as const;

/** The bottle that fills up at the start of a visit. All in milliseconds. */
export const ARRIVAL = {
  /** Somebody who opens a page after a longer pause than this is on a new visit. */
  pause: 30 * 60 * 1000,
  /** The time the bottle needs to fill up. */
  least: 1300,
  /** The longest wait for letters and pictures. */
  most: 3500,
  /** The same as --slow in the design tokens. */
  fade: 600,
  /** If our scripts do not arrive at all, the picture goes away after this. */
  stuck: 7000,
} as const;

/** Sliding shelves: how close to the end counts as the end, and how far one press moves. */
export const SLIDER = { edge: 8, step: 0.8 } as const;

export const FINDER = { picks: 3, lowBudget: 100, middleBudget: 200 } as const;

/** What fits on an invitation, in letters. All of it travels in the link, so it has to stay short. */
export const INVITATION = {
  names: 60,
  place: 80,
  /** Lines in the programme, and the letters in each. */
  lines: 6,
  line: 40,
  /** The most chairs that one answer can ask for. */
  chairs: 10,
  /** How much longer than planned an envelope may take to open, in milliseconds. */
  patience: 600,
} as const;

/** Labels for souvenirs, in millimetres on a sheet of A4. */
export const LABELS = {
  sheet: { width: 210, height: 297 },
  /** Printers cannot reach the edge of the paper, and scissors need a gap between two labels. */
  edge: 10,
  gap: 2,
  shapes: {
    /** Fits on a bar of soap and on the wrapper of a chocolate. */
    sticker: { width: 80, height: 50 },
    /** Goes round a bottle that holds half a litre. */
    band: { width: 190, height: 44 },
  },
  /** Dots per millimetre, which makes 300 dots per inch: what printing shops ask for. */
  sharpness: 11.811,
  /** Letters in the message. */
  message: 40,
  /** The souvenir that stands on the shelf first. If it is sold out, the cheapest soap does. */
  suggest: 'lux-botanicals-soap',
} as const;

/** Party calculator. The defaults match the table in the blog post about wine for a party. */
export const PARTY = {
  glassesPerWineBottle: 5, // 150 ml from a 750 ml bottle
  measuresPerSpiritBottle: 25, // 30 ml from a 750 ml bottle
  spiritShare: 0.3,
  maxGuests: 2000,
  maxDrinksEach: 4,
  defaults: { guests: 50, drinkersPercent: 50, drinksEach: 2 },
  /** Numbers of guests in the ready-made table. */
  examples: [20, 50, 100, 200],
  /** The product that stands first in each place on the shelf. If it is sold out, the cheapest does. */
  suggest: {
    wine: 'casal-garcia-fruitzy',
    spirits: 'legend-premium-whisky',
    soft: 'malta-guinness',
    water: 'bel-aqua-mineral-water',
  },
  /** The slider on the home page, and how many bottles each crate drawn there stands for. */
  teaser: { min: 10, max: 200, step: 5 },
  crate: { wine: 12, soft: 24, water: 24 },
} as const;
