/*
Program name : credits.js
Description  : Credit every package, font, lesson, picture and tool used.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    List the new typefaces            EPPE
2026-12-10    Credit the two brand fonts        EPPE
2026-12-10    Credit my portrait                EPPE
2026-12-10    Credit the hero photo             EPPE
2026-12-10    Credit the cut-out tool           EPPE
2026-12-10    Credit the tool logos             EPPE
2026-12-10    Credit the school seals           EPPE
2026-12-11    Remove gallery and guestbook      EPPE
2026-12-11    Credit the hero video             EPPE
2026-12-11    Credit the faults pictures        EPPE
2026-12-11    Credit the step pictures          EPPE
2026-12-11    Credit the report pages           EPPE
2026-12-11    Credit the fit card pictures      EPPE
*/

// kind is one of package, font, learning, asset or tool.
export const credits = [
  { kind: 'package', name: 'react', usedFor: 'Components, state and hooks', licence: 'MIT', url: 'https://react.dev/' },
  { kind: 'package', name: 'react-dom', usedFor: 'Rendering to the page and the modal portal', licence: 'MIT', url: 'https://react.dev/reference/react-dom' },
  { kind: 'package', name: 'react-router-dom', usedFor: 'Page routes without reloads', licence: 'MIT', url: 'https://reactrouter.com/' },
  { kind: 'package', name: 'vite', usedFor: 'Development server and production build', licence: 'MIT', url: 'https://vite.dev/' },
  { kind: 'package', name: '@vitejs/plugin-react', usedFor: 'JSX support in Vite', licence: 'MIT', url: 'https://github.com/vitejs/vite-plugin-react' },
  { kind: 'package', name: 'tailwindcss', usedFor: 'Utility classes and the base layer', licence: 'MIT', url: 'https://v3.tailwindcss.com/' },
  { kind: 'package', name: 'postcss', usedFor: 'Running Tailwind during the build', licence: 'MIT', url: 'https://postcss.org/' },
  { kind: 'package', name: 'sass', usedFor: 'The school badge styles', licence: 'MIT', url: 'https://sass-lang.com/' },
  { kind: 'package', name: 'vitest', usedFor: 'Unit and component tests', licence: 'MIT', url: 'https://vitest.dev/' },
  { kind: 'package', name: 'jsdom', usedFor: 'A browser page for the tests', licence: 'MIT', url: 'https://github.com/jsdom/jsdom' },
  { kind: 'package', name: '@testing-library/react', usedFor: 'Rendering components in tests', licence: 'MIT', url: 'https://testing-library.com/docs/react-testing-library/intro/' },
  { kind: 'package', name: '@testing-library/dom', usedFor: 'Finding elements by role and label in tests', licence: 'MIT', url: 'https://testing-library.com/docs/dom-testing-library/intro/' },
  { kind: 'package', name: '@testing-library/jest-dom', usedFor: 'Readable test assertions', licence: 'MIT', url: 'https://github.com/testing-library/jest-dom' },
  { kind: 'package', name: '@testing-library/user-event', usedFor: 'Typing and clicking in tests', licence: 'MIT', url: 'https://testing-library.com/docs/user-event/intro/' },
  { kind: 'package', name: 'oxlint', usedFor: 'Checking the code for mistakes', licence: 'MIT', url: 'https://oxc.rs/docs/guide/usage/linter.html' },
  { kind: 'font', name: 'Newsreader', usedFor: 'Headings', licence: 'SIL Open Font License 1.1', url: 'https://fonts.google.com/specimen/Newsreader' },
  { kind: 'font', name: 'IBM Plex Sans', usedFor: 'Body text and buttons', licence: 'SIL Open Font License 1.1', url: 'https://fonts.google.com/specimen/IBM+Plex+Sans' },
  { kind: 'learning', name: 'React documentation', usedFor: 'Hooks, portals, forwardRef and lazy loading', licence: 'Reference', url: 'https://react.dev/learn' },
  { kind: 'learning', name: 'MDN Web Docs', usedFor: 'The dialog element, forms and CSS', licence: 'Reference', url: 'https://developer.mozilla.org/' },
  { kind: 'learning', name: 'W3Schools React tutorial', usedFor: 'The MOBPROG class exercises', licence: 'Reference', url: 'https://www.w3schools.com/react/' },
  { kind: 'learning', name: 'LinkedIn Learning: React Essential Training', usedFor: 'Components, props and state', licence: 'Course', url: 'https://www.linkedin.com/learning/search?keywords=React%20Essential%20Training' },
  { kind: 'asset', name: 'Simple Icons', usedFor: 'Tool logos on About', licence: 'CC0 1.0', url: 'https://simpleicons.org' },
  { kind: 'asset', name: 'Home video, drawn with Remotion from my screenshots', usedFor: 'Home hero', licence: 'Remotion free license for individuals', url: 'https://www.remotion.dev/docs/terms' },
  { kind: 'asset', name: 'Four desk scenes generated with Canva, with my screenshots on the screens', usedFor: 'The four faults on Home', licence: 'Canva AI image', url: 'https://www.canva.com/' },
  { kind: 'asset', name: 'Two desk scenes generated with Canva, one with my screenshot on the screen', usedFor: 'The Fix and rebuild steps on Home', licence: 'Canva AI image', url: 'https://www.canva.com/' },
  { kind: 'asset', name: 'Four small business scenes generated with Canva, one with my screenshot on the screen', usedFor: 'Who this is for on Home', licence: 'Canva AI image', url: 'https://www.canva.com/' },
  { kind: 'asset', name: 'Two report pages drawn from my own Sample Fix readings', usedFor: 'Proof section on Home', licence: 'My own work', url: 'https://github.com/evanexanes/corporate-website' },
  { kind: 'asset', name: 'Seals of Asia Pacific College and Monlimar Development Academy', usedFor: 'Education on About', licence: 'Property of each school', url: 'https://www.apc.edu.ph/' },
  { kind: 'asset', name: 'My portrait photograph', usedFor: 'Home and About', licence: 'My own photo', url: 'https://github.com/evanexanes' },
  { kind: 'asset', name: 'Screenshots of my own sites and school projects', usedFor: 'Work cards and page pictures', licence: 'My own work', url: 'https://github.com/evanexanes' },
  { kind: 'tool', name: 'rembg', usedFor: 'Removing the portrait background', licence: 'MIT License', url: 'https://github.com/danielgatis/rembg' },
  { kind: 'tool', name: 'Pillow', usedFor: 'Placing screenshots on the desk scenes', licence: 'MIT-CMU', url: 'https://python-pillow.org/' },
  { kind: 'tool', name: 'GitHub Pages and GitHub Actions', usedFor: 'Hosting and the build pipeline', licence: 'Service', url: 'https://pages.github.com/' },
  { kind: 'tool', name: 'Vercel', usedFor: 'Second host for the same build', licence: 'Service', url: 'https://vercel.com/' },
  { kind: 'tool', name: 'W3C Markup and CSS validators', usedFor: 'Checking the HTML and CSS', licence: 'Service', url: 'https://validator.w3.org/' },
  { kind: 'tool', name: 'Claude, ChatGPT and Gemini', usedFor: 'Planning, code, copy drafts and debugging', licence: 'Service', url: 'https://claude.ai/' },
]

// Group headings for the credits tables, in reading order.
export const creditGroups = [
  { kind: 'package', title: 'Packages' },
  { kind: 'font', title: 'Fonts' },
  { kind: 'learning', title: 'Learning resources' },
  { kind: 'asset', title: 'Pictures' },
  { kind: 'tool', title: 'Hosting and tools' },
]
