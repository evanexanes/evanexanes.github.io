/*
Program name : navLinks.js
Description  : Share routes and document titles across navigation and builds.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

// Header order follows the portfolio's reading order.
export const navLinks = [
  { path: '/', label: 'Home', title: 'Evan Exanes | Web developer and SEO specialist', inNav: true },
  { path: '/work', label: 'Work', title: 'Work | Evan Exanes', inNav: true },
  { path: '/about', label: 'About', title: 'About | Evan Exanes', inNav: true },
  { path: '/gallery', label: 'Gallery', title: 'Gallery | Evan Exanes', inNav: true },
  { path: '/guestbook', label: 'Guestbook', title: 'Guestbook | Evan Exanes', inNav: true },
  { path: '/contact', label: 'Contact me', title: 'Contact | Evan Exanes', inNav: true },
  { path: '/credits', label: 'Credits', title: 'Credits | Evan Exanes', inNav: false },
]
export const notFoundTitle = 'Page not found | Evan Exanes'

// Accept directory-style URLs served by static hosting.
export function titleForPath(pathname) {
  const normalized = pathname.replace(/\/$/, '') || '/'
  return navLinks.find(link => link.path === normalized)?.title ?? notFoundTitle
}
