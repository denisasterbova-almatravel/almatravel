# AGENTS.md: ALMA Travel website

Guide for any AI assistant (Claude, ChatGPT…) editing this site for Denisa (ALMA Travel, Czech travel agency for Latin America).

## What this is

- Static site, Astro. Czech only. No backend, no booking system: inquiries come by form (Web3Forms → email) or WhatsApp.
- Hosted on Cloudflare (Worker "almatravel" in Denisa's account, settings in `wrangler.jsonc`). Pushing to `main` on GitHub publishes the site in a minute or two.
- Domain: www.almatravel.cz (the address without www redirects to it).

## Common edits

- Trip dates, prices, program, "Cena zahrnuje / nezahrnuje", gallery: `src/data/trips/<trip>.ts` (one file per trip, e.g. `peru.ts`).
  - New date: add `{ label: '9.–24. 7. 2028', start: '2028-07-09' }` to `dates`. `start` = first day as YYYY-MM-DD.
  - Past dates disappear by themselves the next time the site is built.
  - Price: `price` (whole number in CZK, no spaces). Shown as "od 89 900 Kč".
- New trip: copy a trip file, change everything, import it in `src/data/trips/index.ts` and add it to `allTrips`. Photos go in `src/assets/photos/<trip>/`.
- Hide a trip from lists but keep its page: `listed: false`.
- Email, phone, WhatsApp, Instagram, Facebook, form key: `src/data/site.ts`.
- Reviews: `src/data/testimonials.ts`.
- Dovolená na míru (ideas, steps, services): `src/data/tailor-made.ts`.
- Other page texts: `src/pages/*.astro`. Colours and fonts: `src/styles/global.css`.
- Terms and insurance PDFs: `public/docs/`. Terms as a web page: `src/pages/vseobecne-obchodni-podminky.astro` (keep it the same as the PDF).

## Rules

- Write in Czech, formal "vy", in Denisa's tone. Avoid gendered first-person past tense (e.g. "chtěl/a").
- Never change page addresses (/peru, /zajezdy…): Google knows them. If one has to change, add a redirect in `public/_redirects`.
- Photos: only Denisa's own, Adobe Stock she licensed, or free-licence photos. Never photos copied from other websites. JPG, max ~2400 px, lowercase-with-dashes names, always with `alt` text.
- Tracking (IDs in `src/data/site.ts` → `analytics`):
  - Cloudflare Web Analytics: no cookies, always on.
  - Google Analytics and Meta Pixel: load only after consent in the cookie banner (`src/components/CookieBanner.astro`).
  - Never load anything that sets cookies before consent. Don't add other tracking, chat widgets or new libraries without asking.
  - If tracking changes, update section 9 of `src/pages/gdpr.astro`.
- Keep the "Web: Mel Studio" footer credit.
- Run `npm run build` before pushing. It must finish without errors.

## Check before publishing

- `npm run dev`, open the changed page in a phone-sized window, check dates and prices.
