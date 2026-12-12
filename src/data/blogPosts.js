/*
Program name : blogPosts.js
Description  : Hold the three technical notes shown on the blog.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-12    Add dates and heading anchors     EPPE
2026-12-12    Record each picture's size        EPPE
2026-12-12    Derive read time from the text    EPPE
*/

// Every figure comes from a practice site or this portfolio's own builds.
const rawPosts = [
  {
    slug: 'why-slow-wordpress-pages-lose-mobile-enquiries', topic: 'Speed and UX', published: '2026-12-10',
    title: 'Why a slow WordPress page loses mobile enquiries before visitors see your button',
    summary: 'On a measured four-page practice site, the main content took 5.3 seconds and the enquiry button led nowhere.',
    image: 'gallery/samplefix-after-pagespeed-mobile.webp', size: [1280, 1000], alt: 'PageSpeed Insights mobile result after the Sample Fix',
    sections: [
      ['What visitors hit first', 'Many visitors open your link on a phone over mobile data. On a four-page practice site, PageSpeed Insights measured 5.3 seconds before the main content appeared.'],
      ['Unused scripts block rendering', 'Page builders often load icon libraries, slider scripts and several font families on every page. After removing what the practice site did not use, the same test measured 4.0 seconds.'],
      ['A buried or broken button', 'A fast page still loses enquiries when the first phone screen has no working next step. Before the fix, the consultation button led nowhere.'],
      ['How to check your own page', 'Open PageSpeed Insights on mobile, read the Largest Contentful Paint, then try to tap your enquiry button with your thumb.'],
    ],
  },
  {
    slug: 'why-your-site-shows-no-description-in-google', topic: 'Technical SEO', published: '2026-12-10',
    title: 'Why Google shows blank or copied snippets for small business pages',
    summary: 'Missing descriptions, repeated titles and invalid structured data make a site harder for search engines to read.',
    image: 'gallery/portfolio-seo-urls-gate.webp', size: [1280, 800], alt: 'Terminal result of the address check on an earlier portfolio build',
    sections: [
      ['Why snippets look random', 'When a page has no description of its own, search engines pull text from somewhere on the page. On the practice site, no page had a description before the repair.'],
      ['Canonicals and sitemaps keep addresses clean', 'Template exports can point canonical tags at a staging domain or leave pages out of the sitemap. Each public address should answer and be listed once.'],
      ['Structured data that matches the page', 'Structured data should only repeat what a visitor can read. Never add invented reviews or ratings.'],
      ['Check every page', 'Run each page through the Rich Results Test and read your own titles side by side.'],
    ],
  },
  {
    slug: 'how-to-fix-a-live-site-without-downtime', topic: 'Site Fixes', published: '2026-12-10',
    title: 'How to fix a live WordPress or Wix site without risking downtime',
    summary: 'A backup and a working copy let you inspect every change before anything switches live.',
    image: 'gallery/samplefix-after-phone.webp', size: [780, 1688], alt: 'Repaired practice page on a phone with a working enquiry button',
    sections: [
      ['Why live edits go wrong', 'Changing plugins or header code on the live site leaves visitors on a broken page while the work is half done.'],
      ['Day 1 starts with a full backup', 'Before changing anything, take a complete backup and build a separate working copy. The real domain stays untouched.'],
      ['Review before going live', 'Compare the copy with the before readings, try every link and form, and switch only after approval.'],
      ['Keep a way back', 'If something that worked on the backup stops working because of the change, restore it first and repair it second.'],
    ],
  },
]

// Whole minutes a visitor needs for a post at 200 words a minute, never less than one.
// It counts the headings and paragraphs the page shows, so a figure typed by hand cannot go stale.
const readMinutes = post => Math.max(1, Math.ceil(post.sections.flat().join(' ').split(/\s+/).filter(Boolean).length / 200))

// The posts as the site uses them, each with its computed read time.
export const posts = rawPosts.map(post => ({ ...post, minutes: readMinutes(post) }))

// A heading becomes the anchor the contents list links to.
export const sectionId = heading => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// The other notes, newest first, for the related row under an article.
export const relatedPosts = slug => posts.filter(post => post.slug !== slug)

// Show a stored date the way a reader says it.
export const longDate = iso => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export const topics = ['All', ...new Set(posts.map(post => post.topic))]
export const postForPath = path => posts.find(post => path === '/blog/' + post.slug)
