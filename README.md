# Pangasinan Heritage Digital Showcase

**Project Title:** Pangasinan Heritage Digital Showcase

**Student Name:** Mj Villena

**Selected Framework:** Vue with Nuxt 3 (Static Site Generation)

**Live Website:**
https://urfavvmj.github.io/pangasinan-heritage-showcase/

---

Elective 4 (Special Topics in IT) · Activity 2 · Instructor: Rey Molano

A mobile-first, accessible showcase of Pangasinan's heritage sites (Hundred Islands, Cape Bolinao
Lighthouse, Balungao Hot Spring and more), built with the Atomic Design component library from
Activity 1.1 and deployed as a static (JAMstack) site on GitHub Pages.

## Pages

| Page | Live address |
|---|---|
| Home (search and filter) | https://urfavvmj.github.io/pangasinan-heritage-showcase/ |
| Site detail (6 pages) | e.g. https://urfavvmj.github.io/pangasinan-heritage-showcase/sites/hundred-islands/ |
| About | https://urfavvmj.github.io/pangasinan-heritage-showcase/about/ |
| Design System (every component) | https://urfavvmj.github.io/pangasinan-heritage-showcase/design-system/ |

## Static Site Generation (Deliverable 2.1)

`npm run generate` pre-renders every route to plain HTML at build time (9 pages, crawled
automatically from the links). The output in `.output/public` is a folder of static files with no
server code, ready for GitHub Pages.

- Uses the Activity 1.1 components (atoms, molecules, organisms) unchanged.
- Keeps the responsive, mobile-first design (320px phones to desktops).
- Works from a sub-folder: the build sets `NUXT_APP_BASE_URL=/pangasinan-heritage-showcase/`, and
  `composables/useAssetUrl.ts` adds that base to images and the favicon.

## Deployment (Deliverable 2.2)

`.github/workflows/deploy.yml` runs on every push to `main`: it installs the packages, runs
`npm run generate` with the repository's base path and publishes `.output/public` to GitHub Pages.

## Run it on your computer

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static site in .output/public
```

## Project structure (Atomic Design)

```
assets/css/tokens.css      ATOM: colour, type, spacing and motion tokens
components/atoms/          BaseButton, BaseText, BaseIcon, BaseImage, ColorSwatch
components/molecules/      HeritageCard, SearchForm, NavItem
components/organisms/      HeritageGrid, HeaderNav
composables/               useSites (data), useAssetUrl (base path for assets)
data/sites.json            site content, separate from the UI
pages/                     index, about, design-system, sites/[slug]
.github/workflows/         deploy.yml (GitHub Pages)
```

## Lighthouse results (live site, Deliverable 2.3)

| Category | Target | Score |
|---|---|---|
| Performance | ≥ 80 | _fill in_ |
| Accessibility | ≥ 85 | _fill in_ |
| Best Practices | ≥ 85 | _fill in_ |
| SEO | ≥ 90 | _fill in_ |

Images are original placeholder illustrations; replace them with licensed photos from the
Pangasinan Provincial Tourism Office.
