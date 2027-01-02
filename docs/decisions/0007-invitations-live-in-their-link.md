# 0007: Invitations live in their link

- Status: accepted
- Date: 1 January 2027

## Why a decision was needed

Somebody who plans a wedding, a funeral or a party can make an invitation on the site and send it to the
guests. Names, a day, a place and perhaps a phone number have to get from the host to the guests. The usual
way is a database: the site saves the invitation, and the link only holds its number. But our site has no
server ([0001](0001-static-site-with-astro.md)). And whoever keeps such details has duties under the Data
Protection Act, 2012 (Act 843), also towards guests who never were customers of the shop.

## Decision

Write the whole invitation into its link, after the # sign. Browsers keep that part of an address to
themselves and never send it to a server. The page for guests reads it and writes it on the sign.

The answer of a guest is a WhatsApp message to the host. It does not pass through the shop either.

In the same way, the labels for the souvenirs are drawn in the browser of the host and saved there as a
PDF.

## Other options

- **A database.** Hosts could change an invitation after sending it, and would find all answers in one
  place. In return the shop would have to protect the names of strangers, delete them in time and answer
  questions about them. It would also be the first part of the site that somebody could break into.
- **The part of a link after a question mark.** Browsers send that part to the server, and it would stand in
  the records of our host.
- **A picture instead of a page.** Easy to send, but nobody can answer it, open the map from it or have it
  read aloud.
- **A ready-made library for the PDF.** It can do far more than we need, and it would be the largest script
  on the site. Our file holds one picture, and about fifty lines are enough for that.

## What follows

- Nobody can change an invitation that is on its way. The host makes a new one, and the page says so.
- Everybody who has the link can read it. The page says that too, next to the question for the number.
- The links are long: about 250 letters for an ordinary wedding, and up to about 850 when every field is
  full.
- **Links that people have already sent must keep working.** So the order of the facts in a link stays as it
  is, and new kinds of event go at the end of `EVENT_KINDS`. If the order has to change one day, raise
  `VERSION` in `src/lib/invitation.ts` and go on reading the old one as well.
- Anybody can write such a link by hand, and it opens at the address of the shop. Somebody could use it to
  lead people to another site, or to a number to send money to. So the words of an invitation may not hold a
  web address or a phone number, and the page shows nothing at all when a link breaks a rule. No such rule
  can be complete, because a number can also be written in words. So the page says too that the host wrote
  the invitation and the shop only lends the page.
- The rule about web addresses knows the usual endings, not all of them, and it lets "Opp.Top Oil" and
  "St.Peter" pass. Refusing an honest host is as bad as letting a trick through, so add an example of both
  kinds to the tests before you change it.
- Whatever replaces the part after the # sign loses the invitation. The link "Back to top" does that. So
  would an address for search engines: Safari on an iPhone shares that one in the place of the one on the
  screen, without the part after the # sign ([WebKit bug 250317](https://bugs.webkit.org/show_bug.cgi?id=250317)).
  The pages for hosts put their part back, and the page for guests has neither.
- We do not know how often these pages are used, because the site counts nobody. (2 January 2027: visits to
  the page of the host are counted now, the guests are not. See
  [0008](0008-visits-are-counted-by-our-host.md).)

## Amendment, 2 January 2027: a page for every kind of event

All guests used to open the same page, `/invited/`. Now a wedding opens `/invited/wedding/`, a funeral
`/invited/funeral/`, and so on.

**Why.** WhatsApp shows a picture and a title beside a link. It fetches them from our server, which never
sees the part after the # sign, so one page could only have one picture for weddings and funerals alike. Now
each link comes with its own envelope, and its page loads only the letters and the cloth of its own card.

**What it costs.** The server now learns which kind of event somebody opens. It still learns no name, no
day and no place, and a test checks that.

**What stays.** Links that people have already sent go on working: `/invited/` reads the kind from the part
after the # sign and passes the guest on. So does a page whose address names another kind than its
invitation.
