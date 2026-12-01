# ALMA Travel: website

Website of ALMA Travel (almatravel.cz), group trips and tailor-made travel in Latin America.
Built with [Astro](https://astro.build) by Mel Studio. Replaces the old Webflow site, with the same page addresses.

## Run it

```bash
npm install      # first time only
npm run dev      # opens on http://localhost:4321
```

## Where to edit

| What | File |
|---|---|
| Trip dates, prices, program, included, photos | `src/data/trips/<trip>.ts` |
| Order of trips, hide a trip | `src/data/trips/index.ts`, `listed` in the trip file |
| Email, phone, WhatsApp, social, form key | `src/data/site.ts` |
| Reviews | `src/data/testimonials.ts` |
| Dovolená na míru content | `src/data/tailor-made.ts` |
| Page texts | `src/pages/*.astro` |
| Colours and fonts | `src/styles/global.css` |
| Terms + insurance PDFs | `public/docs/` |
| Redirects of old addresses | `public/_redirects` |

## Forms

All forms send through [Web3Forms](https://web3forms.com) (free) to the email the access key was created for.
Put the key in `web3formsKey` in `src/data/site.ts`. Without a key the forms ask people to write by email or WhatsApp.

## Hosting

- Cloudflare Worker `almatravel` in Denisa's Cloudflare account, connected to this GitHub repo.
- Every push to `main`: Cloudflare runs `npm run build`, then `npx wrangler deploy` (settings in `wrangler.jsonc`).
- Preview address: https://almatravel.denisa-aac.workers.dev (before the domain is connected).

## Going live

1. `indexable: true` in `src/data/site.ts`, and replace `public/robots.txt` as its comment says.
2. In Cloudflare: Worker `almatravel` → Domains → add www.almatravel.cz and almatravel.cz (DNS must be on Cloudflare), plus a redirect rule almatravel.cz → www.
3. Submit https://www.almatravel.cz/sitemap.xml in Google Search Console.

`node_modules` is excluded from iCloud on purpose, so it doesn't sync.
