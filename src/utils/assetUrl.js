/*
Program name : assetUrl.js
Description  : Resolve public assets and routing under either host base.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

// Strip the trailing slash for React Router, preserving the root route.
export function routerBasename(base = import.meta.env.BASE_URL) {
  return base.replace(/\/+$/, '') || '/'
}

// Keep public images under the repository path even on nested routes.
export function assetUrl(path, base = import.meta.env.BASE_URL) {
  return base.replace(/\/+$/, '') + '/' + path.replace(/^\/+/, '')
}
