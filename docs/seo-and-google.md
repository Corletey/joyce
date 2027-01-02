# Being found on Google

Search engine optimisation (SEO) means helping search engines understand a site and trust it. The
code does the first part. The second part is earned over months, mostly outside the code. Nobody can
promise a position on Google.

## Already in the site

- A page for each product, category and question, with its own title and description.
- Titles that use the words people type. In Ghana that is the name of a thing and "price in Ghana".
- Blog posts about questions that people really ask. Where the question is a price, the post begins with the
  prices of the day.
- Structured data: the shop's address, hours and prices in a form search engines read.
- A sitemap at `/sitemap-index.xml`, canonical links, and previews when links are shared. The sitemap says
  on which day prices and posts changed, so that search engines come back sooner.
- Every page in English and French, linked so that Google shows the right one.
- Fast pages with very little code, which matters on mobile data.
- Robots of search engines and assistants may read every page. Robots that collect material to train AI may
  not: see [security.md](security.md).

Google says that its AI answers
[need nothing else](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): no extra
file for AI and no special markup. What helps there is what helps everywhere, which is to know something at
first hand and say it clearly.

## Step 1: Google Business Profile

This is the listing that appears in Google Maps. For a neighbourhood shop it matters more than the
website. Only the owner can create it, because Google checks that they are at the shop.

1. Go to <https://business.google.com> and sign in with an account the shop will keep.
2. Enter the details exactly as they are on the website:
   - Name: Joyce's Choice (use what is on the shop's sign, without extra keywords)
   - Main category: Off Licence. Add Wine store, Beverage Store and Convenience store
   - Place the pin at 6.687031, -1.585639 (plus code MCP7+RP9 Kumasi)
   - Hours: Monday to Saturday, 9am to 8pm. Closed on Sunday
   - The phone number and the website address
   - In the description, the landmarks: next door to Africamy and close to the University Hotel
3. Complete the check Google asks for. It is often a short video of the shop front and inside.
4. Add at least ten real photos: the front from the street, the sign, the shelves.
5. Copy the profile link into `profiles` in `src/constants/business.ts`.

Google ranks such listings by [how well they fit the search, how near they are and how well known they
are](https://support.google.com/business/answer/7091). Reviews and correct opening hours are the two things a
shop can change from day to day.

## Step 2: Google Search Console

This free tool shows what people searched for before they found the site.

1. Go to <https://search.google.com/search-console>, choose "URL prefix" and type the full address of the
   site.
2. Google asks for proof that the site is yours. Choose "HTML tag". Copy only the code between the
   quotation marks after `content=` to `googleCheck` in `src/constants/business.ts`, and publish the change.
3. Go back to Google and press "Verify".
4. Open "Sitemaps" and submit `sitemap-index.xml`.

When the shop gets its own domain, add the new address in the same way.

## Step 3: Bing and the others

DuckDuckGo, Yahoo and Microsoft's own assistant use the results of Bing too.

1. Finish step 2 first. Then open <https://www.bing.com/webmasters>, sign in with the same Google account and
   choose [Import from Google Search Console](https://blogs.bing.com/webmaster/september-2019/Import-sites-from-Search-Console-to-Bing-Webmaster-Tools).
   Bing takes over the proof and the sitemap.
2. Nothing else is needed for changes. After every change on `main`, a job on GitHub called "Announce" waits
   until the new version is online, compares it with the one before, and sends the addresses of the changed
   pages to [IndexNow](https://www.indexnow.org/faq). Bing, Yandex, Naver and a few others take part.
   Google does not.

To see whether it worked, open the repository on GitHub, then "Actions" and "Announce". The job itself is
`.github/workflows/announce.yml`, and `scripts/announce.ts` explains how to try it without telling anybody.

## How many people come

Cloudflare counts visits for free, without cookies and without knowing who came.
[Decision 0008](decisions/0008-visits-are-counted-by-our-host.md) says why we use this tool and no other.

1. In Cloudflare open "Workers & Pages" and the project of the site.
2. Open "Metrics". Under "Web Analytics" press "Enable". It starts with the next version of the site
   ([Cloudflare](https://developers.cloudflare.com/pages/how-to/web-analytics/)).
3. Read the figures under "Web analytics" in the menu of the account. "Referer" shows which website sent
   people, "Path" shows which pages they open.

The guests of an invitation are never counted.

## Habits that raise the ranking

- **Ask happy customers for a Google review,** and reply to each one. Google has
  [a link and a QR code for it](https://support.google.com/business/answer/16816815). Never buy reviews or
  offer anything for them. Google removes them and may suspend the listing.
- **Fill in missing prices.** Products without a price cannot show as product results on Google.
- **Add one good blog post a month,** answering something customers really asked.
- **Use the same name, address and phone number everywhere,** including Facebook and directories.
- **Post on the Business Profile,** but not about drinks. Google lets shops that sell alcohol write posts,
  and [not about alcohol itself](https://support.google.com/business/answer/7342169). Kente, chocolate,
  water, the calculator and the invitations are all welcome.

## Lists of shops

A link from a list of Ghanaian shops helps people and search engines. Use the same name, address and phone
number in each. We read these pages on 1 January 2027:

| Where                                                                          | Price                       |
| ------------------------------------------------------------------------------ | --------------------------- |
| [Ghana Business Web](https://www.ghanabusinessweb.com/account/listings/create) | Free                        |
| [Go Africa Online](https://www.goafricaonline.com/registration)                | Free                        |
| [Yellow Pages Ghana](https://yellowpages.com.gh/get-listed)                    | Free for the address        |
| [Foursquare](https://foursquare.com/add-place)                                 | Free                        |
| [Trustpilot](https://signup.business.trustpilot.com/create-account)            | Free, for reviews of a site |
| [GhanaYello](https://www.ghanayello.com/create-business-listing)               | 200 cedis, once             |
| [Afrikta](https://afrikta.com/submit-your-listing/)                            | From 69 US dollars a year   |

Start with the free ones. Nobody needs the paid ones to be found.

## Paid adverts

Google and Meta both limit alcohol adverts by country and age. Check their current rules for Ghana,
and get FDA approval for the advert first.
