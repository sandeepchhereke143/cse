# Bhandari’s Farm & Resort

A mobile-first Next.js site for Bhandari’s Farm & Resort and Bhandari Caterers, Indore. It replaces the public WordPress site at [bhandaris.co.in](https://bhandaris.co.in/) and is built to collect venue-visit and catering enquiries.

## Setup

```bash
npm install
copy .env.example .env.local
npm run dev
```

Open http://localhost:3000.

Checks:

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Production

Set these before the public domain is indexed:

- `NEXT_PUBLIC_SITE_URL` — the live origin, for example `https://bhandaris.co.in`
- `NEXT_PUBLIC_INDEXABLE=true` — only on that production domain. Any other value sends `Disallow: /` and `noindex`
- One enquiry delivery method (below). Do not leave `ENQUIRY_DELIVERY=file` on an indexed site

Host the Node server (`npm start`) or a host that supports the Next.js server, image optimization, and the enquiry route. Static export is not used, because the enquiry API has to run on the server. Enable Brotli or gzip on the host. The app sets `Cache-Control: private, no-store` on `/api/enquiry`. Public photographs are cached for a year.

Next.js permanent redirects use HTTP 308. Google treats 308 as a permanent redirect.

## Enquiries

One form handles venue visits, events, accommodation and catering. Venue and event requests require name, mobile, event type, preferred date and guest count. Email and message stay optional. The preferred date is a request until the booking team confirms it.

Enquiries are stored in PostgreSQL when `DATABASE_URL` is set. The database name is `bhandari`.

```bash
npm run db:setup
```

That creates the `bhandari` database if it is missing, then creates the `enquiries` table from `db/schema.sql`. PostgreSQL 17 is installed locally. Put the postgres user’s password in `DATABASE_URL`, then run the setup command.

A webhook, Resend or SMTP setting still sends a copy after the row is saved. The form shows success once the database insert succeeds. If `DATABASE_URL` is empty, delivery falls through in this order:

1. `ENQUIRY_WEBHOOK_URL` — POST JSON to the existing lead system. Optional `ENQUIRY_WEBHOOK_SECRET` is sent as a bearer token.
2. Resend — `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_TO_EMAIL`.
3. SMTP — `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`.
4. `ENQUIRY_DELIVERY=file` — appends to `data/enquiries.jsonl` for local tests. This is refused when `NEXT_PUBLIC_INDEXABLE=true` unless `ENQUIRY_ALLOW_FILE_SINK=true`.

The success message is shown only after the chosen channel accepts the enquiry. A honeypot, a short delay and a 15-minute duplicate check reduce spam and repeat sends. Credentials stay in environment variables.

WhatsApp uses the number in `NEXT_PUBLIC_WHATSAPP_E164`. The live site button is `919144677777` with the message “Hello, i want to discuss regarding :”. A green Let’s chat button sits on every page, and the same link is in the mobile bar and footer. Clear the variable to hide WhatsApp. Call and Book Visit stay available either way.

`NEXT_PUBLIC_GA_ID` loads Google Analytics after the page. Successful enquiries and CTA clicks send the enquiry type or button name and the page path. Names, emails, phone numbers and message text are not included.

## Content

Venue, room, event, gallery and article copy lives in `content/`. Business details live in `content/site.ts`. Legacy redirects are in `content/redirects.ts` and `proxy.ts`.

Photography in `public/photos/` is taken from the current website. Design renders and unlabeled stock frames are not used. Empty frames are labeled “Photograph needed”.

## Launch handover

Confirm these before the indexed launch:

- **Photographs.** Real frames for The Onyx 2, Mantrana Hall, Premium Executive Suite, Executive Suite, Luxury Suite and Deluxe Suite. The files previously published for those rooms and for The Grand Onyx extras are designer renders and are not shown. Approved food photography for signature dishes and live counters. A Drive-in Cafe photograph. A confirmed Amrit Bindu set — the lawn photos on that page were not captioned as Amrit Bindu on the old site.
- **Manak Ratna area.** The old page says both “55,000 sq ft with 10,000 sq ft stage area” and a “65,000 sq. ft. garden”. Those figures are flagged and not published as a single area.
- **Round-table counts.** Grand Onyx 70, Onyx 2 10, Utsav 25, Ashoka 18, Crystal 10 and Mantrana 4 are published without saying whether they count tables or guests. Each hall page says so.
- **Amrit Bindu area.** 15,000 sq ft with a 1,500 sq ft stage is on the page as a published figure that still needs a check.
- **Hours.** Only Monday–Friday, 9:00 AM–6:00 PM is published. Weekend and visit hours are not invented.
- **Off-site catering.** No city list is published. The form can record “another location” so the team can confirm coverage.
- **Menu.** The linked brochure is the 2021 PDF. Confirm the current menu before quoting from it.
- **Virtual Kitchen and Drive-in Cafe.** No ordering link, menu or hours were on the old pages. The kitchen graphic does say delivery across Indore and contactless takeaway.
- **WhatsApp.** Set to the number on the current site, `919144677777`. Change `NEXT_PUBLIC_WHATSAPP_E164` if the booking number is different.
- **Enquiry credentials.** Set `DATABASE_URL` to the `bhandari` Postgres database and run `npm run db:setup`. A webhook, Resend or SMTP password is still needed if the booking team wants an email copy. A local file-sink test was completed in development; that file is not the production store.
- **Legal.** Privacy Policy keeps the old text and lists the updates needed for the enquiry form and analytics. Terms of Use repairs the broken `/terms-of-use/` link using the copy that was already published at `/terms-and-conditions/`. A lawyer should approve both.
- **Testimonials.** The four quotes are the ones published on the current homepage. Confirm they may remain.
- **Room occupancy.** Not published, except the Family Suite photographs, which show one double bed and one single bed.
- **Typography demo.** Removed and kept out of the sitemap. `/typography/` redirects home.
- **Video.** No approved venue video was on the current site, so none is embedded.
- **Analytics and indexing.** Leave `NEXT_PUBLIC_INDEXABLE` false until production. Real-user Core Web Vitals (75th percentile LCP, INP and CLS) can be read only after the live site has traffic. Lab scores are separate from that field data.
## Performance

Mobile Lighthouse, simulated throttling, median of three runs on this PC. Lab numbers only. Real-user Core Web Vitals (75th percentile LCP, INP, CLS) are not available until the new site has production traffic.

| Page | URL | Score | LCP | CLS | Transferred |
| --- | --- | --- | --- | --- | --- |
| Home, current site | https://bhandaris.co.in/ | 48 | 6.0 s | 0 | 3.9 MB |
| Banquets, current site | https://bhandaris.co.in/banquets/ | 56 | 6.0 s | 0.063 | 4.9 MB |
| Gallery, current site | https://bhandaris.co.in/gallery1/ | 61 | 5.9 s | 0 | 1.6 MB |
| Contact, current site | https://bhandaris.co.in/contact/ | 63 | 5.5 s | 0 | 1.3 MB |
| Home, new build | http://127.0.0.1:3210/ | 90 | 0.9 s | 0 | 416 KB |
| Banquets, new build | http://127.0.0.1:3210/banquets/ | 86 | 3.3 s | 0 | 361 KB |
| Gallery, new build | http://127.0.0.1:3210/gallery1/ | 89 | 2.9 s | 0.072 | 468 KB |
| Contact, new build | http://127.0.0.1:3210/contact/ | 86 | 3.0 s | 0.017 | 281 KB |

Home meets the lab targets (score 90+, LCP ≤ 2.5 s, CLS ≤ 0.1). Banquets, Gallery and Contact stay under the CLS limit and transfer far less than the current site. Their scores are 86, 89 and 86, and their lab LCP is 3.3 s, 2.9 s and 3.0 s.

The LCP element on those three pages is the hero photograph. On this machine the unthrottled banquet LCP was 0.74 s, and the hero file is about 27 KB of AVIF with `fetchpriority="high"`. Lighthouse then applies mobile CPU throttling on top of the Next.js framework script (about 72 KB transferred, about 0.9 s of scripting here). That is what pushes the scored LCP past 2.5 s. The remaining fix is less main-thread JavaScript on those pages, then a repeat of the same three-run test. Image weight is not the bottleneck.
