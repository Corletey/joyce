# 0001: A static site built with Astro, with orders on WhatsApp

- Status: accepted
- Date: 30 December 2026

## Why a decision was needed

The shop needs to be found on search engines, load fast on phones and cost almost nothing to run. It
has about 55 products and nobody to look after a server.

## Decision

Build static pages with Astro. Keep products as one JSON file each, checked against a schema. Take
orders as WhatsApp messages instead of building a checkout.

## Other options

- **WordPress with WooCommerce:** easy editing, but it needs paid hosting, regular security updates
  and plugins, and is usually slower.
- **Next.js or another app framework:** good for logged-in features the shop does not have. It sends
  more code to the phone.
- **Plain HTML by hand:** simple at first, but every price would be typed in several places.

## What follows

- Hosting can be free and there is no database to attack or back up.
- Changing a price means editing a file. A content system can be added later.
- Stock is not tracked, so the shop confirms each order by message.

## Note, 30 December 2026

Orders can now also be sent as an ordinary text message. The reasons above still hold.
