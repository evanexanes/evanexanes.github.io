/*
Program name : canHydrate.js
Description  : Say when built markup may be reused.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
*/

// Markup is reused only for the address it was built for. A query changes what is shown, and an
// unknown address is answered by a page that was built for another one.
export function canHydrate(root, location) {
  const trim = path => path.replace(/\/+$/, '') || '/'
  const route = root.dataset.route
  return Boolean(root.firstElementChild) && route !== undefined && !location.search && trim(location.pathname) === trim(route)
}
