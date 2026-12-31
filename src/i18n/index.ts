import { categories as categoriesEn } from './categories.en.ts';
import { categories as categoriesFr } from './categories.fr.ts';
import { en } from './en.ts';
import { fr } from './fr.ts';
import { languageOf, localPath, type Language } from './languages.ts';
import { names as namesFr } from './names.fr.ts';
import { products as productsEn } from './products.en.ts';
import { products as productsFr } from './products.fr.ts';

export * from './languages.ts';
export { shopMessages } from './shop-messages.ts';
export type { Text } from './en.ts';
export type { ProductText } from './products.en.ts';

/** Words for the page itself, for shop sections and for products. */
export const texts = { en, fr };
export const categoryTexts = { en: categoriesEn, fr: categoriesFr };
export const productTexts = { en: productsEn, fr: productsFr };
/** Only where a language says it differently. The English name is with the facts of the product. */
export const productNames: Record<Language, Record<string, string>> = { en: {}, fr: namesFr };

/** What a component needs to speak the language of the page it is on. */
export function useLanguage(url: URL) {
  const lang = languageOf(url.pathname);
  return { lang, t: texts[lang], link: (path: string) => localPath(lang, path) };
}
