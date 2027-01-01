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
2. In Cloudflare open "Workers & Pages", press "Create application", choose "GitHub" and pick this
   repository. If GitHub asks, give access to this repository only.
3. Fill in the form:

   | Setting        | Value                      |
   | -------------- | -------------------------- |
   | Name           | `joyces-choice`            |
   | Build command  | `npm run build:production` |
   | Deploy command | `npx wrangler deploy`      |

   The name must match `name` in `wrangler.jsonc`, or the build fails.

4. Add a build variable called `SITE_URL` with the full address of the site, such as
   `https://www.example.com`. Without a domain, use the free test address:
   `https://joyces-choice.<account>.workers.dev`. Cloudflare shows the middle part on the "Workers &
   Pages" page.
5. Press "Save and Deploy". If the form had no place for the variable, this first build stops, because
   search engines need the real address. Add it under Settings, Build, Build variables and secrets. Then
   open the build, press the three dots and choose "Retry build".
6. Wait. The first build makes about a thousand pictures, which takes several minutes. Later builds are
   much shorter as long as "Build cache" is enabled under Settings, Build.
7. Open the site on a phone and send a real test order.

The build also stops if the phone number in `src/constants/business.ts` is not valid, so nobody can
publish an order button that leads nowhere.

## The shop's own address

Test addresses ending in `workers.dev` are hidden from search engines on purpose, so the site cannot
appear on Google until it has its own domain.

1. Buy a domain and add it to the same Cloudflare account.
2. Open the Worker, then Settings, Domains & Routes, Add, Custom Domain, and type the address.
3. Set `SITE_URL` to that address and build again.
4. Follow [security.md](security.md), then [seo-and-google.md](seo-and-google.md).

## Every change after that

Open a pull request. With "Enable Preview Builds" switched on under Settings, Build, Branch control,
Cloudflare builds a test copy of each branch. It is hidden from search engines, but anyone with the link
can open it. Merging to `main` publishes the change. To undo one, roll back to an earlier version in the
Worker's deployments list, then fix the code.
