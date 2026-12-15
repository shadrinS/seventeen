# Seventeen — сайт агентства недвижимости

Сайт бутик-агентства Seventeen (Паттайя и Бангкок). Статический сайт на [Astro](https://astro.build): быстрые страницы, мета-теги, sitemap и разметка schema.org для поисковиков. Весь контент лежит файлами в репозитории — отдельной админки нет.

## Где что лежит

| Что | Где |
| --- | --- |
| Объекты (проекты, квартиры, виллы) | `src/content/properties/<адрес-страницы>.md` |
| Гайды (статьи) | `src/content/guides/<адрес-страницы>.md` |
| Услуги | `src/content/services/<адрес-страницы>.md` |
| Контакты, меню, название | `src/config.ts` |
| Тексты разделов «Паттайя» и «Бангкок» | `src/lib/cityCopy.ts` |
| Цвета и шрифты | `src/styles/global.css` |

Имя файла становится адресом страницы: `src/content/properties/riviera-jomtien.md` → `/objects/riviera-jomtien/`.

### Объект

```md
---
title: Riviera Jomtien
city: pattaya            # pattaya | bangkok
type: novostroyki        # novostroyki | vtorichnyy-rynok | doma-i-villy
district: Джомтьен
summary: Кондоминиум у пляжа Джомтьен...   # для карточки и Google
priceFromTHB: 3500000    # или priceNote: "по запросу"
completion: IV кв. 2027
developer: ...
images:
  - { src: pattaya/riviera-jomtien/01.jpg, alt: Вид на бассейн }
featured: true           # показать на главной
draft: false             # true = черновик, на сайт не попадёт
---
Описание объекта в Markdown.
```

## Фотографии (Cloudflare R2)

Фото не храним в репозитории: они лежат в бакете Cloudflare R2. В контенте пишем путь внутри бакета (`pattaya/riviera-jomtien/01.jpg`), а адрес бакета задаётся переменной `PUBLIC_MEDIA_URL`. Можно также указать полную ссылку `https://...`.

## Запуск

Нужен Node.js 22.23+.

```sh
npm install
npm run dev     # http://localhost:4321, черновики видны
npm run build   # готовый сайт в dist/
```

## Публикация (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `dist`
- Переменные: `NODE_VERSION=22.23.5`, `SITE_URL=https://<домен>`, `PUBLIC_MEDIA_URL=https://<адрес R2>`

После покупки домена поменять `SITE_URL` — от него зависят canonical-ссылки и sitemap.
