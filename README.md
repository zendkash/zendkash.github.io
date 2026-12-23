# Zendai Kashino's Personal Website

This repository contains the source code for Zendai Kashino's personal academic and professional website, available at [https://kashino.info/](https://kashino.info/).

## About

This website serves as a portfolio for Zendai Kashino, an AI/ML Engineer. It includes information about his professional experience, education, publications, and other projects. The site is bilingual, with content available in both English (`/`) and Japanese (`/jp/`).

The website is built with [Astro](https://astro.build/) and outputs static HTML/CSS by default, with standalone interactive experiments under `/playground/`.

## Content & Data

- **Structured data (`src/data/`)**: YAML files validated by Zod in `src/content.config.ts` (`publications.yaml`, `experience.yaml`, `education.yaml`, `playground.yaml`). These power both the static pages and build-time JSON endpoints (`/data/publications.json`, `/data/cv.json`).
- **Long-form pages (`src/content/pages/`)**: Co-located bilingual Markdown (`home`, `autonomous-wisar`, `other`, `contact`).
- **Playground (`src/pages/playground/` & `public/playground/`)**: Experimental interactive web apps (currently `/playground/boids/`).

## Development

Requires Node.js 22+ and `npm`.

```bash
git clone https://github.com/zendkash/zendkash.github.io.git
cd zendkash.github.io
npm install
npm run dev      # Start local dev server
npm run check    # Run Astro / TypeScript checks
npm run build    # Build static site into dist/
npm run preview  # Preview dist/ locally
```

## Deployment

Deployment is handled automatically by GitHub Actions (`.github/workflows/deploy.yml`). When changes are pushed to the `master` branch, the workflow builds the site with Astro and deploys `dist/` to GitHub Pages via `actions/deploy-pages@v4`.

## License

The content of this website is licensed under the [MIT license](LICENSE.md).