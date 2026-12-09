/*
Program name : navLinks.js
Description  : Primary header navigation links across all rebuilt portfolio pages.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-06    Add Sample Fix to header nav    EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Add Home, root-absolute hrefs     EPPE
2026-12-10    Add Blog after Work in nav        EPPE
*/

/* Ordered top navigation items shown in the header and mobile menu. */
export const navLinks = [
  { slug: 'home', label: 'Home', href: '/' },
  { slug: 'services', label: 'Services', href: '/services.html' },
  { slug: 'work', label: 'Work', href: '/work.html' },
  { slug: 'blog', label: 'Blog', href: '/blog.html' },
  { slug: 'sample-fix', label: 'Sample Fix', href: '/sample-fix.html' },
  { slug: 'about', label: 'About', href: '/06-about.html' },
];
