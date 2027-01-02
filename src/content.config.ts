import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection, reference } from 'astro:content';
import { TASTES } from './lib/tastes';

/** Shop sections. Their titles and descriptions are in src/i18n/categories.*.ts. */
const categories = defineCollection({
  loader: file('src/content/categories.json'),
  schema: z.strictObject({
    id: z.string(),
    /** Position on the site. */
    order: z.number().int(),
    /** Pages for alcoholic categories carry the health warnings next to the product. */
    alcoholic: z.boolean(),
  }),
});

/**
 * Facts about each product, one JSON file each. The file name is the web address, so do not rename
 * published files. The words that sell it are in src/i18n/products.*.ts under the same id.
 */
const products = defineCollection({
  loader: glob({ base: 'src/content/products', pattern: '*.json' }),
  schema: ({ image }) =>
    z.strictObject({
      name: z.string().min(2),
      /** Leave out when the goods carry no brand, such as cloth. */
      brand: z.string().min(1).optional(),
      category: reference('categories'),
      /** Sizes, packs or flavours. Every product has at least one. */
      options: z
        .array(
          z.strictObject({
            id: z.string().regex(/^[a-z0-9-]+$/),
            /** Price in cedis. Use null, never 0, while the price is not known. */
            price: z.number().positive().nullable(),
            /** Only for packs: which of the other sizes is in it, and how many of them. */
            pack: z.strictObject({ of: z.string(), count: z.number().int().min(2) }).optional(),
            /**
             * The party calculator counts ordinary bottles. Set this to false for a size that is much
             * smaller or larger, or that nobody serves to a crowd.
             */
            forParty: z.boolean().default(true),
          }),
        )
        .min(1)
        .refine((o) => new Set(o.map((x) => x.id)).size === o.length, 'Option ids must be unique')
        .refine(
          (o) => o.every(({ pack }) => !pack || o.some((x) => x.id === pack.of && !x.pack)),
          'A pack must name another size of the same product',
        ),
      /** Leave out when there is no correct photo: the site then draws a labelled placeholder. */
      image: z
        .strictObject({
          src: image(),
          /**
           * cutout: product on white. photo: ordinary photograph with a background.
           * hanging: clothes on a hanger, with nothing behind them.
           */
          kind: z.enum(['cutout', 'photo', 'hanging']),
          /** Only for photos whose licence says that the page must name the maker. */
          credit: z
            .strictObject({
              name: z.string(),
              source: z.url(),
              licence: z.string(),
              licenceUrl: z.url(),
            })
            .optional(),
        })
        .optional(),
      /**
       * For goods that people want to see close, such as clothes: the whole of it first, then two
       * details. All three are upright, 4 wide and 5 high. What they show is in the words.
       */
      gallery: z
        .array(z.strictObject({ id: z.string().regex(/^[a-z0-9-]+$/), src: image() }))
        .refine((pictures) => [0, 3].includes(pictures.length), 'A gallery has three pictures')
        .default([]),
      /** Used by the drink finder. Leave out for anything that is not a drink. */
      tastes: z.array(z.enum(TASTES)).default([]),
      /** Small things that hosts give to their guests. They stand on the shelf of the labels page. */
      souvenir: z.boolean().default(false),
      inStock: z.boolean(),
      /** Shown under "Popular" on the home page. */
      featured: z.boolean(),
      /** Shown under "New in" on the home page. Take it out once the goods are no longer new. */
      isNew: z.boolean().default(false),
    }),
});

/** Blog posts in Markdown, in a folder for each language. The file name is the web address. */
const posts = defineCollection({
  loader: glob({ base: 'src/content/posts', pattern: '{en,fr}/*.md' }),
  schema: z.strictObject({
    title: z.string(),
    /** Shorter title for search results. The shop name is added after it. */
    seoTitle: z.string().max(60),
    description: z.string().min(70).max(160),
    /** The picture that goes with the post, from src/assets/scenes. */
    scene: z.enum([
      'inside',
      'home',
      'party',
      'dinner',
      'wedding',
      'gift',
      'cloth',
      'chocolate',
      'souvenirs',
    ]),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /**
     * For a question such as "How much is kente?": the answer in one sentence, with a table of the products
     * under it. {from} and {to} become the lowest and the highest price of the day.
     */
    prices: z.string().optional(),
    /** Products shown under the post, with live prices. Never type prices in the text. */
    products: z.array(reference('products')).min(1),
    /** Where the facts came from. */
    sources: z.array(z.strictObject({ title: z.string(), url: z.url() })).default([]),
  }),
});

export const collections = { categories, posts, products };
