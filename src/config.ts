// Главные настройки сайта. Всё, что меняется редко, — здесь.

export const SITE = {
  name: 'Seventeen',
  shortName: '17',
  legalName: 'Seventeen Co., Ltd.',
  tagline: 'Агентство недвижимости в Паттайе и Бангкоке',
  description:
    'Seventeen — бутик-агентство недвижимости в Паттайе и Бангкоке. Подберём, проверим и оформим квартиру или дом под ключ, в том числе дистанционно.',
  locale: 'ru_RU',
  lang: 'ru',
};

// Контакты. Пустая строка = кнопка ведёт на страницу контактов.
export const CONTACTS = {
  whatsapp: '', // например: https://wa.me/66XXXXXXXXX
  telegram: '', // например: https://t.me/seventeen_agency
  phone: '', // например: +66 XX XXX XXXX
  email: '', // например: hello@seventeen-thailand.com
  address: 'Паттайя, Таиланд',
};

// Фото хранятся в Cloudflare R2. В контенте пишем путь внутри бакета,
// например "pattaya/riviera/01.jpg", а сайт сам подставит адрес бакета.
export const MEDIA_URL = (import.meta.env.PUBLIC_MEDIA_URL ?? '').replace(/\/$/, '');

export const CITIES = {
  pattaya: { name: 'Паттайя', in: 'в Паттайе', of: 'Паттайи', slug: 'pattaya' },
  bangkok: { name: 'Бангкок', in: 'в Бангкоке', of: 'Бангкока', slug: 'bangkok' },
} as const;
export type CityKey = keyof typeof CITIES;

export const PROPERTY_TYPES = {
  novostroyki: { name: 'Новостройки', one: 'Новостройка' },
  'vtorichnyy-rynok': { name: 'Вторичный рынок', one: 'Вторичный рынок' },
  'doma-i-villy': { name: 'Дома и виллы', one: 'Дом / вилла' },
} as const;
export type PropertyTypeKey = keyof typeof PROPERTY_TYPES;

// Какие типы есть в каком городе (так устроено меню).
export const CITY_TYPES: Record<CityKey, PropertyTypeKey[]> = {
  pattaya: ['novostroyki', 'vtorichnyy-rynok', 'doma-i-villy'],
  bangkok: ['novostroyki', 'vtorichnyy-rynok'],
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string; strong?: boolean }[] };

export const NAV: NavItem[] = [
  {
    label: 'Паттайя',
    href: '/pattaya/',
    children: [
      { label: 'Новостройки', href: '/pattaya/novostroyki/' },
      { label: 'Вторичный рынок', href: '/pattaya/vtorichnyy-rynok/' },
      { label: 'Дома и виллы', href: '/pattaya/doma-i-villy/' },
      { label: 'Всё о Паттайе →', href: '/pattaya/', strong: true },
    ],
  },
  {
    label: 'Бангкок',
    href: '/bangkok/',
    children: [
      { label: 'Новостройки', href: '/bangkok/novostroyki/' },
      { label: 'Вторичный рынок', href: '/bangkok/vtorichnyy-rynok/' },
      { label: 'Всё о Бангкоке →', href: '/bangkok/', strong: true },
    ],
  },
  {
    label: 'Услуги',
    href: '/uslugi/',
    children: [
      { label: 'Дистанционная покупка', href: '/uslugi/distantsionnaya-pokupka/' },
      { label: 'Проверка объекта и документов', href: '/uslugi/proverka-obekta-i-dokumentov/' },
      { label: 'Сдача в аренду и управление', href: '/uslugi/arenda-i-upravlenie/' },
      { label: 'Продажа вашей недвижимости', href: '/uslugi/prodazha-nedvizhimosti/' },
      { label: 'Как мы работаем →', href: '/kak-my-rabotaem/', strong: true },
    ],
  },
  { label: 'Гайды', href: '/gaidy/' },
  { label: 'О нас', href: '/o-nas/' },
];
