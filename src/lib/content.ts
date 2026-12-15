import { getCollection, type CollectionEntry } from 'astro:content';
import { MEDIA_URL } from '../config';

// SHOW_DRAFTS=1 — показать черновики в сборке (для предпросмотра)
const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

export async function getProperties() {
  const all = await getCollection('properties', ({ data }) => showDrafts || !data.draft);
  return all.sort((a, b) => Number(b.data.featured) - Number(a.data.featured) || a.data.title.localeCompare(b.data.title, 'ru'));
}

export async function getGuides() {
  const all = await getCollection('guides', ({ data }) => showDrafts || !data.draft);
  return all.sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}

export async function getServices() {
  const all = await getCollection('services');
  return all.sort((a, b) => a.data.order - b.data.order);
}

export type Property = CollectionEntry<'properties'>;
export type Guide = CollectionEntry<'guides'>;

/** Полный адрес фото: http-ссылки как есть, пути — из бакета R2. */
export function mediaUrl(src: string) {
  if (/^https?:\/\//.test(src) || src.startsWith('/')) return src;
  return MEDIA_URL ? `${MEDIA_URL}/${src.replace(/^\//, '')}` : '';
}

const thb = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 });
export function formatPrice(p: Property['data']) {
  if (p.priceTHB) return `${thb.format(p.priceTHB)} ฿`;
  if (p.priceFromTHB) return `от ${thb.format(p.priceFromTHB)} ฿`;
  return p.priceNote ?? 'по запросу';
}

const dateFmt = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
export const formatDate = (d: Date) => dateFmt.format(d);
