/*
Program name : islands.mjs
Description  : The island manifest: every component that ships JavaScript, on which pages, and why.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-07    Squash for launch                 EPPE
*/

import { SITEMAP_PAGES } from './pages.mjs';

/* Every `client:` directive in src/, with the pages it ships on and the reason it needs JavaScript. */
export const ISLANDS = [
  {
    component: 'Navbar',
    directive: 'load',
    pages: SITEMAP_PAGES,
    reason:
      'The menu button, the theme switch and the focus return on Escape need script at first paint. The links stay in the HTML, so the page still navigates with JavaScript off.',
  },
  {
    component: 'ProjectGrid',
    directive: 'visible',
    pages: ['index'],
    reason:
      'The category filter and the search box change the cards on screen. It loads only when scrolled into view, because it sits below the first screen; the cards are already in the HTML.',
  },
  {
    component: 'RepoList',
    directive: 'visible',
    pages: ['index'],
    reason:
      'The public repository list is fetched from GitHub only after a click, so no third-party request is made before the visitor asks for it. It loads when scrolled into view.',
  },
];

/* Returns how many islands the given page slug must ship. */
export function expectedIslands(slug) {
  return ISLANDS.filter((island) => island.pages.includes(slug)).length;
}
