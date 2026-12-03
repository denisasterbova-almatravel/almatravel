import type { ImageMetadata } from 'astro';

export type Departure = {
  label: string; // shown on the site, e.g. "9.–24. 7. 2027"
  start: string; // first day, YYYY-MM-DD (hides the date once it has passed)
  status?: 'posledni' | 'vyprodano'; // optional badge: "Poslední volná místa" / "Vyprodáno"
};

export type Trip = {
  slug: string; // page address: "peru" -> /peru
  listed: boolean; // false = the page exists but isn't shown in lists
  name: string; // short name: "Peru"
  region?: string; // countries, when the trip covers more than one
  title: string;
  teaser: string;
  seo: { title: string; description: string };
  days: number;
  nights: number;
  price: number; // CZK per person, shown as "od …"
  dates: Departure[];
  datesNote: string; // e.g. "Minimální počet účastníků je 8"
  image: ImageMetadata; // card photo
  imageAlt: string;
  hero: ImageMetadata; // big photo at the top of the trip page
  heroAlt: string;
  cta?: ImageMetadata; // photo of the "… čeká" band above the inquiry (same as her Webflow page)
  ctaAlt?: string;
  ctaPosition?: string; // CSS object-position
  heroTextLow?: boolean; // true = title at the bottom of the photo (when the sky has something important, e.g. Cristo Redentor)
  highlights: string[];
  program: { day: number; title: string; text: string }[];
  includesTitle: string;
  includes: string[];
  excludesTitle: string;
  excludes: string[];
  gallery: { image: ImageMetadata; alt: string; caption: string }[];
  info: { title: string; text: string }[];
};
