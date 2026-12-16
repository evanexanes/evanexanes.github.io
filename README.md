<div align="center">

# Evan Exanes | Developer portfolio

<p>This is the <code>feature/2_EPPE_customize_my_website</code> branch: archived <b>MOBPROG midterm</b> submission (<code>mobprog-midterm-submitted</code>)<br>Live deployments now serve <a href="https://github.com/evanexanes/evanexanes.github.io/tree/main"><code>main</code></a></p>

[![Live site](https://img.shields.io/badge/Live_site-evanexanes.github.io-222222?style=for-the-badge&logo=github&logoColor=white)](https://evanexanes.github.io/)

**Live site (`main`): [evanexanes.github.io](https://evanexanes.github.io/) · [evan-exanes-portfolio.vercel.app](https://evan-exanes-portfolio.vercel.app/)**

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?logo=tailwindcss&logoColor=38BDF8)

<img src="docs/readme-home.webp" alt="Home page of Evan Exanes' MOBPROG midterm portfolio" width="860">

</div>

## Branches and deployments

| Branch | Hosted on | Used for | Live site |
| --- | --- | --- | --- |
| [`main`](https://github.com/evanexanes/evanexanes.github.io/tree/main) | GitHub Pages (through `gh-pages`) and Vercel | Source code: WEBPROG and professional website | [evanexanes.github.io](https://evanexanes.github.io/) · [evan-exanes-portfolio.vercel.app](https://evan-exanes-portfolio.vercel.app/) |
| [`gh-pages`](https://github.com/evanexanes/evanexanes.github.io/tree/gh-pages) | GitHub Pages | Built files only, created automatically | [evanexanes.github.io](https://evanexanes.github.io/) |
| [`feature/2_EPPE_customize_my_website`](https://github.com/evanexanes/evanexanes.github.io/tree/feature/2_EPPE_customize_my_website) **(you are here)** | Archived branch (`mobprog-midterm-submitted`) | MOBPROG midterm submission | — |

## Branch status

This branch holds the submitted MOBPROG midterm snapshot (`mobprog-midterm-submitted`). Production on both GitHub Pages and Vercel (`evan-exanes-portfolio.vercel.app`) now serves [`main`](https://github.com/evanexanes/evanexanes.github.io/tree/main); [`vercel.json`](vercel.json) sends every route to `index.html`, so a page still loads when opened or refreshed directly.

## Development

Use Node 26 and run `npm ci` to install the project.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm test` | Run the test suite |
| `npm run lint` | Check source code |
| `npm run check:headers` | Check file headers |
| `npm run check:concepts` | Check the course concept list |
| `npm run build` | Build the site and deep links |
| `npm run preview` | Serve the production build locally |

The stylesheet uses Tailwind 3.4.19. The W3C CSS level 3 + SVG checker reported 19 errors for the initial Tailwind 4 build and zero for the 3.4 build.

## Component map

`App.jsx` connects the page routes. Page components live in `src/pages/` and shared components in `src/components/`. `ContactForm.jsx` implements the Guestbook form.

Author: Evan Prens P. Exanes
