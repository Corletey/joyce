# Deployment

The site is a folder of plain files, served by Cloudflare Workers. "Worker" is Cloudflare's name for
a project. Ours has no server code. Its settings are in `wrangler.jsonc` and the security headers are
in `public/_headers`.

## First time

1. Bring the finished work into `main`, because that is the branch Cloudflare publishes.
   - **The repository has no `main` yet:** on GitHub open the list of branches, press "New branch", type
     `main`, and choose the branch with the finished work as its source. Then open Settings, General,
     Default branch, and switch it to `main`.
   - **It has one already:** open "Pull requests" and press "New pull request". Keep `main` on the left,
     choose the branch with the finished work on the right, and press "Create pull request". When every
     check is green, press "Merge pull request".
2. In Cloudflare open "Workers & Pages" and look at "Your subdomain". It is part of the free address,
   `https://joyces-choice.<subdomain>.workers.dev`. If it shows a person's name, press "Change" and choose
   a word that suits the shop, such as the name of the city.
3. Press "Create application", choose "GitHub" and pick this repository. If GitHub asks, give access to
   this repository only.
4. Fill in the form. The last five boxes are under "Advanced settings".

   | Box                            | Value                        |
   | ------------------------------ | ---------------------------- |
   | Project name                   | `joyces-choice`              |
   | Build command                  | `npm run build:production`   |
   | Deploy command                 | `npx wrangler deploy`        |
   | Preview command                | `npx wrangler preview`       |
   | Enable Preview builds          | On                           |
   | Protect with Cloudflare Access | Off                          |
   | Path                           | `/`                          |
   | API token                      | Create new token             |
   | API token name                 | `joyces-choice-build`        |
   | Variable name                  | `SITE_URL`                   |
   | Variable value                 | The full address of the site |

   Why some of these matter:

   - The project name must match `name` in `wrangler.jsonc`, or the build fails.
   - Cloudflare Access is a sign-in page for visitors. With it on, customers could not see the shop.
   - `SITE_URL` is the free address from step 2, or later the shop's own. Search engines need it, so the
     build stops without it. It is not a secret, so leave "Encrypt" alone.

5. Press "Deploy" and wait. The first build makes about a thousand pictures, which can take more
   than ten minutes. Cloudflare stops a build after 20.
6. Enable "Build cache" under Settings, Build. Finished pictures are then kept, and later builds are much
   shorter.
7. Open the site on a phone and send a real test order.

If a build fails, open it and read its last lines. Correct the cause, press the three dots next to the
build and choose "Retry build". The variable can be changed under Settings, Build, Build variables and
secrets.

The build also stops if the phone number in `src/constants/business.ts` is not valid, so nobody can
publish an order button that leads nowhere.

## The shop's own address

The free address works, and Google can show it. A domain of its own costs money every year, but it is
shorter, customers trust it more, and the settings in [security.md](security.md) need it.

1. Buy a domain and add it to the same Cloudflare account.
2. Open the Worker, then Settings, Domains & Routes, Add, Custom Domain, and type the address.
3. Set `SITE_URL` to that address and build again. Every page then tells search engines that this is the
   right address. Keep the free one switched on for some months, because old links lead to it.
4. Follow [security.md](security.md), then [seo-and-google.md](seo-and-google.md).

## Every change after that

Open a pull request. With "Enable Preview Builds" switched on under Settings, Build, Branch control,
Cloudflare builds a test copy of each branch. It is hidden from search engines, but anyone with the link
can open it. Merging to `main` publishes the change. To undo one, roll back to an earlier version in the
Worker's deployments list, then fix the code.

The free plan does one build at a time and gives 3,000 minutes of building a month. Put small changes
together in one push.
