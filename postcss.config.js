/*
Program name : postcss.config.js
Description  : Compile Tailwind directives through PostCSS.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

// Apply the utility generator during Vite builds.
export default { plugins: { tailwindcss: {} } }
