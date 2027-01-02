# Content guide

You can do this on github.com. Use the pencil icon to change a file, and "Add file", "Upload files" for a
photo. When you save, choose "Create a new branch for this commit and start a pull request". A pull
request is a proposed change that is checked before it goes live. Wait for the green tick, then press
"Merge". A red cross means that something is wrong: open it to see which file. Do not merge until it is
green.

The commands that start with `npm` are for people with the project on their computer. The pull request
runs the same checks.

## Change a price

Open the product's file in `src/content/products/` and change `price`:

```json
{ "id": "bottle", "price": 180 }
```

- Prices are in cedis, without quotes or a currency sign.
- Use `null` when you do not know the price. The site then says "Ask price". Never use 0.
- A pack has a price of its own. We worked most of them out as the price of one times the number in the
  pack, so change them when the shop charges less for a full pack.

When you have compared all prices with the shop, set `pricesChecked` in `src/constants/business.ts` to that
day. The price list, the sections and some blog posts show it, and search engines come back sooner.

`npm run check:launch` lists every price and photo still missing.

## Add a product

1. Copy a similar file in `src/content/products/`. The file name becomes the web address, so use
   lowercase words with hyphens: `four-special-red-wine.json`.
2. Fill it in. `category` must be an `id` from `src/content/categories.json`. Leave out `brand` when the
   goods carry none, such as cloth.
3. Give each size, pack or flavour its own entry in `options`, each with a different `id`.
4. Add the words under the same product id in `src/i18n/products.en.ts` and `src/i18n/products.fr.ts`:
   a `summary` that says what it is in one short line, how it tastes, how to serve it, and a name for each
   size. "How we write", at the end of this page, has a few rules.
5. Is the English name made of ordinary words, such as "Pink Balloon Kaftan"? Then add its French name to
   `src/i18n/names.fr.ts`. French visitors read that one, and the shop still gets the English one.
6. Run `npm run check:translations`. It lists anything you missed.
7. Add a photo (below), or leave `image` out and a neat placeholder is drawn.

Do not rename a file that is already online: links and Google results would break.

Four switches decide where a product appears:

| Setting    | When it is `true`                                                            |
| ---------- | ---------------------------------------------------------------------------- |
| `inStock`  | Customers can add it to their list                                           |
| `featured` | It stands on the first shelf of the home page, "Popular"                     |
| `isNew`    | It stands on the shelf "New in". Change it back to `false` after a few weeks |
| `souvenir` | Hosts can choose it on the page "Labels for your souvenirs", see below       |

## Packs, and the party calculator

The page "How many bottles do I need?" counts the bottles for a party, lets the visitor choose each kind,
and puts them on the list. It offers every wine, whisky, spirit, soft drink and water in stock that has a
price, so most new drinks appear there by themselves. Three things decide the rest:

- A pack says what is in it, so that the calculator can count in packs. Here it holds 12 of the size
  whose `id` is `bottle-330-ml`:

  ```json
  { "id": "pack-of-12", "price": 144, "pack": { "of": "bottle-330-ml", "count": 12 } }
  ```

- The calculator counts ordinary bottles. Add `"forParty": false` to a size that is much smaller or larger,
  such as a 200 ml whisky, or that nobody serves to a crowd.
- The product that stands first in each place is under `suggest` in `src/constants/limits.ts`. If it is sold
  out, the cheapest one takes its place.

## Invitations and souvenirs

- **Goods for souvenirs.** Add `"souvenir": true` to a small thing that hosts give to their guests. The page
  has a place for soap, one for chocolate and biscuits, and one for water.
- **Another kind of event,** such as a graduation. Add its name at the end of `EVENT_KINDS` in
  `src/lib/invitation.ts`. Only there: every link holds a place in that list, and links that people have
  already sent would change their meaning. Then add its words under `kinds` in both languages. It also needs
  a look: colours and letters in `src/styles/looks/tokens.css`, a style file beside the others there, a
  seal in `src/components/Envelope.astro`, its first files in `src/lib/looks.ts`, and its pictures, as
  [studio/invitations](../studio/invitations/README.md) explains. `npm run check` and the build point out most of what is missing.
- **The size of the labels** is under `LABELS` in `src/constants/limits.ts`, in millimetres. After a change
  print one sheet and try it on a real bar of soap.

## Sold out, or no longer sold

- Sold out for now: set `"inStock": false`. The page stays, without the button.
- Gone for good: delete the file, its photo (clothes have three more in `src/assets/clothes/`), its words
  and names in `src/i18n/`, its entry in `docs/image-sources.json`, and any mention in
  `src/content/posts/` or under `suggest` in `src/constants/limits.ts`. The checks name whatever you
  forget.

## Closed on a holiday

Open `src/constants/business.ts`, find `closedOn` and add the day, with the year first:

```ts
closedOn: ['2027-03-06', '2027-12-25'],
```

The site then says that the shop is closed on that day and when it opens again, and customers cannot choose
the day to collect an order. Old dates do no harm. Add the same day under "Special hours" in the Google
Business Profile, because Google Maps shows those.

## The neighbours change

Customers find the shop by its neighbour and by the hotel close to it. Both names stand at the top of
`src/i18n/en.ts` and `src/i18n/fr.ts`, as `neighbour` and `landmark`. Every sentence that uses them
changes with them. The hotel is also drawn on the map, in `src/components/MapSketch.astro`.

## Add a photo

Save it in `src/assets/products/` with the same name as the product, then add:

```json
"image": { "src": "../../assets/products/four-special-red-wine.webp", "kind": "cutout" }
```

- `cutout` is for a product on a pure white or transparent background. White disappears into the shelf.
- `photo` is for an ordinary photograph.
- `hanging` is for clothes, cut out so that nothing is behind them. They hang from a peg on the shelf.
- About 1,000 pixels tall is plenty. Smaller versions are made for you.
- Record where it came from in `docs/image-sources.json`. A test fails if you forget.
- Some free licences, such as CC BY, say that the page must name the photographer. Add a `credit` to the
  image, as in `black-bruin-energy-drink.json`, and the page shows it.

Your own photos are the best choice: they show the real bottle and belong to the shop. Stand the
bottle in front of a white sheet of paper near a window, and hold the phone level with the label.

## Clothes and cloth

Clothes need a few things more, because people buy them with their eyes:

- `gallery` in the product's file holds three pictures: the whole piece and two details. They stand
  upright, four wide to five high, such as 1,080 by 1,350 pixels, and live in `src/assets/clothes/`. Say
  what each one shows in `pictures`, in both languages, for people who cannot see them.
- `features` lists what you can check on the piece itself: the buttons, the lining, the words on the
  label. `wear` says what it goes with. Write only what you know.
- Nobody may be recognised in a picture unless they agreed to it.
- Each size gets its own entry in `options`. While a size is not known, the site says "Size: ask us".
- **Do not list goods that carry a famous name or mark unless they come from its owner.** See
  [compliance.md](compliance.md).

Our kente is woven by craftsmen in Morso, and each piece says so. Change that line for cloth that comes
from somewhere else.

## Write a blog post

Copy a file in `src/content/posts/en/`, and write the same post in `src/content/posts/fr/` with the
same file name. Then:

- Answer the question in the first two sentences. Details come after.
- List the products to show in `products`. Do not type prices in the text, because they go stale.
- Is the question a price? Then write the first sentence in `prices`. `{from}` and `{to}` become the lowest
  and the highest price of the day, and a table of the products follows.
- Choose the picture with `scene`. The last three show our own goods: `cloth`, `chocolate`, `souvenirs`.
- Give sources for facts.
- Set `updated` when you change something that matters. The post about 14 February names the day of the week,
  so change it each January.
- Read [compliance.md](compliance.md) first. No health benefits, and nothing that links alcohol to
  success, sport or driving.

## How we write

People read the site on a phone, and most of them want a price. Words that stand in the way of it have to
be worth reading.

- Say what a thing is and how it tastes, then stop. One short sentence is often enough.
- Write what you would say across the counter. Leave out what the picture already shows.
- No slogans and no praise such as "the perfect choice" or "unforgettable". Name something you know
  instead: dry, sweet, woven in Morso.
- Blog posts may be longer, because people open them with a question. Answer it in the first lines.
- Never type a price into a text. It is soon wrong, and the price from the product's file is not.
- Read the sentence aloud. If nobody would say it, it has to go.
