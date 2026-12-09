/*
Program name : homeCopy.js
Description  : Approved verbatim copy for every section of the Home page.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-04

History
Date          Description                       Programmer name
2026-12-04    Initial Implementation            EPPE
2026-12-05    Add table heads and search view   EPPE
2026-12-05    Add short Close menu label        EPPE
2026-12-06    Link footer Sample Fix to page  EPPE
2026-12-06    Swap in Sample Fix strings        EPPE
2026-12-07    Label Now row as post clean-up    EPPE
2026-12-09    Add 14-day restore note           EPPE
2026-12-10    Redesign 2 Home copy from deck    EPPE
2026-12-10    Add editorial eyebrows and blog   EPPE
*/

/* Structured section copy drawn verbatim from src/site/home-deck.txt. */
export const homeCopy = {
  meta: {
    title: 'Evan Exanes | Website Fix for Small Service Businesses',
    description: 'Slow or fragile WordPress or Wix website? I fix speed, mobile pages, search basics and your contact path on a copy first for USD 600, measured before and after.',
  },
  hero: {
    audience: 'For small service businesses on WordPress, Wix or a template site',
    byline: 'Evan Exanes, web developer and SEO specialist',
    h1: 'Your website fixed in 14 days, on a copy first',
    sub: 'I fix slow loading, broken phone layouts, search basics and your enquiry button, then show you the readings before and after.',
    secondary: 'See the Sample Fix',
    secondaryHref: '/sample-fix.html',
    benefits: [
      'Practice site on a phone, 4 December 2026',
      'PageSpeed score: 78 to 85',
      'Main content shows: 5.3 s to 4.0 s',
    ],
  },
  problem: {
    eyebrow: 'Where small sites lose enquiries',
    h2: 'Three faults that can cost you enquiries',
    body: 'I found all three on a practice company site I built, and measured them before fixing it.',
    takeaway: 'From the inside, all three look like a quiet inbox. Measuring the page shows which fault stopped the visitor first.',
    cards: [
      {
        slug: 'slow-phone',
        title: 'Slow on a phone',
        body: "Google's PageSpeed Insights measured 5.3 seconds before the main content appeared.",
      },
      {
        slug: 'search-basics',
        title: 'Search had little to show',
        body: 'No page had a description, and titles said little more than the page name and "Corporate Website".',
        preview: [
          { slug: 'about', title: 'About - Corporate Website', description: 'No description' },
          { slug: 'services', title: 'Services - Corporate Website', description: 'No description' },
        ],
      },
      {
        slug: 'no-enquiry',
        title: 'No clear way to get in touch',
        body: 'The first phone screen offered no way to enquire, and the "Free Consultation" button led nowhere.',
      },
    ],
  },
  outcome: {
    eyebrow: 'What you get',
    h2: 'What the Website Fix gets you',
    body: 'One fixed job on the site you already have, for USD 600 and up to 10 pages. Every item is agreed in writing before you pay.',
    note: 'I do not promise rankings or a set number of leads. I commit to the written scope, the 14-day dates and verifiable readings before and after.',
    items: [
      'A site that loads faster on a phone, repaired in place without a rebuild.',
      'Phone layouts and buttons visitors can use, with a clear way to enquire.',
      'Page titles, descriptions, a sitemap and structured data that search engines can read.',
      "Before-and-after readings in Google's free tools, which you can run yourself.",
      'A full backup, a working copy you approve, and every login and file kept in your name.',
    ],
  },
  steps: {
    h2: 'How the 14 days run',
    intro: 'The 14 days start when I get access to your site.',
    term: 'If something in the written scope is not done on the copy by the agreed day, you keep what was done and do not pay the second half.',
    restore: 'After it goes live, if something that worked on your backup stops working within 14 days because of the Fix, I restore it and repair it within 3 working days at no charge.',
    restoreLink: 'Read the Services questions',
    restoreHref: '/services.html#faq',
  },
  proof: {
    h2: 'Before and after, measured the same day',
    body: 'Same practice site, same tests, 4 December 2026. Not everything improved, and the Sample Fix shows what did not.',
    columns: ['Reading', 'Before', 'After'],
    stats: [
      {
        slug: 'pagespeed',
        label: 'PageSpeed score on a phone',
        before: '78',
        after: '85',
      },
      {
        slug: 'main-content',
        label: 'Time until the main content shows',
        before: '5.3 s',
        after: '4.0 s',
      },
      {
        slug: 'enquiry-path',
        label: 'Way to enquire on the first screen',
        before: 'None',
        after: 'A button',
      },
    ],
    note: 'A practice company site of mine, not a client. PageSpeed Insights, one run each; single runs vary.',
    caption: 'Pictures taken before the content clean-up, so the made-up figures and placeholder logo still show.',
    link: 'Read the whole Sample Fix',
    href: '/sample-fix.html',
  },
  recent: {
    eyebrow: 'Selected work',
    h2: 'Work you can check',
    intro: 'One client job and two sites of my own, each with a case study you can read in full.',
    slugs: ['08-tecadvance-blog', '11-seo-this-site', '02-corporate-website'],
    linkCase: 'Read the case study',
    all: 'See all projects',
    allHref: '/work.html',
  },
  whoFor: {
    h2: 'Who this is for',
    fitLabel: 'Built for',
    body: 'Owners of small service businesses with a WordPress, Wix or template site of up to 10 pages: trades, clinics, agencies, consultants and local firms.',
    notLabel: 'Not covered',
    not: 'It does not cover shops with a product catalogue, full redesigns or monthly upkeep. If your site needs more than a Fix, I say so in my reply and quote the rebuild in writing.',
  },
  blog: {
    eyebrow: 'Technical notes',
    h2: 'Questions small businesses ask',
    allLabel: 'See all articles',
  },
  about: {
    eyebrow: 'About',
    h2: 'I fix it on a copy first, not directly on your live site',
    body1: "I'm Evan Exanes, a web developer and SEO specialist in Metro Manila studying IT at Asia Pacific College while working evenings in junior web support for a company in Switzerland. You deal with me directly, every login stays yours, and this portfolio's own code is public on GitHub.",
    codeLink: "View this site's code",
    codeHref: 'https://github.com/evanexanes/evanexanes.github.io',
    link: 'More about my background',
    href: '/06-about.html',
  },
  faq: {
    h2: 'Questions before you start',
    items: [
      {
        q: 'Can you promise more enquiries or a top Google ranking?',
        a: "No. The Fix removes what stops visitors from enquiring: slow loading, broken phone layouts, weak search basics and a missing way to get in touch. I show you the readings before and after in Google's free tools. Rankings and enquiry numbers depend on your market and on Google, so I promise neither, and I never use link schemes.",
      },
      {
        q: 'Will my site break while you work on it?',
        a: 'Nothing is edited on your live site. I take a full backup on day 1, test every change on a separate working copy, and put it live only after you approve it. If something that worked on your backup stops working within 14 days of going live because of the Fix, I restore it and repair it within 3 working days at no charge.',
        link: {
          text: 'How the 14 days run',
          href: '/services.html#steps',
        },
      },
      {
        q: 'What does it cost, and what do I pay if the work is not finished?',
        a: 'The Website Fix is USD 600 for up to 10 pages, with no monthly retainer: USD 300 when we agree the written scope and USD 300 at handover. If something in the written scope is not done on the copy by the agreed day, you keep what was done and do not pay the second half. A rebuild is quoted in writing after I look at your site.',
        link: {
          text: 'Read the full terms on Services',
          href: '/services.html',
        },
      },
      {
        q: 'You work from Metro Manila. What if you stop replying?',
        a: 'Every login, account and file stays in your name, so your site never depends on me being reachable. Your live site is untouched until you approve the working copy, you pay the second USD 300 only at handover, and you get a written progress note on day 7. I do the work myself and pass none of it on.',
      },
      {
        q: 'I run the business myself. How much of my time does this take?',
        a: 'About 1 to 2 hours across the 14 days, which is an estimate: sharing access to your site, reading the day-7 note, checking the working copy and going through the final readings with me.',
      },
    ],
  },
};
