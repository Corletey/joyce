/** Names under which the visitor's own browser remembers things. Changing one forgets the value. */
export const STORAGE = { adult: 'jc-adult', basket: 'jc-basket', visit: 'jc-visit' } as const;

/**
 * How a page asks the list to take in many goods at once. It is a message, because importing the script
 * of the list would cut it into two files, and every page would then wait for both.
 */
export const FILL_LIST = 'jc-fill-list';

/** Browsers need a literal colour here. A test checks it still matches the --awning token. */
export const THEME_COLOUR = '#cc3316';
