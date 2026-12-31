import { getCollection, type CollectionEntry } from 'astro:content';
import { categoryTexts, productNames, productTexts, type Language } from '@/i18n';

/** The only way pages read the catalogue: facts from src/content, joined to words from src/i18n. */
export async function getCategories(lang: Language) {
  return (await getCollection('categories'))
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ id, data }) => ({ id, data: { ...data, ...textFor(categoryTexts[lang], id) } }));
}
export type Category = Awaited<ReturnType<typeof getCategories>>[number];

/** Products on sale: photographed items first, then by name, so shelves never open on gaps. */
export async function getProducts(lang: Language, categoryId?: string) {
  const products = await getCollection(
    'products',
    ({ data }) => !categoryId || data.category.id === categoryId,
  );
  return products
    .sort(
      (a, b) =>
        Number(b.data.inStock) - Number(a.data.inStock) ||
        Number(Boolean(b.data.image)) - Number(Boolean(a.data.image)) ||
        a.data.name.localeCompare(b.data.name),
    )
    .map((product) => withText(product, lang));
}
export type Product = ReturnType<typeof withText>;

/**
 * Joins the facts about a product to its words in one language. `shopName` is the name in English,
 * for the messages that go to the shop.
 */
function withText({ id, data }: CollectionEntry<'products'>, lang: Language) {
  const { options: labels, pictures = {}, ...text } = textFor(productTexts[lang], id);
  const names = { name: productNames[lang][id] ?? data.name, shopName: data.name };
  const options = data.options.map((option) => ({ ...option, label: textFor(labels, option.id) }));
  const gallery = data.gallery.map((picture) => ({
    ...picture,
    alt: textFor(pictures, picture.id),
  }));
  return { id, data: { ...data, ...text, ...names, options, gallery } };
}

/** Stops the build when a word is missing, so a half translated product is never published. */
function textFor<T>(texts: Record<string, T>, id: string): T {
  const text = texts[id];
  if (!text) throw new Error(`No text for "${id}" in src/i18n. Run "npm run check:translations".`);
  return text;
}

export const productPath = (id: string): string => `/products/${id}/`;
export const categoryPath = (id: string): string => `/shop/${id}/`;
