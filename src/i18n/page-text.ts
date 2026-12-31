import { en } from './en.ts';
import { fr } from './fr.ts';
import { DEFAULT_LANGUAGE, LANGUAGES } from './languages.ts';

/**
 * The language the page was written in, not the one in its address: the "not found" page is in English
 * even when somebody mistypes a French address.
 */
export const pageLanguage =
  LANGUAGES.find((lang) => document.documentElement.lang.startsWith(lang)) ?? DEFAULT_LANGUAGE;

/**
 * Words for scripts in the browser. Kept apart from index.ts so that visitors do not download
 * the text of every product in both languages.
 */
export const pageText = { en, fr }[pageLanguage];
