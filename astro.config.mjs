/*
Program name : astro.config.mjs
Description  : Astro settings: the site address, .html file names and Tailwind CSS.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-11-22    Site address from address.mjs     EPPE
*/

import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { SITE } from './src/site/address.mjs';

/* The site's address comes from src/site/address.mjs. Each page builds to <name>.html,
   the way today's files are named, so no address changes. Tailwind runs as a Vite plugin. */
export default defineConfig({
  site: SITE,
  build: { format: 'file' },
  vite: { plugins: [tailwindcss()] },
});
