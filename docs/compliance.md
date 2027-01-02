# Selling alcohol online in Ghana

This page explains why some parts of the site must not be removed. It is a developer's summary and
not legal advice. The owner should confirm it with the Food and Drugs Authority (FDA).

Source: FDA, _Guidelines for Advertisement of Regulated Products_, FDA/DRI/DMS/GL-ADV/2023/01, read on
30 December 2026: <https://fdaghana.gov.gh/guidelines-for-advertisement-of-regulated-products>

## What the site does

| Guideline                                               | On the site                                                                                      |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 3.11.2: four health warnings                            | In the footer of every shop page and beside alcoholic products. French pages show both languages |
| 3.11.5: at the bottom, at least 30% of the largest text | `--text-warning` in `tokens.css` is tied to the largest heading                                  |
| 3.12: no appeal to people under 18                      | Age check before entry                                                                           |

**The pages that the guests of a customer open, `/invited/` and everything below it, are different.** Children
are invited to weddings and outdoorings too, so these pages do not ask for an age. In return they show no
drinks, no prices and no list, and every link on them leads to a page that does ask. A test checks this. Keep
drinks away from these pages and from the pictures that WhatsApp shows beside their links.

## What the owner should confirm with the FDA

- **Whether the site and any flyers or videos need approval before use.** The guidelines define an
  advertisement broadly, and the definition includes price lists and social media.
- Whether the name of the shop may stand in small letters on an invitation and on a label for souvenirs,
  which children can see too. Neither says anything about drinks.
- Whether the shop's licences cover taking orders by WhatsApp, text message and phone, and sending drinks
  out with a rider.

## WhatsApp does not allow alcohol sales

This is for the owner to decide, because the shop could lose its number. The
[WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/), last updated on 1 January
2026 and read on 30 December 2026, says:

- Alcohol is on the list of goods that businesses may not buy, sell or promote.
- Messages about them are prohibited in the WhatsApp Business app. There is an exception for some
  countries on a paid service for larger companies, and Ghana is not one of them.
- WhatsApp may limit or remove an account, and may bar the business from its products.

Phone calls and text messages do not depend on this policy. To drop WhatsApp orders, remove the first
button in `src/components/BasketPanel.astro` and the links that use `whatsappUrl`.

## Finding a rider for a customer

The shop has no riders. When a customer asks, it tries to find one, and the site promises no more than
that.

- The shop is still the seller, so the rule about age follows the drinks to the door. Tell the rider to
  hand them only to somebody aged 18 or older, and to bring them back otherwise.
- **Ask any delivery service whether it carries alcohol.** The Nigerian terms of
  [Uber](https://www.uber.com/ng/en/legal/courier-terms-and-conditions/) and
  [Bolt Send](https://sites.google.com/bolt.eu/bolt-nigeria/ng-2023-03-06-general-terms-for-bolt-send)
  exclude it. We could not find their terms for Ghana. This is why the site names no service.
- Give the rider only what the trip needs: a name, a number and an address.

## Drinks we must not list

Do not list alcoholic drinks that contain caffeine, guarana, ginseng or another stimulant. FDA notice
FDA/CSD/CPE/PNS/26/002 of 25 February 2026 told importers, manufacturers and distributors to clear
them from the market by the end of March 2026, with sanctions after that. Smirnoff Ice Double Black
with Guarana was removed from the site for this reason. Check the label before adding a ready-mixed
drink.

## Rules for anyone writing content

- No health or nutrition benefits (3.11.16).
- No link between alcohol and success, sport, sex or skilled and dangerous activities (3.11.9 and
  3.11.10).
- Nothing that encourages heavy drinking (3.11.6 and 3.11.7).
- No celebrities, influencers or other well-known people (3.11.15).

## Clothes with famous names

A famous name or mark on clothes belongs to a company. Selling goods that carry it without that company's
consent can be an offence under Ghana's
[Trade Marks Act, 2004 (Act 664)](https://www.wipo.int/wipolex/en/text/218530), wherever the clothes were
made. Facebook, Instagram and Google do not allow such goods either, and can close a page that shows them.
The site therefore lists only clothes without such marks. If a supplier can prove that a piece comes from
the owner of the name, keep that paper and add the piece.

## Kente

"Kente" has been [protected in Ghana since
2025](https://www.newsghana.com.gh/kente-gains-global-protection-as-ghanas-first-geographical-indication/)
as the name of cloth from certain weaving communities. The
[official presentation](https://www.wto.org/english/tratop_e/msmes_e/presentation_06102026/agenda_item4-1_Kente_GI.pdf)
names Bonwire and Adanwomase and speaks of the wider communities around them. The
[first official journal](https://www.mondaq.com/trademark/1778250/ghanas-first-geographical-indications-journal-in-kenya)
of March 2026 adds Agotime-Kpetoe, Tafi and Agbozume. Neither mentions Morso, where our cloth is woven. The weavers can ask the Registrar-General's Department whether they are
covered, and how to join the register of permitted users.

## Personal data

The site asks for none. The age answer and the list stay in the visitor's browser. Cloudflare counts how
often pages are opened, without cookies and without knowing by whom: see
[decision 0008](decisions/0008-visits-are-counted-by-our-host.md). An invitation stays in
its link, which browsers do not send to us, and labels are drawn on the visitor's own device: see
[decision 0007](decisions/0007-invitations-live-in-their-link.md). Adding another counter, accounts or a form
that sends something to a server changes that: update the privacy page first and check the duties under the Data
Protection Act, 2012 (Act 843).

## Product photos

`docs/image-sources.json` records where each photo came from. Many came from the makers' websites, some
from other shops and two from news sites, and we do not have written permission to use them. Ask the
makers or distributors, who are usually glad to help a shop that sells their goods, or replace them with
the shop's own photos.

The pictures of the clothes and the cloth started as the shop's own photos. The people and the background
were removed, and nothing was added to the goods.

The pictures of the shop, the counter and the crates are our own. They are made in `studio/`, and the
bottles in them carry invented labels.
