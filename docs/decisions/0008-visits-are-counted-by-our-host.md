# 0008: Visits are counted by our host

- Status: accepted
- Date: 2 January 2027

## Why a decision was needed

The shop wants more people to find the site. To see whether that works, somebody has to count: how many
people come, which pages they open, and whether Google, WhatsApp or Facebook sent them. Until now the site
counted nobody, and the privacy page promised that.

The owner asked for Microsoft Clarity. It is free, and it also films what every visitor does on a page:
where they tap, how far they scroll, and where they give up.

## Decision

Cloudflare counts. Its tool, [Web Analytics](https://developers.cloudflare.com/web-analytics/), is free and
belongs to the company that already delivers every page of the site. So no new company learns anything about
our customers. One button in Cloudflare switches it on: see
[seo-and-google.md](../seo-and-google.md#how-many-people-come).

It shows how often a page was opened, the country, the kind of device and browser, the speed, and the
website that led to the page. Cloudflare says that it sets no cookies for this and
[does not fingerprint anybody](https://www.cloudflare.com/web-analytics/), and that the figures can be seen
for [six months](https://developers.cloudflare.com/web-analytics/faq/).

The pages that the guests of an invitation open are left out. A guest never chose to visit our shop. The
security policy of these pages refuses the counter, and a test checks it.

## Why not Microsoft Clarity

- **Microsoft may train AI with it.** [Its terms](https://clarity.microsoft.com/terms) (section 4.4) let
  Microsoft use what it collects to train machine learning models, when it holds no personal data. The
  owner does not want that for anything on this site.
- **Microsoft may use it for advertising.** The same section allows profiles of visitors "for purposes that
  include advertising". Our visitors look at alcohol, and some look at what a funeral costs.
- **It needs a question first.** It sets cookies and follows one person from page to page, so every visitor
  would have to agree. Most people close such a question, and then it shows little.
- **It is heavy for a phone.** It records every movement while somebody pays for each megabyte.

If the owner wants it all the same, it has to wait for a yes from the visitor, stop before the order list
opens, and stay away from invitations and labels.

## Other options

- **Google Analytics.** It sets cookies too, and it belongs to an advertising company.
- **Counting nobody.** Google Search Console still shows what people searched for before they came. It does
  not show visits from WhatsApp, Facebook or the code on a poster, and these are where a new shop starts.

## What follows

- Only Cloudflare's counter may run beside our own scripts. `public/_headers` names its two addresses, and
  the policy goes on refusing everybody else.
- We read the script before we let it in. It cuts off everything after the # sign and the question mark
  before it sends an address. So names and places from an invitation stay on the device of the host. Look
  for `hash=""` in <https://static.cloudflareinsights.com/beacon.min.js> if you want to check it again.
- People who block such counters are not counted. Read the figures as a trend, not as a till roll.
- The browser of a guest notes in its hidden log that a script was refused. That is the rule at work.
