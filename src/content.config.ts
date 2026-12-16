import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Объекты: один файл = один проект/объект. src/content/properties/<slug>.md
const properties = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/properties' }),
  schema: z.object({
    title: z.string(),
    city: z.enum(['pattaya', 'bangkok']),
    type: z.enum(['novostroyki', 'vtorichnyy-rynok', 'doma-i-villy']),
    district: z.string(),
    summary: z.string(), // 1–2 предложения для карточки и meta description
    priceFromTHB: z.number().optional(), // цена от, в батах (проекты)
    priceTHB: z.number().optional(), // точная цена, в батах (конкретная квартира)
    bedrooms: z.string().optional(), // "Студия", "1 спальня", "3 спальни"
    floor: z.string().optional(),
    view: z.string().optional(),
    furnishing: z.string().optional(),
    fees: z.string().optional(), // кто платит налоги и сборы при переоформлении
    landSqm: z.string().optional(), // площадь участка (дома и виллы)
    priceNote: z.string().optional(), // например "по запросу"
    completion: z.string().optional(), // срок сдачи: "IV кв. 2027" или "Сдан"
    developer: z.string().optional(),
    mapQuery: z.string().optional(), // запрос для Google Карт, если название комплекса не находится
    units: z.string().optional(), // "студии, 1–2 спальни"
    areaSqm: z.string().optional(), // "24–68 м²"
    toBeach: z.string().optional(), // "600 м до пляжа"
    ownership: z.string().optional(), // "Фрихолд (иностранная квота)"
    features: z.array(z.string()).default([]),
    // Планировки новостройки с ценами застройщика: name "1 спальня", area "26–30 м²"
    layouts: z.array(z.object({ name: z.string(), area: z.string(), priceFromTHB: z.number(), priceToTHB: z.number().optional() })).default([]),
    images: z.array(z.object({ src: z.string(), alt: z.string() })).default([]), // путь в R2
    featured: z.boolean().default(false), // показать на главной
    draft: z.boolean().default(false), // черновик: виден только при разработке
    updated: z.coerce.date().optional(),
  }),
});

// Гайды: статьи для SEO. src/content/guides/<slug>.md
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    city: z.enum(['pattaya', 'bangkok', 'all']).default('all'),
    cover: z.object({ src: z.string(), alt: z.string() }).optional(),
    draft: z.boolean().default(false),
  }),
});

// Услуги: src/content/services/<slug>.md
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    menuTitle: z.string(),
    description: z.string(),
    lead: z.string(),
    order: z.number(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { properties, guides, services };
