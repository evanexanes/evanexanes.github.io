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
*/

/* Structured section copy drawn verbatim from the approved Home copy deck. */
export const homeCopy = {
  meta: {
    title: 'Evan Exanes | Website Fix for Small Service Businesses',
    description: 'Slow or fragile WordPress or Wix website? I fix speed, mobile pages, search basics and your contact path on a copy first for USD 600, measured before and after.',
  },
  nav: {
    logo: 'Evan Exanes',
    menu: 'Menu',
    menuClose: 'Close menu',
    menuCloseShort: 'Close',
    themeDark: 'Switch to dark theme',
    themeLight: 'Switch to light theme',
  },
  hero: {
    proofTop: 'For small service businesses on WordPress, Wix or a template site',
    byline: 'Evan Exanes, web developer and SEO specialist',
    h1: 'Your website fixed in 14 days, on a copy first',
    sub: 'I fix slow loading, broken phone layouts, search basics and your enquiry button, then show you the readings before and after.',
    fud: 'USD 600 for up to 10 pages. The call is free, and I check your site before we talk.',
    benefits: [
      'Practice site on a phone, 4 December 2026',
      'PageSpeed score: 78 to 85',
      'Main content shows: 5.3 s to 4.0 s',
    ],
    strip: "You can check me first: 33 certificates with their PDFs, and this site's code on GitHub.",
  },
  problems: {
    h2: 'Three faults that can cost you enquiries',
    body: 'I found all three on a practice company site I built, and measured them before fixing it.',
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
          { slug: 'about', title: 'About – Corporate Website', description: 'No description' },
          { slug: 'services', title: 'Services – Corporate Website', description: 'No description' },
        ],
      },
      {
        slug: 'no-enquiry',
        title: 'No clear way to get in touch',
        body: 'The first phone screen offered no way to enquire, and the "Free Consultation" button led nowhere.',
      },
    ],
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
  },
  sampleFix: {
    h2: 'Read a whole Fix before you book',
    body: 'The Sample Fix page sets out the readings, what changed for speed, phones and search, and what I would fix next.',
    link: 'Read the Sample Fix',
    href: 'sample-fix.html',
    readings: {
      caption: 'Lighthouse, mobile settings, 4 December 2026',
      columns: ['Performance', 'Largest contentful paint'],
      rows: [
        { slug: 'before', label: 'Before', note: '(frozen copy)', performance: '71', paint: '5.3 s' },
        { slug: 'now', label: 'Now', note: '(after the later clean-up)', performance: '86', paint: '2.7 s' },
      ],
    },
  },
  steps: {
    h2: 'How the 14 days run',
    intro: 'The 14 days start when I get access to your site.',
    term: 'If something in the written scope is not done on the copy by the agreed day, you keep what was done and do not pay the second half.',
    restore: 'After it goes live, if something that worked on your backup stops working within 14 days because of the Fix, I restore it and repair it within 3 working days at no charge.',
    restoreLink: 'Read the Services questions',
  },
  whoFor: {
    h2: 'Who this is for',
    body: 'Owners of small service businesses with a WordPress, Wix or template site of up to 10 pages: trades, clinics, agencies, consultants and local firms.',
    not: 'It does not cover shops with a product catalogue, full redesigns or monthly upkeep.',
  },
  projects: {
    h2: 'Projects you can check',
    intro: 'One client job, five sites of my own and four school projects. Each card says what it is and links to the write-up or the code.',
    filterLabel: 'Show',
    searchLabel: 'Search projects',
    searchPlaceholder: 'Try WordPress, Python or SEO',
    empty: 'No project matches that. Clear the search to see all ten.',
    linkCase: 'Read the case study',
    linkCode: 'View the code on GitHub',
    linkLive: 'Open the live site',
    countOne: 'Showing 1 project',
    countMany: 'Showing {count} projects',
    showAll: 'Show all',
  },
  about: {
    h2: 'Who does the work',
    body1: "I'm Evan Exanes, a web developer and SEO specialist in Metro Manila. You deal with me directly, with written progress notes and calls in your morning or evening. Every login stays yours.",
    body2: 'I study IT at Asia Pacific College, graduating in 2029, and work evenings in junior web and digital support for a company in Switzerland, mostly in WordPress, Elementor and Wix.',
    skillsH3: 'Tools I use',
    link: 'More about me',
    href: '06-about.html',
  },
  closing: {
    h2: 'Want to see what is holding your website back?',
    body: "Book a 30-minute call, and I'll check your website's speed and search basics beforehand, so we look at real findings together. If the fixed-price Website Fix fits, we agree a written scope; if not, I tell you plainly.",
    bullets: [
      'No charge for the call and no obligation.',
      'Call times: 07:00 to 09:00 and 16:00 to 19:00 Manila time.',
    ],
    proof: "Check my work first: the Sample Fix, 33 certificates and this site's public code.",
    alt: {
      before: 'Prefer to write first? Use the form or email on the ',
      linkLabel: 'Contact page',
      href: '07-contact.html',
      after: '.',
    },
    linksLabel: 'Also on',
    links: [
      { slug: 'github', label: 'GitHub', href: 'https://github.com/evanexanes' },
      { slug: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/evan-prens-exanes-409434378/' },
      { slug: 'email', label: 'Email', href: 'mailto:exanesevan@gmail.com' },
    ],
  },
  repos: {
    button: 'Show my latest repositories',
    note: 'Loads from GitHub when you press it.',
    loading: 'Loading from GitHub...',
    h3: 'Latest public repositories',
    updated: 'Updated',
    error: 'GitHub did not answer just now. Every repository is on my GitHub profile.',
    errorLink: 'Open my GitHub profile',
  },
  footer: {
    name: 'Evan Exanes',
    skip: 'Skip to main content',
    links: [
      { slug: 'services', label: 'Services', href: 'services.html' },
      { slug: 'sample-fix', label: 'Sample Fix', href: 'sample-fix.html' },
      { slug: 'work', label: 'Work', href: 'work.html' },
      { slug: 'about', label: 'About', href: '06-about.html' },
      { slug: 'contact', label: 'Contact', href: '07-contact.html' },
      { slug: 'email', label: 'Email', href: 'mailto:exanesevan@gmail.com' },
      { slug: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/evan-prens-exanes-409434378/' },
      { slug: 'github', label: 'GitHub', href: 'https://github.com/evanexanes' },
      { slug: 'privacy', label: 'Privacy', href: 'privacy.html' },
    ],
  },
};
