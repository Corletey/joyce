# Architecture

## The idea

A small shop needs a site that is quick on a phone, cheap to run and easy to hand over. So all pages
are built ahead of time from files in this repository. Nothing runs on a server, which leaves very
little to break, patch or pay for. See [decision 0001](decisions/0001-static-site-with-astro.md).

## Where things live

| Folder                  | What belongs there                                                        |
| ----------------------- | ------------------------------------------------------------------------- |
| `src/constants/`        | Fixed facts and limits: phone, hours, address. Import only from its index |
| `src/i18n/`             | Every word on screen, in English and French                               |
| `src/content/`          | Products, categories and blog posts. Data only, no code                   |
| `src/content.config.ts` | The rules that data must follow. The build stops if a file breaks them    |
| `src/assets/products/`  | Product photos, resized automatically during the build                    |
| `src/assets/clothes/`   | Three more pictures of each piece of clothing                             |
| `src/assets/scenes/`    | Still pictures of the shop, made in `studio/`                             |
| `src/assets/films/`     | The films that follow the scroll, made in `studio/`                       |
| `src/assets/letters/`   | The cedi sign of both fonts, in two tiny files                            |
| `src/lib/`              | Shop rules with no page code: prices, basket, search, hours. Easy to test |
| `src/scripts/`          | The small amount of code that runs in the browser                         |
| `src/components/`       | Reusable pieces of page, each with its own styles                         |
| `src/layouts/`          | The frame around every page, including search engine tags                 |
| `src/pages/`            | One file per address, built once for each language                        |
| `src/styles/tokens.css` | Every colour and size. Nothing else may contain a colour                  |
| `public/`               | Files copied as they are: icons, link preview image                       |
| `studio/`               | The 3D scenes behind the films and pictures. Not part of the website      |
| `tests/`                | `unit` for rules, `build` for finished pages, `e2e` for a real browser    |

Dependencies point one way: pages use components, components use `lib`, `lib` uses `i18n`, and all of them
use `constants`. Nothing in `lib` may import a component or a page.

## How an order works

1. "Add to list" saves the product id, option id and quantity in the visitor's browser.
   The party calculator and the page with the labels put many goods on the list at once. They send a
   message that `src/scripts/basket-panel.ts` listens for, so the list stays the only place that writes.
   Each line remembers how many of it came from which of the two. A new answer then replaces the old one
   from the same page, also in a later visit, and leaves alone what customers chose themselves.
2. Opening the list fetches `/catalogue.json` (`/fr/catalogue.json` in French), a small file of current
   names and prices. Anything no longer sold is taken off the list, and the visitor is told.
3. `src/lib/basket.ts` joins the two, and `src/lib/whatsapp.ts` writes the message. It is in English in
   both languages, because the shop works in English. Its words are in `src/i18n/shop-messages.ts`. The
   catalogue holds each name twice for the same reason: `name` is what the customer reads, and
   `shopName` is what the shop reads.
4. The button opens WhatsApp, or a text message, with the order typed. The customer presses send.

Prices are never saved in the browser, so an old list cannot show an old price. The price in a
message is typed text that a customer could edit, so the shop always confirms it.

## Planning an event

Three pages belong together: the number of bottles, the invitation and the labels for souvenirs. Tabs under
the name of the page lead from one to the next (`PlanTabs.astro`).

- **An invitation is written in its link,** after the # sign, and never reaches a server.
  [Decision 0007](decisions/0007-invitations-live-in-their-link.md) says why. `src/lib/invitation.ts` has all
  rules: what may stand in an invitation, and how it gets into the link and out again.
- The host writes it at `/invitation/`. The guests open a page of their own for every kind of event, such as
  `/invited/wedding/`. Both show the same card, `Invitation.astro`, and `src/scripts/invitation-card.ts`
  writes the words on it.
- **Every kind of event has a look of its own** in `src/styles/looks/`. `card.css` holds what they share.
  `src/scripts/lettering.ts` breaks names into lines and makes them as large as the card allows, with the
  rules in `src/lib/lettering.ts`. An envelope opens first, `Envelope.astro`, without any script. What the
  looks are made of and where it comes from is in [studio/invitations](../studio/invitations/README.md).
- The page for guests has a frame of its own, `GuestLayout.astro`, without the menu, the list and the
  question about age. [compliance.md](compliance.md) says why. What search engines and other apps need to
  know about a page is in `Head.astro`, which both frames use.
- The link to the labels, and the link to the same page in the other language, take the names along, again
  after the # sign. `src/scripts/take-along.ts` does this, and it keeps the names in the address of the page
  itself.
- **Labels are drawn on a canvas** by `src/scripts/label-art.ts`, with the colours from `tokens.css`. The
  same code draws the small preview and the sheet for the printer, which has 300 dots per inch.
  `src/lib/labels.ts` works out where each label goes on the sheet and puts the finished picture into a PDF.
- **Bottles and souvenirs share one kind of shelf,** `PlanShelf.astro` with `src/scripts/plan-shelf.ts`. Each
  of the two pages tells it how many of everything are needed.

## The films

The shop front, the bottles on the counter and the crates are 3D scenes, rendered in advance.
[Decision 0004](decisions/0004-films-made-in-advance.md) says why they are films, and
[decision 0005](decisions/0005-films-run-from-stop-to-stop.md) why the camera travels from stop to stop.
[studio/README.md](../studio/README.md) shows how to make them.

- `src/components/Film.astro` keeps the picture in place while panels of words scroll over it. Each panel
  belongs to one stop of the camera.
- `src/scripts/scroll-film.ts` watches which panel the visitor is reading and tells the camera to go
  there. The rule for "which panel" is in `src/lib/film.ts`.
- `src/scripts/film-player.ts` is the camera. At a stop it shows a sharp still picture. On the way to the
  next one it plays a video, or a second video that runs backwards.
- `src/assets/films/stops.json` says at which second each film reaches each stop. `studio/pack.mjs` writes
  it together with the films.
- `src/scripts/age-gate.ts` plays the shutter once, after the question about age.
- Every film and picture comes in a wide shape for computers and a tall one for phones.
- The shutter loads while the visitor reads the question about age. The other films wait for three things:
  a yes to that question, a page that is complete, and a visitor who is less than one and a half screens
  away. The videos that run backwards also wait until the camera has left its first stop.
- People who prefer less motion, save data or have a very slow connection never download a film. For them
  the still pictures fade into each other. The same happens when a film does not arrive, does not start
  within one and a half seconds, or is stopped by the phone. Some iPhones say that a film is ready and then
  never play it, so nothing on the page may wait for a film without a limit. After one film that does not
  play, the page cancels the others. An iPhone in low power mode refuses every film that was not started by a
  press, and its owner would pay for several megabytes of nothing.

## Before a page is ready, and when something fails

| Moment                               | What the visitor sees                                | Where                                     |
| ------------------------------------ | ---------------------------------------------------- | ----------------------------------------- |
| The first page of a visit is loading | The bottle in our name fills up, 1.3 to 3.5 seconds  | `Arrival.astro`, `first.js`, `arrival.ts` |
| A button is pressed too early        | It works as soon as our scripts have arrived         | `first.js`                                |
| One of our scripts fails             | A notice with the button "Load again" and our number | `Trouble.astro`, `first.js`               |
| The address does not exist           | An empty place on the shelf, and a search box        | `src/pages/404.astro`                     |
| There is no internet connection      | The closed shutter, with the phone number and hours  | `offline.astro`, `service-worker.js`      |
| The server fails                     | The closed shutter, and a bottle that fell over      | `error.astro`, `service-worker.js`        |

- `src/scripts/first.js` runs before anything is drawn, so it is plain JavaScript and very small. Whatever
  goes wrong elsewhere, it takes the arrival picture away after seven seconds.
- `src/scripts/service-worker.js` is a script that the browser keeps on the visitor's device. It stores
  the last two pages of the table and nothing else, so it can never show an old price.

## Speed

Many visitors use an ordinary phone on mobile data. For them every extra megabyte costs money, and a heavy
page is a slow one. This is what keeps the pages light:

- **Pictures have the size in which they are shown.** A bottle is tall and thin, so the height of its shelf
  decides how large it appears. `src/lib/pictures.ts` works out which files to make and which one a screen
  needs. It reads the height of the shelves from `SHELF_ROOM` in `src/constants/limits.ts`. When you change
  `--shelf-card` or `--shelf-product` in `tokens.css`, change it there as well.
- **The cedi sign has a file of its own.** In the fonts it sits among hundreds of rare letters, which every
  price would bring in. See [src/assets/letters](../src/assets/letters/README.md).
- **Pictures further down load when the visitor comes near.** We do not use `content-visibility`, which
  skips whole cards until then. It saved no time in Chrome on a slow phone, and in Safari the pictures of a
  shelf only started to load when the shelf was already on the screen.
- **Films come last,** as described above.
- **Pictures and films of the shop keep only the detail that people can see.** With the settings in
  `PHONE_QUALITY` (`src/lib/scenes.ts`) and `SHAPES` (`studio/pack.mjs`) the files became 30 to 45 percent
  lighter, and they look the same on a screen. After a change, compare the old and the new file at full
  size.

`tests/e2e/weight.spec.ts` fails when a page, or the first visit to the home page, becomes heavier than it
should be. To see how a page feels on a slow phone, build the site, run `npm run preview`, open it in Google
Chrome and start Lighthouse from the developer tools. On 1 January 2027, on a simulated phone with slow
mobile data, the home page scored between 87 and 92 out of 100 for speed, the shop 99 and the page of a
product 100. The same page can differ by several points from one run to the next, so measure more than once.

## Growing

| When                              | Do this                                                                                                                                                                       |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Up to about 300 products          | Nothing. Add files                                                                                                                                                            |
| More than about 300               | Split `/shop/` into pages with Astro's `paginate()`. Categories already split the load                                                                                        |
| More than about 1,000             | Replace the search in `shop-filter.ts` with [Pagefind](https://pagefind.app), which does not need every product on one page                                                   |
| Staff want to edit without GitHub | Add a content system. Load it in `src/content.config.ts`, move the product words out of `src/i18n/`, join them in `src/lib/catalogue.ts`, and update both files in `scripts/` |
| Online payment                    | Needs a server, a payment provider and a security review. Record the decision first                                                                                           |

These limits are estimates, not measurements. Check page weight before acting on them.

## Security

See [security.md](security.md) for robots, scams and account safety.

- `public/_headers` sends a policy that blocks any script not served from this site, except the one with
  which Cloudflare counts visits ([0008](decisions/0008-visits-are-counted-by-our-host.md)). This is why
  scripts must be files and never written inside a page. Tests check it.
- There are no secrets in this project. If one is ever needed, keep it in the host's settings.
- Values from data files are placed on the page as text, never as HTML.
