/*
Program name : pages.mjs
Description  : The site's page list, page paths, menu state and sister sites.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-11-28    Add services, work and privacy    EPPE
2026-12-06    Add sample-fix to pages list      EPPE
2026-12-06    Split case studies from ported    EPPE
2026-12-06    Retire remaining ported pages     EPPE
2026-12-06    Remove the empty ported list      EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Add blog index and three articles EPPE
*/

/* The eight case study pages rebuilt on editorial tokens from approved copy decks. */
export const CASE_STUDY_PAGES = [
  '02-case-study-corporate',
  '03-case-study-blog',
  '04-case-study-ecommerce',
  '05-case-study-personal',
  '08-case-study-tecadvance-blog',
  '09-case-study-motopulse',
  '10-case-study-nctn-bank',
  '11-case-study-seo',
];

/* Blog index and individual article slugs shipped in dist/ and sitemap.xml. */
export const BLOG_PAGES = [
  'blog',
  'blog/why-slow-wordpress-pages-lose-mobile-enquiries',
  'blog/why-your-site-shows-no-description-in-google',
  'blog/how-i-fix-live-client-sites-without-breaking-them',
];

/* Rebuilt About and Contact pages, keeping their original /06-about.html and /07-contact.html URLs. */
export const REBUILT_PAGES = [
  '06-about',
  '07-contact',
];

/* New Astro pages added in Plan 2. */
export const NEW_PAGES = ['services', 'sample-fix', 'work', 'privacy'];

/* Every page in the sitemap: Home first, then main pages, blog, case studies and rebuilt pages. */
export const SITEMAP_PAGES = ['index', ...NEW_PAGES, ...BLOG_PAGES, ...CASE_STUDY_PAGES, ...REBUILT_PAGES];

/* The account's other GitHub Pages repos. GitHub serves them under this site's
   domain at /<repo>/, so they never exist in this repo's build. */
export const PROJECT_SITES = [
  'corporate-website',
  'blog-website',
  'ecommerce-website',
  'personal-website',
  'webprog-activity3-term-by-term',
];

/* Returns a page's address path: "/" for Home, "/<slug>.html" for every other page. */
export function pathFor(slug) {
  return slug === 'index' ? '/' : `/${slug}.html`;
}

/* Returns the menu item a page marks as current. Every case study marks Work; blog posts mark Blog. */
export function navCurrent(slug) {
  if (slug === 'index') return 'home';
  if (slug === 'services') return 'services';
  if (slug === 'sample-fix') return 'sample-fix';
  if (slug === 'work') return 'work';
  if (slug === 'blog' || slug.startsWith('blog/')) return 'blog';
  if (slug === 'privacy') return 'privacy';
  if (slug === '06-about') return 'about';
  if (slug === '07-contact') return 'contact';
  return 'work';
}
