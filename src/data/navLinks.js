/*
Program name : navLinks.js
Description  : Share routes and document titles across navigation and builds.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add descriptions and privacy      EPPE
*/

// Header order follows the portfolio's reading order.
export const navLinks = [
  { path: '/', label: 'Home', title: 'Evan Exanes | Web developer and SEO specialist', inNav: true, description: 'Evan Exanes is a web developer, SEO specialist and BSIT student at Asia Pacific College. See his school projects and websites, with links to the code.' },
  { path: '/work', label: 'Work', title: 'Work | Evan Exanes', inNav: true, description: 'School projects and practice websites by Evan Exanes, each with its code and, where it exists, a live page.' },
  { path: '/about', label: 'About', title: 'About | Evan Exanes', inNav: true, description: 'About Evan Exanes: education, work, tools and 33 certificates with their PDF files.' },
  { path: '/gallery', label: 'Gallery', title: 'Gallery | Evan Exanes', inNav: true, description: 'Screenshots from the websites and school projects built by Evan Exanes.' },
  { path: '/guestbook', label: 'Guestbook', title: 'Guestbook | Evan Exanes', inNav: true, description: 'A working React form demo. Nothing typed here is saved or sent.' },
  { path: '/contact', label: 'Contact me', title: 'Contact | Evan Exanes', inNav: true, description: 'Email, LinkedIn and GitHub links for Evan Exanes in Manila, UTC+8.' },
  { path: '/credits', label: 'Credits', title: 'Credits | Evan Exanes', inNav: false, description: 'Packages, fonts, lessons, pictures and tools used to build this portfolio.' },
  { path: '/privacy', label: 'Privacy', title: 'Privacy | Evan Exanes', inNav: false, description: 'What this portfolio stores on your device and what it does not collect.' },
]
export const notFoundTitle = 'Page not found | Evan Exanes'

// Accept directory-style URLs served by static hosting.
export function titleForPath(pathname) {
  const normalized = pathname.replace(/\/$/, '') || '/'
  return navLinks.find(link => link.path === normalized)?.title ?? notFoundTitle
}
