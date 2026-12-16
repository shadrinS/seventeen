import { getCollection, type CollectionEntry } from 'astro:content';
import { MEDIA_URL } from '../config';

// SHOW_DRAFTS=1 — показать черновики в сборке (для предпросмотра)
const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

export async function getProperties() {
  const all = await getCollection('properties', ({ data }) => showDrafts || !data.draft);
  return recommend(all.sort((a, b) => a.data.title.localeCompare(b.data.title, 'ru')));
}

/** Объявления для каталогов: без квартир внутри проектов (они показываются на странице проекта). */
export async function getListings() {
  return (await getProperties()).filter((p) => !p.data.project);
}

const POPULAR = ['Пратамнак', 'Вонгамат', 'Джомтьен'];
/** Комплексы, которые Степан попросил не показывать вверху списка. */
const LOWER = ['Copacabana Coral Reef', 'Grand Solaire'];
/** Оценка «рекомендуемых»: фото, вид на море, популярный район, средняя цена. */
function score({ data: p }: Property) {
  const price = p.priceTHB ?? p.priceFromTHB ?? 0;
  let s = 0;
  if (p.featured) s += 100;
  if (LOWER.some((c) => p.title.includes(c))) s -= 8;
  s += p.images.length ? 4 + Math.min(p.images.length, 15) / 5 : -50;
  if (/мор/i.test(p.view ?? '')) s += 2;
  if (POPULAR.some((d) => p.district.includes(d))) s += 1.5;
  if (price >= 2_500_000 && price <= 10_000_000) s += 2;
  else if (price && (price < 1_500_000 || price > 25_000_000)) s -= 1.5;
  return s;
}
/** Порядок по умолчанию: по оценке, но вперемешку по районам, комплексам и типу. */
function recommend(items: Property[]) {
  const pool = items.map((it) => ({ it, s: score(it), cx: it.data.title.split(' — ')[1] ?? it.id }));
  const out: typeof pool = [];
  while (pool.length) {
    const recent = out.slice(-3);
    let best = 0, bestV = -Infinity;
    pool.forEach((c, i) => {
      let v = c.s;
      for (const r of recent) {
        if (r.cx === c.cx) v -= 4;
        if (r.it.data.district === c.it.data.district) v -= 2.5;
        if (r.it.data.bedrooms === c.it.data.bedrooms) v -= 0.5;
      }
      if (v > bestV) { bestV = v; best = i; }
    });
    out.push(pool.splice(best, 1)[0]);
  }
  return out.map((c) => c.it);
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
