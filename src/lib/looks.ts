import garamond from '@fontsource/eb-garamond/files/eb-garamond-latin-500-normal.woff2?url';
import garamondSlanted from '@fontsource/eb-garamond/files/eb-garamond-latin-500-italic.woff2?url';
import notoSmall from '@fontsource/noto-serif-display/files/noto-serif-display-latin-600-normal.woff2?url';
import notoLarge from '@fontsource/noto-serif-display/files/noto-serif-display-latin-700-normal.woff2?url';
import bonaSmall from '@fontsource/bona-nova-sc/files/bona-nova-sc-latin-400-normal.woff2?url';
import bonaLarge from '@fontsource/bona-nova-sc/files/bona-nova-sc-latin-700-normal.woff2?url';
import londrinaSmall from '@fontsource/londrina-solid/files/londrina-solid-latin-400-normal.woff2?url';
import londrinaLarge from '@fontsource/londrina-solid/files/londrina-solid-latin-900-normal.woff2?url';
import shrikhand from '@fontsource/shrikhand/files/shrikhand-latin-400-normal.woff2?url';
import anton from '@fontsource/anton/files/anton-latin-400-normal.woff2?url';
import adinkra from '../assets/invitations/adinkra.webp?url';
import flowers from '../assets/invitations/garden-top.webp?url';
import kente from '../assets/invitations/kente.webp?url';
import type { EventKind } from './invitation';

/**
 * What a guest sees first: the letters of the card, and the paper or cloth inside the flap of the
 * envelope. A browser would otherwise learn about these files only when it has read the styles.
 */
export const FIRST_FILES: Record<EventKind, { letters: string[]; pictures?: string[] }> = {
  wedding: { letters: [garamondSlanted, garamond], pictures: [flowers] },
  engagement: { letters: [notoLarge, notoSmall], pictures: [kente] },
  outdooring: { letters: [londrinaLarge, londrinaSmall] },
  birthday: { letters: [shrikhand] },
  funeral: { letters: [bonaLarge, bonaSmall], pictures: [adinkra] },
  party: { letters: [anton] },
};
