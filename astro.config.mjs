/*
Program name : astro.config.mjs
Description  : Astro settings: the site address, .html file names and Tailwind CSS.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
*/

import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/* The site lives at evanexanes.com. Each page builds to <name>.html, the way
   today's files are named, so no address changes. Tailwind runs as a Vite plugin. */
export default defineConfig({
  site: 'https://evanexanes.com',
  build: { format: 'file' },
  vite: { plugins: [tailwindcss()] },
});
