import { intl, type Locale, tr } from './i18n.ts';
import { articles, destinations } from './editorial.ts';
import { amenities, villas, type Amenity, type Villa } from './inventory.ts';

export const collections = ['signature', 'coastal', 'mountain', 'pool'] as const;
export type Collection = typeof collections[number];
export const destinationFor = (villa: Villa) => destinations.find(item => item.slug === villa.destination)!;
export const sortOptions = ['featured', 'low', 'high', 'capacity', 'name'] as const;
export const preferences = ['oceanfront', 'mountain', 'architecture', 'family', 'pool', 'secluded'] as const;

const searchKey = (value: string, locale: Locale) =>
  value.toLocaleLowerCase(intl[locale]).normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ə', 'e').replaceAll('ı', 'i');

export function findVillas(locale: Locale, query: URLSearchParams, collection?: Collection) {
  const search = searchKey(query.get('q')?.trim() ?? '', locale).split(/\s+/);
  const destination = query.get('destination');
  const type = query.get('type');
  const preference = query.get('preference');
  const selectedAmenities = query.getAll('amenity').filter((key): key is Amenity => Object.hasOwn(amenities, key));
  const numeric = (name: string, fallback: number) => {
    const value = query.get(name);
    return value && Number.isFinite(Number(value)) && Number(value) >= 0 ? Number(value) : fallback;
  };
  const min = numeric('min', 0);
  const max = numeric('max', Infinity);
  const guests = numeric('guests', 0);
  const beds = numeric('beds', 0);
  const predicates: Record<string, (villa: Villa) => boolean> = {
    signature: villa => villa.featured,
    oceanfront: villa => villa.amenities.includes('sea'),
    coastal: villa => villa.type === 'coastal',
    mountain: villa => villa.type === 'mountain',
    architecture: villa => villa.architectural,
    family: villa => villa.guests >= 8,
    pool: villa => villa.amenities.includes('pool'),
    secluded: villa => villa.secluded
  };
  const matching = villas.filter(villa => {
    const haystack = searchKey([villa.name, tr(locale, destinationFor(villa).title), tr(locale, villa.description), ...villa.amenities.map(key => tr(locale, amenities[key]))].join(' '), locale);
    return search.every(term => haystack.includes(term))
      && (!collection || predicates[collection](villa))
      && (!preference || !Object.hasOwn(predicates, preference) || predicates[preference](villa))
      && (!destination || villa.destination === destination)
      && (!type || villa.type === type)
      && villa.price >= min && villa.price <= max
      && villa.guests >= guests && villa.beds >= beds
      && selectedAmenities.every(key => villa.amenities.includes(key));
  });
  switch (query.get('sort')) {
    case 'low': return matching.sort((first, second) => first.price - second.price);
    case 'high': return matching.sort((first, second) => second.price - first.price);
    case 'capacity': return matching.sort((first, second) => second.guests - first.guests);
    case 'name': return matching.sort((first, second) => first.name.localeCompare(second.name, intl[locale]));
    default: return matching.sort((first, second) => Number(second.featured) - Number(first.featured));
  }
}

export function relatedVillas(villa: Villa) {
  return villas.filter(item => item.slug !== villa.slug && item.type === villa.type)
    .sort((first, second) => Number(second.destination === villa.destination) - Number(first.destination === villa.destination))
    .slice(0, 3);
}

export const comparisonLimit = 3;
export function parseSelection(raw: string | null, limit = Infinity): string[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    return Array.isArray(data) ? [...new Set(data.filter((id): id is string => typeof id === 'string' && villas.some(villa => villa.slug === id)))].slice(0, limit) : [];
  } catch {
    return [];
  }
}

export function toggleSelection(current: readonly string[], id: string, limit = Infinity) {
  if (current.includes(id)) return current.filter(item => item !== id);
  if (current.length === limit) return null;
  return [...current, id];
}

const msDay = 86_400_000;
export const isoDay = (date: Date) => date.toISOString().slice(0, 10);
export const parseDay = (date: string) => new Date(`${date}T00:00:00.000Z`);
export const shiftDay = (date: string, days: number) => isoDay(new Date(parseDay(date).getTime() + days * msDay));
export const todayInBaku = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Baku' }).format(new Date());
export const validDay = (date: string) => /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(parseDay(date).getTime()) && isoDay(parseDay(date)) === date;
export const isUnavailable = (date: string, seed: number) => {
  const rotation = (Math.floor(parseDay(date).getTime() / msDay) + seed) % 19;
  return rotation === 4 || rotation === 5 || rotation === 13;
};

export function stay(villa: Villa, start: string, end: string, today: string) {
  if (!validDay(start) || !validDay(end) || start < today || end <= start) return null;
  const nights = Math.round((parseDay(end).getTime() - parseDay(start).getTime()) / msDay);
  if (nights > 30 || Array.from({ length: nights }, (_, offset) => shiftDay(start, offset)).some(day => isUnavailable(day, villa.availabilitySeed))) return null;
  return { nights, total: nights * villa.price };
}

export const siteUrl = 'https://rent-demo2.tagiyevdev.site';
export const listPages = ['villas', 'destinations', 'experiences', 'architecture', 'gallery', 'availability', 'favorites', 'compare', 'about', 'philosophy', 'journal', 'contact', 'faq', 'privacy', 'terms', '404'] as const;
export const contentRoutes = [
  '', ...listPages, ...collections.map(item => `collections/${item}`),
  ...villas.map(item => `villas/${item.slug}`),
  ...destinations.map(item => `destinations/${item.slug}`),
  ...articles.map(item => `journal/${item.slug}`)
];
