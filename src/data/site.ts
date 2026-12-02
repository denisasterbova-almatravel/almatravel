// Contact details, links and company info used across the whole site.

export const site = {
  name: 'ALMA Travel',
  company: 'Alma Travel s.r.o.',
  ico: '05179670',
  address: 'Polívkova 340/7b, 779 00 Olomouc',
  tagline: 'Cesty, které mají duši',
  description:
    'Autorské cesty po Latinské Americe pro malé skupiny i individuální cestovatele – navržené s osobní znalostí míst, lokálními kontakty a citem pro detail.',
  email: 'info@almatravel.cz',
  phone: '+420 792 278 263',
  // WhatsApp number: digits only, with the country code.
  whatsapp: '420792278263',
  instagram: 'https://www.instagram.com/alma_travel_cz',
  facebook: 'https://www.facebook.com/share/1LRa3pNz8A/',
  docs: {
    terms: '/docs/vseobecne-obchodni-podminky-2026.pdf',
    insurance: '/docs/pojisteni-ck-2026.pdf',
  },
  analytics: {
    // Cloudflare Web Analytics (Denisa's Cloudflare account, site almatravel.cz): no cookies, counts every visit.
    cloudflareToken: 'b4a712897ca948b9a7a82cd896ac3b90',
    // Load only after the visitor agrees in the cookie banner. Empty = never load.
    googleAnalyticsId: 'G-KKQ0844JS1', // "Analytické"
    metaPixelId: '1457190012993717', // "Marketingové"
  },
  // Web3Forms access key for all forms (free, web3forms.com). Messages go to the email the key was made for.
  // Empty = forms show "write to us by email/WhatsApp" instead of sending.
  web3formsKey: '',
  // false while the site is being built: search engines are asked not to index it.
  // Switch to true on launch day (together with robots.txt).
  indexable: false,
};

export const nav = [
  { href: '/zajezdy', label: 'Zájezdy' },
  { href: '/dovolena-na-miru', label: 'Dovolená na míru' },
  { href: '/o-alma-travel', label: 'O nás' },
  { href: '/kontakt', label: 'Kontakt' },
];

export const phoneHref = `tel:+${site.whatsapp}`;

export const whatsappHref = (text = 'Dobrý den, chci se zeptat na cestu s ALMA Travel.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
