// All trips. Each trip has its own file in this folder (texts, dates, prices, photos).
// Order here = order on the site.
import peru from './peru';
import altiplano from './altiplano';
import patagonie from './patagonie';
import brazilie from './festa-de-yemanja';
import kolumbie from './kolumbie';
import kostarika from './kostarika';
import nejlepsiZBrazilie from './to-nejlepsi-z-brazilie';
import type { Trip } from './types';

export type { Trip, Departure } from './types';

/** Every trip page that exists. */
export const allTrips: Trip[] = [peru, altiplano, patagonie, nejlepsiZBrazilie, kolumbie, kostarika, brazilie];

/** Trips shown in lists (homepage, Zájezdy, departures board). */
export const trips: Trip[] = allTrips.filter((t) => t.listed);

const today = new Date().toISOString().slice(0, 10);

/** Dates that haven't started yet (checked when the site is built). */
export const upcoming = (trip: Trip) => trip.dates.filter((d) => d.start >= today);

/** Upcoming departures of all listed trips, soonest first. */
export const departures = () =>
  trips
    .flatMap((trip) => upcoming(trip).map((date) => ({ trip, date })))
    .sort((a, b) => a.date.start.localeCompare(b.date.start));

/** 89900 -> "89 900 Kč" (with non-breaking spaces). */
export const formatPrice = (czk: number) =>
  `${new Intl.NumberFormat('cs-CZ').format(czk).replace(/\s/g, ' ')} Kč`;

/** Badge text for a departure's status. */
export const statusLabel = { posledni: 'Poslední volná místa', vyprodano: 'Vyprodáno' } as const;
