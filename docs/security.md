# Keeping the shop safe online

No site can be made completely safe, and anything public can be copied. The aim is to leave little to
attack, block what can be blocked, and make scams easy for customers to spot.

## Already in the site

- **Nothing to break into.** There is no login, database, payment page or form that sends to a server.
  Spam robots have nothing to fill in, and there are no customer records to steal.
- **Only our own scripts can run.** `public/_headers` tells browsers to refuse anything else, and to
  refuse showing our site inside another one. A test opens the site with these rules switched on.
- **No old prices.** Browsers keep a copy of two pages only, the ones for "no connection" and "something
  went wrong". Every other page always comes from the shop's site.
- **Robots that copy sites are told to stay out.** The list is in `src/constants/crawlers.ts`.
  Honest robots obey it. Cloudflare has to block the others. The robots that put us in Google and Bing
  are not on it. `Google-Extended` is, because it covers AI training and not search.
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

Leave Cloudflare Web Analytics off. The privacy page promises that nobody is counted or followed, and our
security policy would block its script anyway.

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
