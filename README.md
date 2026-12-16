<div align="center">

# Evan Exanes | Developer portfolio

<p>This is the <code>main</code> branch: the <b>source code</b>, published on GitHub Pages through <code>gh-pages</code><br>WEBPROG and my professional website</p>

[![Deployed on GitHub Pages](https://img.shields.io/badge/Deployed_on-GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white)](https://evanexanes.github.io/)

**Live site: [evanexanes.github.io](https://evanexanes.github.io/)**

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?logo=tailwindcss&logoColor=38BDF8)

<a href="https://evanexanes.github.io/"><img src="docs/readme-home.webp" alt="Home page of Evan Exanes' portfolio" width="860"></a>

</div>

## Branches and deployments

| Branch | Hosting | Used for | Live site |
| --- | --- | --- | --- |
| [`main`](https://github.com/evanexanes/evanexanes.github.io/tree/main) **(you are here)** | GitHub Pages (through `gh-pages`) and Vercel | Source code: WEBPROG and professional website | [evanexanes.github.io](https://evanexanes.github.io/) · [evan-exanes-portfolio.vercel.app](https://evan-exanes-portfolio.vercel.app/) |
| [`gh-pages`](https://github.com/evanexanes/evanexanes.github.io/tree/gh-pages) | GitHub Pages | Built files only, created automatically | [evanexanes.github.io](https://evanexanes.github.io/) |
| [`feature/2_EPPE_customize_my_website`](https://github.com/evanexanes/evanexanes.github.io/tree/feature/2_EPPE_customize_my_website) | Vercel | MOBPROG | [MOBPROG site](https://evan-exanes-portfolio-git-feature-2eppecusto-96a274-evan-exanes.vercel.app/) |

## How this branch is deployed

Changes are made on a short-lived branch and merged into `main` through a pull request. A push to `main` runs [`deploy.yml`](.github/workflows/deploy.yml), which checks, tests and builds the site, then writes the result to the [`gh-pages`](https://github.com/evanexanes/evanexanes.github.io/tree/gh-pages) branch. GitHub Pages publishes from `gh-pages`, so `main` holds source code only.

## Development

Use Node 26 and run `npm ci` to install the project.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm test` | Run the test suite |
| `npm run lint` | Check source code |
| `npm run check:headers` | Check file headers |
| `npm run build` | Build the site and deep links |
| `npm run preview` | Serve the production build locally |

The stylesheet uses Tailwind 3.4.19. The W3C CSS level 3 + SVG checker reported 19 errors for the initial Tailwind 4 build and zero for the 3.4 build.

## Component map

`App.jsx` connects the page routes. Page components live in `src/pages/` and shared components in `src/components/`.

Author: Evan Prens P. Exanes

## Home video

The Home video is drawn with Remotion from screenshots in `public/gallery/`. Its source is in `video/`, with its own dependencies. To render it again, run `npm install` and then `npm run render` inside `video/`.

## Faults pictures

The four pictures in `public/faults/` are generated desk scenes (`art/faults/scene-*.jpg`) with real screenshots from `public/` placed on the screens. To build them again, install Pillow and run `python3 art/faults/compose.py` from the repository root.

The two report pages in `public/proof/report-page-*.webp` are drawn from `src/data/sampleReport.js`. To draw them again after a reading changes, run `python3 art/proof/pages.py` from the repository root (Pillow and Chrome or Chromium needed).
