/*
Program name : navLinks.js
Description  : Share routes and document titles across navigation and builds.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add descriptions and privacy      EPPE
2026-12-10    Add Services, Blog and sample     EPPE
2026-12-10    Describe the offer on Home        EPPE
2026-12-10    Keep course pages in the header   EPPE
2026-12-10    Return the offer pages to header  EPPE
2026-12-10    Describe the full report          EPPE
2026-12-10    Describe the privacy notice       EPPE
*/

// Header order follows the portfolio's reading order.
export const navLinks = [
  { path: '/', label: 'Home', title: 'Website fixes and SEO | Evan Exanes', inNav: true, description: 'I fix slow loading, phone layouts, search basics and the enquiry button on small service business websites, on a copy first. Free site check.' },
  { path: '/services', label: 'Services', title: 'Services | Evan Exanes', inNav: true, description: 'The free site check, the USD 600 Website Fix on up to 10 pages, and how a rebuild is quoted.' },
  { path: '/work', label: 'Work', title: 'Work | Evan Exanes', inNav: true, description: 'School projects and practice websites by Evan Exanes, each with its code and, where it exists, a live page.' },
  { path: '/blog', label: 'Blog', title: 'Blog | Evan Exanes', inNav: true, description: 'Short notes on page speed, search basics and safe website repairs from measured work.' },
  { path: '/sample-fix', label: 'Sample Fix', title: 'Sample Fix | Evan Exanes', inNav: true, description: 'One full Website Fix on a four-page practice company site, measured before and after with Lighthouse 13.6.0, PageSpeed Insights and Playwright on 4 December 2026.' },
  { path: '/about', label: 'About', title: 'About | Evan Exanes', inNav: true, description: 'About Evan Exanes: education, work, tools and 33 certificates with their PDF files.' },
  { path: '/gallery', label: 'Gallery', title: 'Gallery | Evan Exanes', inNav: true, description: 'Screenshots from the websites and school projects built by Evan Exanes.' },
  { path: '/guestbook', label: 'Guestbook', title: 'Guestbook | Evan Exanes', inNav: true, description: 'A working React form demo. Nothing typed here is saved or sent.' },
  { path: '/contact', label: 'Request a free site check', title: 'Contact | Evan Exanes', inNav: true, description: 'Request a free site check, or reach Evan Exanes by email, LinkedIn or GitHub.' },
  { path: '/credits', label: 'Credits', title: 'Credits | Evan Exanes', inNav: false, description: 'Packages, fonts, lessons, pictures and tools used to build this portfolio.' },
  { path: '/privacy', label: 'Privacy', title: 'Privacy | Evan Exanes', inNav: false, description: 'What this portfolio sends, who receives it, and what is saved in your browser. No analytics and no cookies.' },
]
export const notFoundTitle = 'Page not found | Evan Exanes'

// Accept directory-style URLs served by static hosting.
export function titleForPath(pathname) {
  const normalized = pathname.replace(/\/$/, '') || '/'
  return navLinks.find(link => link.path === normalized)?.title ?? notFoundTitle
}
