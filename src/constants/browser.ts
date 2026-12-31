/** Names under which the visitor's own browser remembers things. Changing one forgets the value. */
export const STORAGE = { adult: 'jc-adult', basket: 'jc-basket', visit: 'jc-visit' } as const;

/** Browsers need a literal colour here. A test checks it still matches the --awning token. */
export const THEME_COLOUR = '#cc3316';
