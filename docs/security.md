# Keeping the shop safe online

No site can be made completely safe, and anything public can be copied. The aim is to leave little to
attack, block what can be blocked, and make scams easy for customers to spot.

## Already in the site

- **Nothing to break into.** There is no login, database, payment page or form that sends to a server.
  Spam robots have nothing to fill in, and there are no customer records to steal.
- **Only our own scripts can run,** and the one with which Cloudflare counts visits. `public/_headers`
  tells browsers to refuse anything else, and to refuse showing our site inside another one. Tests open the
  site with these rules switched on.
- **No old prices.** Browsers keep a copy of two pages only, the ones for "no connection" and "something
  went wrong". Every other page always comes from the shop's site.
- **Nobody may train AI on this site.** `robots.txt` says so to everybody, in a shared form that Google
  and Microsoft follow from early 2027 and that OpenAI and Anthropic have announced too. Robots known for
  collecting training material, or for reselling other people's pages, are also told by name to stay out.
  One of the names is `Google-Extended`, which is what Google calls the use of a site for its AI. The names
  are in `src/constants/crawlers.ts`. Honest robots obey, and Cloudflare has to block the others.
- **Search robots may come in.** Customers find us through Google and Bing, and keeping AI training out
  does not change our place in their results. The AI answers that Google shows above its results belong to
  search, not to training, and they can link to the shop. To switch them off, use the setting for
  generative AI in Google Search Console
  ([Google](https://developers.google.com/search/docs/fundamentals/gen-ai-controls)).
- **Invitations are a poor tool for scammers.** Everybody can write one, and it opens at the address of the
  shop. So its words may not hold a web address or a phone number, and a link that breaks the rules shows
  nothing. This stops the usual tricks and not every one: somebody can still write a number in words. So the
  page also says that the host wrote the invitation and the shop only lends the page. What hosts type stays
  in their link and never reaches us, so there is nothing to steal here either.
- **A warning for customers.** The Visit page says that we never ask for a PIN, a code or card details.

## Switch on in Cloudflare

These need the shop's own domain. Menu names were read in Cloudflare's documentation on 30 December
2026 and may move.

| Setting                               | Where                           | Why                                        |
| ------------------------------------- | ------------------------------- | ------------------------------------------ |
| Bot fight mode                        | Security, Settings, Bot traffic | Slows down bad robots                      |
| AI Crawler and Agent access: Training | Security, Settings, Bot traffic | Set to Block. Leave Search on Allow        |
| Always Use HTTPS                      | SSL/TLS, Edge Certificates      | Nobody can read or change pages on the way |
| DNSSEC                                | DNS, Settings                   | Stops visitors being sent to a fake copy   |

Bot fight mode adds a small script of its own, which our security policy may refuse. After switching
it on, open the site and check that the list, the finder and the films on the home page still work.

Do not add any other tool that counts or follows visitors. The privacy page promises it, and
[decision 0008](decisions/0008-visits-are-counted-by-our-host.md) gives the reasons.

If the domain never sends email, add these DNS records so scammers cannot send mail in its name:

| Type | Name     | Value                 |
| ---- | -------- | --------------------- |
| TXT  | `@`      | `v=spf1 -all`         |
| TXT  | `_dmarc` | `v=DMARC1; p=reject;` |

## Protect the accounts

Most small businesses lose accounts, not websites. For Cloudflare, GitHub, the domain, Google and
Facebook:

- Use a different long password for each, kept in a password manager.
- Turn on two-step sign-in, with an authenticator app where offered.
- On WhatsApp turn on two-step verification and add a recovery email.
- Keep two trusted owners on each account, and remove people who leave.
- Turn on automatic renewal for the domain. An expired one can be bought by a scammer.
- Keep the repository on GitHub private. Everybody can read a public one, and so can robots that collect
  training material, whatever `robots.txt` says. Open Settings, General, Danger Zone, "Change repository
  visibility". Cloudflare can work with a private one too.

## Scams to expect at the shop

- **A fake payment message.** Check the money in your own wallet or bank app before handing over
  goods. Never trust a text or a screenshot.
- **Somebody asks for a PIN or a code.** No bank, network or Google employee needs it. Hang up.
- **"We will put you first on Google" or "your domain has expired".** Ignore it and check the real
  account yourself.
- **A page pretending to be the shop.** Search for the shop's name each month. Report copies to the
  platform, and tell customers which number is real.
- **An unusually large order, paid by somebody else, with a rider in a hurry.** Wait until the money
  is confirmed.
- **The wrong rider.** Ask for the rider's name and number plate before they come. Hand the order over
  only when both match.
