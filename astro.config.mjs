// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Main domain is www (same as the old Webflow site). Used for canonical links and the share image.
  site: 'https://www.almatravel.cz',
  // Pages are built as /peru.html etc., so Cloudflare Pages serves them at /peru (same URLs as the old site, no trailing slash).
  build: { format: 'file' },
  trailingSlash: 'never',
  // Hide Astro's dev toolbar so previews look like the real site.
  devToolbar: { enabled: false },
});
