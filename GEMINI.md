# Project Overview

This repository contains the source code for Zendai Kashino's personal academic and professional website, available at [https://kashino.info/](https://kashino.info/). It is bilingual (English at `/` and Japanese at `/jp/`) and built with [Astro](https://astro.build/) as a zero-JS static site by default, alongside standalone interactive experiments under `/playground/`.

## Building and Running

Requires Node.js 22+ and `npm`.

```bash
npm install
npm run dev      # Local dev server (http://localhost:4321)
npm run check    # TypeScript / Astro check
npm run build    # Static build into dist/
npm run preview  # Preview the built dist/ site
```

## Architecture & Conventions

* **Structured Data (`src/data/`):** Typed YAML collections validated via Zod in `src/content.config.ts`:
  * `publications.yaml` — local publication records (seeded once from Zotero; no runtime external API).
  * `experience.yaml` — work experience with `en` and `jp` fields side-by-side.
  * `education.yaml` — degrees, courses, and awards with `en` and `jp` fields side-by-side.
  * `playground.yaml` — metadata for experiments listed on `/playground/`.
* **Build-Time JSON Endpoints (`src/pages/data/`):** Generates `/data/publications.json` and `/data/cv.json` from the YAML collections at build time so `/playground/` apps stay automatically in sync with the static site.
* **Long-Form Prose (`src/content/pages/`):** Co-located bilingual Markdown files (`<slug>/en.md` and `<slug>/jp.md`) rendered by `src/components/MarkdownPage.astro`.
* **i18n (`src/i18n.ts`):** Uses Astro's built-in i18n routing (`en` default unprefixed, `jp` under `/jp/` with `<html lang="ja">`). Navigation order and UI labels live in `src/i18n.ts`.
* **Styling (`src/styles/`):** Poole + Hyde base styles with custom semantic overrides and CSS variables in `self.css`.
* **Playground (`public/playground/` and `src/pages/playground/`):** English-only interactive experiments (e.g., `/playground/boids/`), linked from `/other/` and `/jp/other/`.
* **Static Assets (`public/`):** `CNAME`, `favicon.ico`, active images in `public/images/`, and standalone apps in `public/playground/`.
* **Deployment:** `.github/workflows/deploy.yml` runs `npm ci` and `npm run build` on pushes to `master` and deploys `dist/` to GitHub Pages using `actions/deploy-pages@v4`.
