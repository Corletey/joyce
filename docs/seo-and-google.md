# Being found on Google

Search engine optimisation (SEO) means helping search engines understand a site and trust it. The
code does the first part. The second part is earned over months, mostly outside the code. Nobody can
promise a position on Google.

## Already in the site

- A page for each product, category and question, with its own title and description.
- Titles that use the words people type, such as "price in Kumasi".
- Structured data: the shop's address, hours and prices in a form search engines read.
- A sitemap at `/sitemap-index.xml`, canonical links, and previews when links are shared.
- Every page in English and French, linked so that Google shows the right one.
- Fast pages with very little code, which matters on mobile data.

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
3. Complete the check Google asks for. It is often a short video of the shop front and inside.
4. Add at least ten real photos: the front from the street, the sign, the shelves.
5. Copy the profile link into `profiles` in `src/constants/business.ts`.

## Step 2: Google Search Console

This free tool shows what people searched for before they found the site.

1. Go to <https://search.google.com/search-console>, choose "URL prefix" and type the full address of the
   site.
2. Google asks for proof that the site is yours. Choose "HTML tag". Copy only the code between the
   quotation marks after `content=` to `googleCheck` in `src/constants/business.ts`, and publish the change.
3. Go back to Google and press "Verify".
4. Open "Sitemaps" and submit `sitemap-index.xml`.

When the shop gets its own domain, add the new address in the same way.

## Step 3: habits that raise the ranking

- **Ask happy customers for a Google review** and reply to each one. Never buy reviews or offer
  anything for them. Google removes them and may suspend the listing.
- **Fill in missing prices.** Products without a price cannot show as product results on Google.
- **Add one good blog post a month,** answering something customers really asked.
- **Use the same name, address and phone number everywhere,** including Facebook and directories.
- **Post on the Business Profile** when new stock arrives, following [compliance.md](compliance.md).

## Paid adverts

Google and Meta both limit alcohol adverts by country and age. Check their current rules for Ghana,
and get FDA approval for the advert first.
