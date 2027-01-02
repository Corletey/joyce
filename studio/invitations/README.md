# The six invitations

Every kind of event has a look of its own. A card is an ordinary web page, not a picture: names of any
length fit, a phone can read them aloud, and nothing has to be drawn for each guest. The styles are in
`src/styles/looks/`, one file for each look, with all colours and letters in `tokens.css`.

The scripts in this folder make only what styles cannot draw: cloth, cut paper, flowers and worn ink. Like
everything in the studio, they are needed only to change something. The finished pictures are in
`src/assets/invitations/`.

| File           | What it makes                                                                      |
| -------------- | ---------------------------------------------------------------------------------- |
| `garden.mjs`   | The flowers of the wedding                                                         |
| `kente.mjs`    | The cloth of the engagement, woven thread by thread                                |
| `sunrise.mjs`  | The morning of the outdooring, cut out of paper                                    |
| `worn.mjs`     | The scuffs on the birthday sleeve, and the holes in the ink of the party poster    |
| `adinkra.mjs`  | The stamped cloth of the funeral                                                   |
| `pictures.mjs` | Pictures of the finished cards: to choose from, and for WhatsApp to show by a link |
| `tools.mjs`    | What the others share                                                              |

## What each look is made of

| Event      | The idea                                                                             | Letters                      |
| ---------- | ------------------------------------------------------------------------------------ | ---------------------------- |
| Wedding    | A botanical print: flamboyant and cocoa, which grow here, torch ginger, crape myrtle | EB Garamond, slanted         |
| Engagement | A card with gold edges on kente. One strip has its blocks where the other is plain   | Noto Serif Display           |
| Outdooring | The first sunrise of a child, in layers of paper. The name stands in the sun         | Londrina Solid               |
| Birthday   | The sleeve of a highlife record. The day stands on the label                         | Shrikhand                    |
| Funeral    | A black band across adinkra, with the bright stitches of a mourning cloth            | Bona Nova SC, small capitals |
| Party      | A poster from a press with wooden letters, in two inks that run together             | Anton, every line full width |

The envelope and its wax seal are styles too: `src/components/Envelope.astro`.

## Where things come from

- **Flowers.** Plates from "Fleurs, fruits et feuillages choisis de l'île de Java" by Berthe Hoola van
  Nooten, first printed in 1863. She died in 1892, so they belong to everybody. The
  [Internet Archive](https://archive.org/details/mobot31753000666211) has the scans.
- **Letters.** All typefaces have the SIL Open Font License, which allows their use on any site. They come
  with the packages under `@fontsource` and are served from our own address.
- **Kente, paper, adinkra and ink** are our own drawings. No pattern was copied from a weaver or a shop.
- **Symbols.** Adinkra is the cloth of mourning, and four symbols that fit a farewell are stamped on it:
  - [Owuo atwedee](https://adinkrasymbols.org/symbols/owuo-atwedee/), the ladder of death, which everybody
    has to climb one day.
  - [Dwennimmen](https://adinkrasymbols.org/symbols/dwennimmen/), the horns of a ram: strength and humility.
  - [Nyame dua](https://en.wikipedia.org/wiki/Adinkra_symbols), an altar to God.
  - [Adinkrahene](https://www.open.edu/openlearn/history-the-arts/visual-art/textiles-ghana/content-section-4.4),
    the king of the symbols. It is also the seal in the wax.

## Changing something

- **A colour or a typeface:** `src/styles/looks/tokens.css`. Then take the pictures again, as below, or the
  small cards on the page of the hosts no longer look like the real ones.
- **Long names** get smaller by themselves: `src/scripts/lettering.ts`. A test tries names that are hard to
  fit, and another one measures how well all words can be read.
- **Letters of Twi, Ga and Ewe.** Londrina Solid and Shrikhand have no ɛ, ɔ and ŋ. Those of Anton stand in,
  see `letters.css`. Look at a name such as "Nyamekyɛ" before you choose another typeface.

To take the pictures again, build the site, and run this while `npm run preview` is running in a second
window. It takes about half a minute.

```sh
node studio/invitations/pictures.mjs http://localhost:4321
```
