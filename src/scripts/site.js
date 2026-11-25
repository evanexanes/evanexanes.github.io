/*
Program name : site.js
Description  : Starts every page module, each in its own try.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
2026-11-26    Start the five page modules       EPPE
*/

import { initMenu } from './menu.js';
import { initTheme, safeStorage } from './theme.js';
import { initMaps } from './map.js';
import { initFaq } from './faq.js';
import { initCertificates } from './certificates.js';
import { initStats } from './stats.js';
import { initContactForm } from './contact-form.js';

/* Executes a list of initializer callbacks, isolating errors and returning the success count. */
export function runAll(inits, onError = (e) => console.error(e)) {
  let count = 0;
  for (const init of inits) {
    try {
      init();
      count += 1;
    } catch (e) {
      onError(e);
    }
  }
  return count;
}

/* Names of all interactive page modules in execution order. */
export const MODULES = ['menu', 'theme', 'maps', 'faq', 'certificates', 'stats', 'contact-form'];

/* Initializes all registered modules on the given document and window. */
export function startAll(doc, win) {
  return runAll([
    () => initMenu(doc, win),
    () => initTheme(doc, safeStorage(win)),
    () => initMaps(doc),
    () => initFaq(doc),
    () => initCertificates(doc, win),
    () => initStats(doc, win),
    () => initContactForm(doc, win && win.fetch ? win.fetch.bind(win) : undefined),
  ]);
}

// Automatically initialize page modules when loaded in a browser environment.
if (typeof document !== 'undefined') {
  if (document.readyState !== 'loading') {
    startAll(document, window);
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      startAll(document, window);
    });
  }
}
