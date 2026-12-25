# deltametrology.in — website frontend

Next.js 16 (App Router, TypeScript) + Tailwind CSS 4.

Pages: Home, About, Services hub + 6 service pages, Equipment, Industries, Products, Photos, Careers, Contact, Request a Quote.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

Needs Node.js 20 or newer.

## Admin panel

Go to **http://localhost:3000/admin**. The first time, it asks you to create your admin login.

| Section | What you can do |
|---|---|
| Inbox → Enquiries | Every enquiry from the website, with the drawing. Set the status (New, Contacted, Quoted, Won, Lost) and add notes |
| Inbox → Job applications | Every application, with the CV. Shortlist, reject, add notes |
| Site content | Services (text, what's included, equipment, FAQs), Equipment and specs, Clients and logos, Products, Gallery photos, Images & files |
| Contact details & home page | Phones, emails, WhatsApp, address, hours, social links, map, home page hero text |

Changes appear on the website as soon as you click Save.

**Excel export:** open Enquiries or Job applications and click **Download Excel**. If you filter the list by status
(for example only "New"), the file contains just those.

On first start the database is filled automatically with the content from the old website (from `src/seed/`).
After that, edit content in the admin panel; editing the files in `src/seed/` has no effect.

The database is the file `dmqs.db` and uploads are in `media/` (public images) and `uploads/` (private drawings and CVs).
Back these up. They are not in git.

**Changing the database structure** (adding a field to a collection in `src/collections/`):
run `npm run payload migrate:create` and then restart `npm run dev`.

## Where things are

| Path | What |
|---|---|
| `src/content/site.ts` | Company details, home page copy, clients, slides |
| `src/collections/` | Admin panel structure (services, equipment, clients, inbox…) |
| `src/lib/cms.ts` | How pages read content from the admin panel |
| `src/seed/` | Starting content, loaded into an empty database once |
| `src/content/` | Text that isn't in the admin panel yet: about page, industries, capability table |
| `src/app/api/enquiry`, `src/app/api/careers` | Form handlers (send email via Resend) |
| `src/app/layout.tsx` | Top bar, header, footer, WhatsApp button, SEO metadata, LocalBusiness schema |
| `src/app/page.tsx` | Home page |
| `src/components/` | Header (desktop + mobile menu), Footer, TopBar, Logo, Photo, icons |
| `src/components/home/` | Hero slider, services carousel, About band, client logo marquee |
| `src/app/globals.css` | Brand colours and fonts (Tailwind theme) |
| `public/images/` | Put photos and logos here |

## Photos and logos

For now every photo and logo is loaded straight from the current site (`https://deltametrology.in/images/…`).
That stops working once the old site is replaced, so before launch copy them into this project:

```bash
npm run images:download                       # saves them into public/images
echo "NEXT_PUBLIC_IMAGE_BASE=/images/" >> .env.local
npm run dev                                   # restart
```

To use a new photo, put it in `public/images/` and change the file name in `src/content/site.ts`.

## Colours

Blue `#1b3a6b` (dark `#0f2447`, deep `#0a1a35`), burgundy `#7b1e3a` (dark `#5e1229`) and white.
They are defined once in `src/app/globals.css`.

## Email for the forms

The enquiry form (with drawing upload) and the careers form (with CV) send email through [Resend](https://resend.com).

1. Create a free Resend account and an API key.
2. Copy `.env.example` to `.env.local` (or add the lines to your existing one) and set `RESEND_API_KEY` and `ENQUIRY_TO`.
3. To send from your own domain (recommended), verify `deltametrology.in` in Resend and set `EMAIL_FROM`, e.g. `DMQS Website <website@deltametrology.in>`. Then you can turn on `AUTO_REPLY=true`.
4. Restart `npm run dev`.

Until a key is set, `npm run dev` doesn't send anything; it prints the email in the Terminal so you can test the forms.
Uploads are limited to 4 MB because hosting platforms cap request size.

## Google Analytics and Search Console

1. Create a GA4 property at analytics.google.com → Admin → Data streams → Web → copy the **Measurement ID** (G-…).
2. Add to `.env.local`: `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX` and restart.
   The site then records page views plus these events: `generate_lead` (enquiry sent), `job_application`,
   `click_call`, `click_whatsapp`, `click_email`. In GA, mark `generate_lead` as a key event.
3. Search Console (search.google.com/search-console): add `https://www.deltametrology.in`, choose the **HTML tag** method,
   copy only the `content="…"` value into `GOOGLE_SITE_VERIFICATION=` and restart. After the site is live, click Verify
   and submit `https://www.deltametrology.in/sitemap.xml`.

Both only start working once the new site is live on deltametrology.in.

## Still to do

- Real figures for the stats strip (parts inspected, years, clients) if you want more than the published facts
- Real social media links (`company.social` in `site.ts`)
- Privacy policy and terms pages
- Choose hosting for the database and uploads (Postgres + cloud storage) before going live
- Sitemap, Google Search Console and analytics
