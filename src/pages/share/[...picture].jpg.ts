import type { APIRoute } from 'astro';
import { DEFAULT_LANGUAGE } from '@/i18n';
import { getCategories, getProducts, type Product } from '@/lib/catalogue';
import { productPicture, sectionPicture, shopPicture, scenePicture } from '@/lib/share-path';
import { drawPrints, drawScene, drawWindow } from '@/lib/share-picture';

/** The scenes that stand for a page or a blog post. */
const SCENES = [
  'inside',
  'open',
  'home',
  'party',
  'dinner',
  'wedding',
  'gift',
  'cloth',
  'chocolate',
  'souvenirs',
];

const file = (folder: string, name: string) => `src/assets/${folder}/${name}.webp`;
const inWindow = (products: Product[]) =>
  drawWindow(
    products.flatMap(({ id, data }) =>
      data.image ? [{ file: file('products', id), kind: data.image.kind }] : [],
    ),
  );

export async function getStaticPaths() {
  const products = await getProducts(DEFAULT_LANGUAGE);
  const pictures: [address: string, draw: () => Promise<Buffer>][] = [
    [shopPicture, () => inWindow(products.filter(({ data }) => data.featured))],
    ...(await getCategories(DEFAULT_LANGUAGE)).map(({ id }): (typeof pictures)[number] => [
      sectionPicture(id),
      () => inWindow(products.filter(({ data }) => data.category.id === id)),
    ]),
    ...products
      .filter(({ data }) => data.image)
      .map((product): (typeof pictures)[number] => {
        const { id, data } = product;
        const clothes = data.gallery.map((picture) => file('clothes', `${id}-${picture.id}`));
        return [
          productPicture(product),
          () => (clothes.length > 0 ? drawPrints(clothes) : inWindow([product])),
        ];
      }),
    ...SCENES.map((name): (typeof pictures)[number] => [scenePicture(name), () => drawScene(name)]),
  ];
  return pictures.map(([address, draw]) => ({
    params: { picture: address.replace(/^\/share\/|\.jpg$/g, '') },
    props: { draw },
  }));
}

export const GET: APIRoute<{ draw: () => Promise<Buffer> }> = async ({ props }) =>
  new Response(new Uint8Array(await props.draw()), { headers: { 'Content-Type': 'image/jpeg' } });
