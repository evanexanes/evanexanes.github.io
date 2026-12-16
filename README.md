<div align="center">

# Evan Exanes | Developer portfolio

<p>This is the <code>feature/2_EPPE_customize_my_website</code> branch: deployed on <b>Vercel</b><br>MOBPROG midterm</p>

[![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://evan-exanes-portfolio-git-feature-2eppecusto-96a274-evan-exanes.vercel.app/)

**Live site: [MOBPROG on Vercel](https://evan-exanes-portfolio-git-feature-2eppecusto-96a274-evan-exanes.vercel.app/)**

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?logo=tailwindcss&logoColor=38BDF8)

<a href="https://evan-exanes-portfolio-git-feature-2eppecusto-96a274-evan-exanes.vercel.app/"><img src="docs/readme-home.webp" alt="Home page of Evan Exanes' portfolio" width="860"></a>

</div>

## Branches and deployments

| Branch | Hosted on | Used for | Live site |
| --- | --- | --- | --- |
| [`main`](https://github.com/evanexanes/evanexanes.github.io/tree/main) | GitHub Pages | WEBPROG and professional website | [evanexanes.github.io](https://evanexanes.github.io/) |
| [`feature/2_EPPE_customize_my_website`](https://github.com/evanexanes/evanexanes.github.io/tree/feature/2_EPPE_customize_my_website) **(you are here)** | Vercel | MOBPROG | [MOBPROG site](https://evan-exanes-portfolio-git-feature-2eppecusto-96a274-evan-exanes.vercel.app/) |

## How this branch is deployed

Vercel builds this branch. [`vercel.json`](vercel.json) sends every route to `index.html`, so a page still loads when it is opened or refreshed directly.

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
