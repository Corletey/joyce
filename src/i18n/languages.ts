export const LANGUAGES = ['en', 'fr'] as const;
export type Language = (typeof LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = 'en';

export function languageOf(pathname: string): Language {
  const first = pathname.split('/')[1];
  return LANGUAGES.find((lang) => lang === first) ?? DEFAULT_LANGUAGE;
}

/** English lives at the root and the other languages in a folder: /shop/ and /fr/shop/. */
export const localPath = (lang: Language, path: string): string =>
  lang === DEFAULT_LANGUAGE ? path : `/${lang}${path}`;

/** The address of a page without its language folder. */
export const plainPath = (pathname: string): string => {
  const lang = languageOf(pathname);
  return lang === DEFAULT_LANGUAGE ? pathname : pathname.slice(lang.length + 1);
};

/** Builds every page once for each language. Used by getStaticPaths. */
export const languagePaths = () =>
  LANGUAGES.map((lang) => ({
    params: { lang: lang === DEFAULT_LANGUAGE ? undefined : lang },
    props: { lang },
  }));
