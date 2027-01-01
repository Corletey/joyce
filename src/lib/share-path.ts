import type { Product } from './catalogue.ts';

/** Where the pictures for shared links are. src/pages/share makes them. */
const sharePath = (...parts: string[]): string => `/share/${parts.join('/')}.jpg`;

/** The best known goods of the whole shop. */
export const shopPicture = sharePath('shop');
export const sectionPicture = (id: string): string => sharePath('shop', id);
/** What we have no photograph of shows the other goods of its section. */
export const productPicture = ({ id, data }: Product): string =>
  data.image ? sharePath('products', id) : sectionPicture(data.category.id);
export const scenePicture = (name: string): string => sharePath('scenes', name);
