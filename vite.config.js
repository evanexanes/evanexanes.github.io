/*
Program name : vite.config.js
Description  : Configure the deployment base, CSS bundle and browser tests.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Pages supplies its repository prefix at build time.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  build: { cssCodeSplit: false },
  test: { environment: 'jsdom', setupFiles: ['./src/test/setup.js'], css: false },
})
