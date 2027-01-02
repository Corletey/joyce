# Deployment

The site is a folder of plain files. Cloudflare Pages builds it from GitHub and shows it, free of charge, at
`https://joyces-choice.pages.dev`. [Decision 0006](decisions/0006-an-address-with-only-the-shops-name.md)
says why it is Pages. The security headers are in `public/_headers`.

## First time

1. Bring the finished work into `main`, because that is the branch Cloudflare publishes. On GitHub open
   "Pull requests" and press "New pull request". Keep `main` on the left, choose the branch with the
   finished work on the right, and press "Create pull request". When every check is green, press "Merge pull
   request".
2. In Cloudflare open "Workers & Pages" and press "Create application". Leave the large buttons alone: they
   belong to another service, whose address would contain a name for the whole account. At the bottom,
   after "Need to use the legacy Pages workflow?", press "Continue to Pages".
3. Press "Import an existing Git repository", choose "GitHub", pick this repository and press "Begin
   setup". If GitHub asks, give access to this repository only.
4. Fill in the form.

   | Box                    | Value                      |
   | ---------------------- | -------------------------- |
   | Project name           | `joyces-choice`            |
   | Production branch      | `main`                     |
   | Framework preset       | Astro                      |
   | Build command          | `npm run build:production` |
   | Build output directory | `dist`                     |

   What to know about them:

   - The project name becomes the address. It cannot be changed later. A project with a wrong name has to
     be deleted and made again. If somebody else has the name already, Cloudflare adds a few characters to
     it, and the site works there too.
   - The preset fills in the two boxes below it. Change the build command to the one in this table, because
     ours also checks the translations and the phone number.
   - Leave everything else as it is. No password, token or variable is needed. Cloudflare tells the build
     its address, and `src/lib/site-address.ts` reads it.

5. Press "Save and Deploy" and wait. The first build makes about a thousand pictures, which takes several
   minutes. Cloudflare stops a build after 20.
6. Press "Continue to project" and open the address. A new one can need a few minutes before every phone
   finds it.
7. Enable "Build cache" under Settings, Build. Finished pictures are then kept, and later builds are much
   shorter.
8. Open the site on a phone and send a real test order.

If a build fails, open it and read its last lines. Correct the cause, press the three dots next to the
build and choose to try it again.

The build also stops if the phone number in `src/constants/business.ts` is not valid, so nobody can
publish an order button that leads nowhere.

## The shop's own address

The free address works, and Google can show it. A domain of its own costs money every year, but it is
shorter, customers trust it more, and the settings in [security.md](security.md) need it.

1. Buy a domain and add it to the same Cloudflare account.
2. Open the project, then "Custom domains", "Set up a custom domain", and type the address.
3. Under Settings, "Variables and Secrets", press "Add". The name is `SITE_URL`, and the value is the full
   address, starting with `https://`. It is not a secret. It counts from the next build, so let the newest
   build run again. Every page then tells search engines that this is the right address. Write the same
   address in `.github/workflows/announce.yml`, which tells Bing about changes.
4. Keep the free address switched on, because old links lead to it. Cloudflare describes
   [how to send its visitors to the new one](https://developers.cloudflare.com/pages/how-to/redirect-to-custom-domain/).
5. Follow [security.md](security.md), then [seo-and-google.md](seo-and-google.md).

## Every change after that

Open a pull request. Cloudflare builds a test copy of each branch and shows its link in the pull request. It
is hidden from search engines, but anyone with the link can open it. Merging to `main` publishes the change.

To undo one, open the project and then "Deployments". Press the three dots next to an earlier version and
choose "Rollback to this deployment". Then correct the code.

The free plan does one build at a time and 500 builds a month. Put small changes together in one push.
