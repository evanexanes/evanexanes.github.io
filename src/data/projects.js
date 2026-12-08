/*
Program name : projects.js
Description  : Project filter categories and ten portfolio project cards for Home.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-08    Update blog count to 32 posts   EPPE
*/

/* Filter bar options in display order, starting with all projects. */
export const CATEGORIES = [
  { slug: 'all', label: 'All' },
  { slug: 'client', label: 'Client' },
  { slug: 'sites', label: 'Own and practice sites' },
  { slug: 'school', label: 'School' },
];

/* Ten curated projects across client work, personal or practice sites, and school. */
export const projects = [
  {
    slug: '08-tecadvance-blog',
    tag: 'Client work',
    title: 'Tecadvance blog articles',
    summary: '28 B2B articles for a Swiss company blog, each published in English and German: 56 pages written, linked and scheduled in pairs.',
    category: 'client',
    tags: ['WordPress', 'Elementor', 'Polylang', 'On-page SEO'],
    href: '08-case-study-tecadvance-blog.html',
    hrefType: 'case',
  },
  {
    slug: '02-corporate-website',
    tag: 'Practice project',
    title: 'Company site in Elementor',
    summary: 'A four-page Elementor site for a made-up company. The Sample Fix was measured on it.',
    category: 'sites',
    tags: ['WordPress', 'Elementor', 'OceanWP', 'Contact Form 7'],
    href: '02-case-study-corporate.html',
    hrefType: 'case',
  },
  {
    slug: '03-travel-blog',
    tag: 'Practice project',
    title: 'Travel blog in WordPress',
    summary: 'A travel blog with 32 posts, sorted by six categories and a custom Destinations taxonomy.',
    category: 'sites',
    tags: ['WordPress', 'Blocksy', 'Custom Post Type UI'],
    href: '03-case-study-blog.html',
    hrefType: 'case',
  },
  {
    slug: '04-ecommerce-store',
    tag: 'Practice project',
    title: 'OneStopShop WooCommerce store',
    summary: 'A practice store with 30 products and Elementor templates for every shop page. Nothing is for sale.',
    category: 'sites',
    tags: ['WordPress', 'WooCommerce', 'Elementor'],
    href: '04-case-study-ecommerce.html',
    hrefType: 'case',
  },
  {
    slug: '05-personal-site',
    tag: 'Practice project',
    title: 'One-page personal site',
    summary: 'A one-page personal site with a Hire Me form that opens in a popup.',
    category: 'sites',
    tags: ['WordPress', 'Elementor', 'OceanWP', 'Popup Maker'],
    href: '05-case-study-personal.html',
    hrefType: 'case',
  },
  {
    slug: '11-seo-this-site',
    tag: 'This site',
    title: 'SEO on this site',
    summary: "Canonical tags, a sitemap and structured data on this site's previous version, measured 5 October 2026.",
    category: 'sites',
    tags: ['Technical SEO', 'JSON-LD', 'Lighthouse'],
    href: '11-case-study-seo.html',
    hrefType: 'case',
  },
  {
    slug: '09-motopulse',
    tag: 'School project',
    title: 'MotoPulse',
    summary: 'A terminal app that puts the most overdue motorcycle service job first. Two-person team.',
    category: 'school',
    tags: ['Python', 'heapq', 'JSON'],
    href: '09-case-study-motopulse.html',
    hrefType: 'case',
  },
  {
    slug: '10-nctn-bank',
    tag: 'School project',
    title: 'NCTN Bank',
    summary: 'A Java desktop bank that locks an account after three wrong passwords. Two-person team.',
    category: 'school',
    tags: ['Java', 'Swing'],
    href: '10-case-study-nctn-bank.html',
    hrefType: 'case',
  },
  {
    slug: 'a4-portfolio-bootstrap',
    tag: 'School project',
    title: 'Portfolio prototype in Bootstrap',
    summary: 'My USERDES portfolio prototype from Figma, rebuilt as ten Bootstrap 5 pages for WEBPROG.',
    category: 'school',
    tags: ['Bootstrap 5', 'HTML', 'CSS', 'Figma'],
    repo: 'https://github.com/evanexanes/webprog-activity4-bootstrap',
  },
  {
    slug: 'a3-term-by-term-blog',
    tag: 'School project',
    title: 'Term-by-term blog',
    summary: 'A ten-article blog about my second year of IT, with CSS Grid and a phone menu.',
    category: 'school',
    tags: ['HTML', 'CSS Grid', 'JavaScript'],
    href: 'https://evanexanes.github.io/webprog-activity3-term-by-term/',
    hrefType: 'live',
    repo: 'https://github.com/evanexanes/webprog-activity3-term-by-term',
  },
];
