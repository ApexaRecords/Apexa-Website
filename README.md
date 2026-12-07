# Apexa Website

Portfolio and landing site for the Apexa art collective, built with [Astro](https://astro.build).

## Run it locally

You need Node.js 22.23.4 or newer (`.nvmrc` pins the version we use; with nvm run `nvm use`).

```sh
npm install      # once, and after package.json changes
npm run dev      # local dev server at http://localhost:4321, reloads on save
npm run check    # type-check .astro and .ts files
npm run build    # build the static site into ./dist
npm run preview  # serve ./dist locally to test the real build
```

## What's in the repo

| Path | What it is |
| --- | --- |
| `src/pages/` | Every `.astro` file here becomes a page. `index.astro` is `/`. |
| `public/` | Files copied as-is to the site root (favicon, robots.txt). |
| `astro.config.mjs` | Astro settings. |
| `tsconfig.json` | TypeScript settings (Astro's strict preset). |
| `.nvmrc` | Node version used locally and in CI. |

More structure (layouts, components, content, CI, deploy) is added step by step in later pull requests.
