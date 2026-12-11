# troniti.com

Public landing site for **[troniti](https://troniti.com)** — a non-custodial TRON yield-management service.

troniti maximizes the TRX-denominated yield on staked TRX — claiming voting rewards,
restaking, re-voting, and renting out idle energy — through a restricted on-chain permission
that **can never move the client's funds**. The client keeps custody at all times.

## Tech Stack

- [Astro](https://astro.build) 7 — static site generator
- [Tailwind CSS](https://tailwindcss.com) v4 — styling (design tokens in `src/styles/global.css`)

## Development

```bash
nvm use            # Node.js 24, from .nvmrc
npm install
npm run dev        # dev server at localhost:4321
```

## Build

```bash
npm run build      # static output → dist/
npm run preview    # preview the production build locally
npm run astro check  # type-check .astro files
```

## Deploy

Cloudflare Pages (project `troniti-web`) — builds and deploys on push to `main`: `npm run build`,
output `dist/`, Node from [.nvmrc](.nvmrc). Response headers, HSTS among them, are in
[public/_headers](public/_headers). Keep `site:` in [astro.config.mjs](astro.config.mjs) in sync
with the domain.

## Structure

- `src/pages/[...lang]/` — one file per kind of page, built once per language: English at the root,
  Russian under `/ru/` ([docs/i18n.md](docs/i18n.md)). The 404s: `src/pages/404.astro` and `src/pages/[lang]/404.astro`
- `src/i18n/` — the dictionaries (`en.js`, `ru.js`) and `L`, through which every word and number on the site is written
- `src/pages/llms.txt.ts` — `/llms.txt` for AI assistants: the offer and the day's energy prices, written at build time
- `src/content/learn/` — the articles: English at `<slug>.md`, other languages at `<lang>/<slug>.md`
- `src/layouts/BaseLayout.astro` — HTML shell: head meta, OpenGraph, hreflang, fonts
- `src/components/` — one component per section
- `src/styles/global.css` — design tokens (`@theme` CSS variables)
- `integrations/` — each page's `lastmod` for the sitemaps (one sitemap per language)
- `qa/` — browser checks of the built site in every language, and a build-to-build comparison
  ([docs/i18n.md](docs/i18n.md), "Checking a language")
