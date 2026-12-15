# Seventeen site — notes for Claude

The owner (Степан) never edits code by hand; Claude makes all changes. Reply to him in Russian, plainly.

- Astro static site. Content = Markdown in `src/content/{properties,guides,services}` (schemas in `src/content.config.ts`). Settings/menu/contacts in `src/config.ts`.
- Design source: "bold" mockup (Unbounded + Inter, black pill buttons, accent #D9482B; #B83A20 for small accent text on light bg for contrast).
- Voice: company «мы», not founder-centric. Approved hero H1 in `src/pages/index.astro` must stay exact.
- Media lives in Cloudflare R2; content stores bucket paths, `mediaUrl()` prefixes `PUBLIC_MEDIA_URL`. Don't commit photos to the repo.
- `draft: true` entries show only in `npm run dev`, never in production builds.
- Don't invent facts, prices or stats: use `[PLACEHOLDER]` text and ask.
- Before a PR: `npm run build` and `npx astro check` must pass.
- Hosting: Cloudflare Pages project "seventeen" builds `main` → https://seventeen-4ek.pages.dev. Photos: R2 bucket `seventeen-media`, public URL in `PUBLIC_MEDIA_URL` (set in Pages).
- R2 free tier is 10 GB storage. Степан must be warned BEFORE usage nears the limit so he is never charged. Compress photos (WebP, ~1600px long side, ~200–300 KB) before upload.
