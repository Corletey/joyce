# Joyce's Choice website

The website of Joyce's Choice, a wine and spirits shop in Sissanso, Bomso, Kumasi, which also sells
kente, clothes and everyday goods. Visitors browse products and prices, build a list, and send it to the
shop as a WhatsApp or text message. People who plan an event can work out how many bottles they need, send
invitations, and print labels for their souvenirs. Every page is in English and French, and orders always
reach the shop in English. The site takes no payments and has no user accounts.

It is a static site: every page is built in advance as plain HTML, so there is no server or database
to run. It is made with [Astro](https://docs.astro.build), TypeScript and plain CSS.

## Start here

You need Node.js 22.23.4 or newer, and Google Chrome for the browser tests.

```sh
npm install
npm run dev        # http://localhost:4321, updates as you edit
```

Keep the project outside OneDrive, Dropbox and similar folders. They try to sync thousands of small
files, which makes installs and builds very slow and can break the tests.

## Everyday commands

| Command                             | What it does                                             |
| ----------------------------------- | -------------------------------------------------------- |
| `npm run dev`                       | Runs the site on your computer                           |
| `npm run build`                     | Builds the site into `dist/`                             |
| `npm test`                          | Tests the shop rules and every built page (build first)  |
| `npm run test:e2e`                  | Tests the site in a real browser (build first)           |
| `npm run test:iphone`               | Tests orders and invitations as on an iPhone, see below  |
| `npm run check`                     | Checks types                                             |
| `npm run lint` and `npm run format` | Find code problems, tidy the layout                      |
| `npm run check:translations`        | Fails if anything is missing in English or French        |
| `npm run check:launch`              | Lists missing prices, missing photos and launch blockers |

Every browser on an iPhone uses the engine of Safari. `npm run test:iphone` tests in that engine, and it needs
`npx playwright install webkit` once. GitHub does not run it, so run it yourself before you publish a large
change. Its version for Windows does not play our films. Look at those on a real iPhone.

## Common jobs

- Change a price, add a product or write a blog post: [docs/content-guide.md](docs/content-guide.md)
- Change the phone number, the hours or the days on which the shop is closed: `src/constants/business.ts`
- Change the address: the same file, then the words about the area in `src/i18n/`
- Change words on the page, in both languages: `src/i18n/en.ts` and `src/i18n/fr.ts`
- Change a colour or size: `src/styles/tokens.css`
- Change the 3D films and pictures of the shop: [studio/README.md](studio/README.md). You do not need this
  to run the site
- Put the site online: [docs/deployment.md](docs/deployment.md)
- Keep it safe from bots and scams: [docs/security.md](docs/security.md)
- Get found on Google and Google Maps: [docs/seo-and-google.md](docs/seo-and-google.md)
- Understand the code: [docs/architecture.md](docs/architecture.md)
- Rules for selling alcohol online: [docs/compliance.md](docs/compliance.md)

## Working on the code

Create a branch, open a pull request, and merge once CI (the automatic checks in
`.github/workflows/ci.yml`) passes. Do not commit to `main` directly. Note visible changes in
[CHANGELOG.md](CHANGELOG.md).
