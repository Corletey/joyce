import type { APIRoute } from 'astro';
import { DEFAULT_LANGUAGE, languagePaths, productTexts, type Language } from '@/i18n';
import type { CatalogueItem } from '@/lib/basket';
import { getProducts } from '@/lib/catalogue';

export const getStaticPaths = languagePaths;

/** Small price list the basket reads. Built once with the site; there is no server. */
export const GET: APIRoute<{ lang: Language }> = async ({ props }) => {
  const items: CatalogueItem[] = (await getProducts(props.lang))
    .filter(({ data }) => data.inStock)
    .map(({ id, data }) => {
      const forShop = productTexts[DEFAULT_LANGUAGE][id]!.options;
      const options = data.options.map(({ id: size, label, price }) => ({
        id: size,
        label,
        shopLabel: forShop[size]!,
        price,
      }));
      return { id, name: data.name, shopName: data.shopName, options };
    });
  return Response.json(items);
};
