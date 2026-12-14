/*
Program name : tailwind.config.js
Description  : Expose theme tokens and generate only the used utilities.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Follow the reference layout       EPPE
2026-12-14    Style with Tailwind utilities     EPPE
*/

// Match the names shared by utility classes and the active theme.
const palette = ['bg', 'surface', 'tint', 'ink', 'muted', 'accent', 'accent-hover', 'accent-active', 'visited', 'on-accent', 'line', 'field-border', 'danger', 'success']

// Keep browser resets local and omit unused opacity controls.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  corePlugins: {
    preflight: false, textOpacity: false, backgroundOpacity: false,
    borderOpacity: false, divideOpacity: false, placeholderOpacity: false, ringOpacity: false,
  },
  theme: {
    screens: { sm: '40em', md: '48em', lg: '64em' },
    extend: {
      colors: Object.fromEntries(palette.map(name => [name, 'var(--' + name + ')'])),
      fontFamily: { display: ['var(--font-display)'], body: ['var(--font-body)'] },
    },
  },
}
