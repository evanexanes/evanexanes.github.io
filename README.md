# Evan Exanes | Developer portfolio

A personal portfolio built with React, Vite and Tailwind for MOBPROG and WEBPROG.

[Live portfolio on GitHub Pages](https://evanexanes.github.io/portfolio/)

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
