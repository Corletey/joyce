/** The tastes a product can be tagged with. The drink finder asks about these. */
export const TASTES = ['sweet', 'dry', 'rich', 'fresh', 'bitter', 'alcohol-free'] as const;
export type Taste = (typeof TASTES)[number];
