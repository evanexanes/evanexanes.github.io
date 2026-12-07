/*
Program name : sampleFixCopy.js
Description  : Approved verbatim copy for every section of the Sample Fix page.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-06    Remove em dash in slot labels   EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-07    Add hero and speed screenshots  EPPE
*/

import { homeCopy } from './homeCopy.js';

/* Structured section copy drawn verbatim from the approved Sample Fix copy deck. */
export const sampleFixCopy = {
  meta: {
    title: 'Sample Website Fix: Before and After Readings | Evan Exanes',
    description:
      'One full Website Fix on a four-page practice company site, measured before and after with Lighthouse 13.6.0, PageSpeed Insights and Playwright on 4 December 2026.',
  },
  cta: {
    button: 'Book a 30-minute call',
    fud: 'USD 600 fixed for up to 10 pages, 14 days from access. I check your site before our free call.',
  },
  hero: {
    proofTop: 'Measured proof on a practice company site, 4 December 2026',
    h1: 'One Website Fix, measured before and after',
    sub: 'This is a real Website Fix run on my own practice company site (for a made-up company, not a client). I froze the original pages first, ran the same backup, working-copy, speed, mobile and search-basics scope a buyer gets, and logged what improved alongside what did not.',
    dossierAriaLabel: 'Audit record facts',
    facts: [
      {
        slug: 'site-tested',
        label: 'Site tested',
        value: 'four-page practice company site (7 exported pages at the time of the Fix), fixed on the exported static pages',
      },
      {
        slug: 'measurement',
        label: 'How it was measured',
        value: 'Lighthouse 13.6.0 (median of 3 runs), Google PageSpeed Insights (1 run each), and Playwright across 320 to 1440 px',
      },
      {
        slug: 'frozen-before',
        label: 'Frozen before copy',
        value: 'personal details removed before freezing at /before/, and every page stays noindex because this is a demo',
      },
      {
        slug: 'cleanup-note',
        label: 'Separate clean-up note',
        value: 'the live site has had a content clean-up since; every After reading and screenshot here is from the Fix-only state (commit a5bade3)',
      },
    ],
    stripPrefix: 'Inspect the ',
    stripBeforeLabel: 'frozen Before copy',
    stripBeforeHref: 'https://evanexanes.github.io/corporate-website/before/',
    stripMid1: ', compare the ',
    stripReportsLabel: 'PageSpeed Insights reports',
    stripReportsHref: '#speed',
    stripMid2: ', or jump straight to the ',
    stripSummaryLabel: 'readings below',
    stripSummaryHref: '#summary',
    stripSuffix: '.',
    evidence: {
      sourceLabel: 'corporate-website/before/ (4 Dec 2026)',
      tagLabel: 'Before Fix',
      src: 'assets/shots/samplefix-before-desktop.webp',
      alt: 'Corporate practice site on desktop before the Fix, with no enquiry button in the hero',
      width: 1440,
      height: 900,
      slotLabel: '[NEEDED: samplefix-before-desktop.webp (1440 x 900), practice company site on desktop before the Fix]',
      caption: 'Frozen Before state (4 December 2026): personal details removed prior to freezing; pages keep noindex.',
    },
  },
  toc: {
    ariaLabel: 'On this page',
    desktopLabel: 'On this page:',
    mobileSummary: 'Jump to a section (5)',
    items: [
      { slug: 'summary', label: 'Summary', href: '#summary' },
      { slug: 'speed', label: 'Speed', href: '#speed' },
      { slug: 'contact-path', label: 'Phone & contact', href: '#contact-path' },
      { slug: 'search-basics', label: 'Search basics', href: '#search-basics' },
      { slug: 'next', label: 'Outside & next steps', href: '#next' },
    ],
  },
  summary: {
    h2: 'Three headline changes at a glance',
    body: 'Every figure below comes from the Fix-only build on 4 December 2026 (commit a5bade3) compared against the frozen Before copy. Nothing from the later content clean-up is counted here.',
    stats: [
      {
        slug: 'mobile-pagespeed',
        label: 'Mobile PageSpeed score',
        before: '78 before',
        after: '85 after',
        delta: '+7 pts',
        note: 'Single run on Google PageSpeed Insights (Lighthouse median rose from 71 to 81)',
      },
      {
        slug: 'mobile-lcp',
        label: 'Mobile largest paint',
        before: '5.3 s before',
        after: '3.1 s after',
        delta: '-2.2 s',
        note: 'Lighthouse 13.6.0 median of 3 runs (PageSpeed single run moved from 5.3 s to 4.0 s)',
      },
      {
        slug: 'first-screen-enquiry',
        label: 'First-screen enquiry path',
        before: 'None',
        after: 'Free Consultation',
        delta: 'Fixed path',
        note: 'Broken # link at the bottom of the page replaced with a first-screen button to Contact',
      },
    ],
    reportLinks: [
      {
        slug: 'frozen-before-site',
        label: 'Open frozen Before site',
        href: 'https://evanexanes.github.io/corporate-website/before/',
      },
      {
        slug: 'pagespeed-before',
        label: 'PageSpeed (Before)',
        href: 'https://pagespeed.web.dev/analysis/https-evanexanes-github-io-corporate-website-before/jztejpiiznn8ubi1wxrulr?form_factor=mobile',
      },
      {
        slug: 'pagespeed-after',
        label: 'PageSpeed (After Fix)',
        href: 'https://pagespeed.web.dev/analysis/https-evanexanes-github-io-corporate-website/wad0j9s17ntxvmagte5qr7?form_factor=mobile',
      },
    ],
  },
  speed: {
    h2: 'Speed: what got faster and what stayed slow',
    body: 'The practice site carried a 247 KB hero photo meant for desktop monitors, an unused 154 KB icon font for four icons, five multi-script font stylesheets and scripts from unused WordPress widgets. Cutting those dropped mobile page weight from 1,067 KB to 691 KB.',
    shots: [
      {
        slug: 'pagespeed-before-mobile',
        title: 'Before Fix (mobile PageSpeed)',
        meta: '4 Dec 2026, score 78',
        src: 'assets/shots/samplefix-before-pagespeed-mobile.webp',
        alt: 'Google PageSpeed Insights mobile report before the Fix, Performance 78',
        width: 1280,
        height: 1000,
        slotLabel: '[NEEDED: samplefix-before-pagespeed-mobile.webp (1280 x 1000), Google PageSpeed Insights mobile screenshot before the fix]',
      },
      {
        slug: 'pagespeed-after-mobile',
        title: 'After Fix (mobile PageSpeed)',
        meta: '4 Dec 2026, score 85',
        src: 'assets/shots/samplefix-after-pagespeed-mobile.webp',
        alt: 'Google PageSpeed Insights mobile report after the Fix, Performance 85',
        width: 1280,
        height: 1000,
        slotLabel: '[NEEDED: samplefix-after-pagespeed-mobile.webp (1280 x 1000), Google PageSpeed Insights mobile screenshot after the fix]',
      },
    ],
    phoneHeading: 'Phone readings (Fix-only state)',
    phoneColumns: ['Metric', 'Before', 'After', 'Result'],
    phoneRows: [
      { slug: 'lh-perf', metric: 'Lighthouse performance (median of 3)', before: '71', after: '81', status: 'Improved', tone: 'good' },
      { slug: 'lh-lcp', metric: 'Lighthouse largest paint (LCP)', before: '5.3 s', after: '3.1 s', status: 'Faster', tone: 'good' },
      { slug: 'lh-tbt', metric: 'Lighthouse blocking time (TBT)', before: '333 ms', after: '472 ms', status: 'Rose (+139 ms)', tone: 'warn' },
      { slug: 'lh-weight', metric: 'Lighthouse page weight', before: '1,067 KB', after: '691 KB', status: '-376 KB', tone: 'good' },
      { slug: 'psi-perf', metric: 'PageSpeed Insights performance (1 run)', before: '78', after: '85', status: 'Improved', tone: 'good' },
      { slug: 'psi-lcp', metric: 'PageSpeed Insights largest paint (LCP)', before: '5.3 s', after: '4.0 s', status: 'Faster (still slow)', tone: 'muted' },
      { slug: 'psi-tbt', metric: 'PageSpeed Insights blocking time (TBT)', before: '0 ms', after: '0 ms', status: 'Unchanged', tone: 'muted' },
      { slug: 'a11y', metric: 'Accessibility (Lighthouse and PageSpeed)', before: '94', after: '94', status: 'Unchanged', tone: 'muted' },
    ],
    desktopHeading: 'Desktop readings (Fix-only state)',
    desktopColumns: ['Metric', 'Before', 'After'],
    desktopRows: [
      { slug: 'desk-lh-perf', metric: 'Lighthouse performance (median of 3)', before: '99', after: '99' },
      { slug: 'desk-lh-lcp', metric: 'Lighthouse largest paint (LCP)', before: '1.0 s', after: '0.9 s' },
      { slug: 'desk-lh-weight', metric: 'Lighthouse page weight', before: '1,067 KB', after: '884 KB' },
      { slug: 'desk-psi-perf', metric: 'PageSpeed Insights performance (1 run)', before: '98', after: '99' },
      { slug: 'desk-psi-lcp', metric: 'PageSpeed Insights largest paint (LCP)', before: '1.1 s', after: '0.9 s' },
    ],
    changesAriaLabel: 'Technical speed repairs applied',
    changes: [
      {
        slug: 'hero-image',
        title: 'Hero image sized for phones',
        body: 'replaced the 247 KB, 2,560 px CSS background with a 55 KB, 1,024 px version fetched early on phones.',
      },
      {
        slug: 'icon-font',
        title: 'Icon font replaced',
        body: 'swapped a 154 KB icon font and its stylesheet for four small inline SVG icons.',
      },
      {
        slug: 'font-css',
        title: 'Font CSS trimmed',
        body: 'replaced five multi-script font stylesheets with one small Latin-only stylesheet keeping the same font families.',
      },
      {
        slug: 'unused-files',
        title: 'Unused files removed',
        body: 'stripped widget styles, lightbox, slider, select and Flickr scripts, old jQuery helper and emoji loader; moved jQuery out of the page head.',
      },
    ],
    notImproved: {
      ariaLabel: 'Metrics that did not improve',
      title: 'What did not improve',
      body: 'Lighthouse mobile blocking time rose from 333 ms to 472 ms (PageSpeed read 0 ms both times; the cause was not investigated), Accessibility stayed at 94, and mobile largest paint on PageSpeed is still 4.0 s, which is slow.',
    },
  },
  phone: {
    h2: 'Phone layout and contact path',
    body: 'Before the Fix, a visitor on a 390 x 844 phone screen saw no way to enquire. The only Free Consultation button sat 5,246 px down a 5,411 px page and linked to #, going nowhere. The header email was plain text, and the menu button measured 12 x 18 px.',
    shots: [
      {
        slug: 'before-phone',
        caption: 'Before (390 x 844): no button',
        src: 'assets/shots/samplefix-before-phone.webp',
        alt: 'Practice site on a 390 by 844 phone screen before the fix with no enquiry button visible',
        width: 780,
        height: 1688,
      },
      {
        slug: 'after-phone',
        caption: 'After (390 x 844): Free Consultation',
        src: 'assets/shots/samplefix-after-phone.webp',
        alt: 'Practice site on a 390 by 844 phone screen after the fix with the Free Consultation button above the fold',
        width: 780,
        height: 1688,
      },
    ],
    columns: ['Check', 'Before', 'After'],
    rows: [
      {
        slug: 'enquiry-button',
        check: 'Enquiry button on first 390 x 844 screen',
        before: 'None',
        after: 'Free Consultation button visible above the fold',
      },
      {
        slug: 'consultation-link',
        check: 'Where Free Consultation links',
        before: '# (nowhere)',
        after: 'Contact page with four labelled fields sending through Web3Forms',
      },
      {
        slug: 'header-email',
        check: 'Email in the header',
        before: 'Plain text',
        after: 'Tappable email link',
      },
      {
        slug: 'menu-button',
        check: 'Mobile menu button size',
        before: '12 x 18 px',
        after: '44 x 44 px tap target',
      },
      {
        slug: 'horizontal-scroll',
        check: 'Horizontal scroll (320 to 1440 px)',
        before: 'None',
        after: 'None',
      },
      {
        slug: 'console-errors',
        check: 'Browser console errors across 7 pages',
        before: 'Not recorded',
        after: '0 errors',
      },
    ],
    note: 'Honest check: the rebuilt Contact form routes through Web3Forms with four labelled fields, and a live delivery test message has not been logged yet.',
  },
  search: {
    h2: 'Search basics: titles, descriptions, sitemap and structured data',
    body: 'Every page originally carried a generic title ending in Corporate Website, zero meta descriptions, no XML sitemap and no Organization structured data. The Fix added unique titles and meta descriptions across all 7 exported pages, an Organization JSON-LD block on the home page and sitemap.xml. Every page keeps noindex because this is a practice demo.',
    factsHeading: 'Search-basics checks',
    factsColumns: ['Item', 'Before', 'After'],
    facts: [
      { slug: 'meta-desc', item: 'Pages with a meta description', before: '0 of 7', after: '7 of 7' },
      { slug: 'org-jsonld', item: 'Organization structured data on Home', before: 'None', after: 'Present (valid JSON-LD)' },
      { slug: 'sitemap', item: 'XML sitemap listing all pages', before: 'None', after: 'sitemap.xml (7 pages)' },
      { slug: 'noindex', item: 'Indexing tag', before: 'noindex (demo)', after: 'noindex (demo)' },
      {
        slug: 'rich-results',
        item: 'Google Rich Results Test',
        before: 'Not measured (URL not available to Google)',
        after: 'Not measured (Google tool returned an error on both tries)',
      },
    ],
    titlesHeading: 'Page titles across all 7 exported pages',
    titlesColumns: ['Page', 'Title before', 'Title after'],
    titles: [
      { slug: 'home', page: 'Home', before: 'Corporate Website', after: 'Web design and SEO | Website Services' },
      { slug: 'about', page: 'About', before: 'About - Corporate Website', after: 'About us | Website Services' },
      { slug: 'services', page: 'Services', before: 'Services - Corporate Website', after: 'Services | Website Services' },
      { slug: 'contact', page: 'Contact', before: 'Contact - Corporate Website', after: 'Contact | Website Services' },
      { slug: 'first-post', page: 'First post', before: 'Hello world! - Corporate Website', after: 'Hello world | Website Services' },
      { slug: 'category', page: 'Category', before: 'Uncategorized - Corporate Website', after: 'Uncategorised posts | Website Services' },
      { slug: 'author', page: 'Author', before: 'corporate - Corporate Website', after: 'Posts by corporate | Website Services' },
    ],
  },
  next: {
    h2: 'Outside requests, next priorities and what a Fix does not cover',
    outsideLabel: 'Outside requests:',
    outside:
      'Outside requests on the measured home page were 0 before and 0 after, so this Fix claims no third-party speed gain here (a single Gravatar commenter image on the Hello world post was removed).',
    body: 'A 14-day Website Fix removes the highest-impact technical faults without rebuilding your site. Below is what I would tackle next on this site, alongside what sits outside the fixed USD 600 scope.',
    prioritiesHeading: 'What I would fix next on this site',
    prioritiesColumns: ['#', 'Item', 'Why'],
    priorities: [
      {
        slug: 'theme-fonts',
        rank: '1',
        item: 'Theme stylesheet and web fonts',
        why: 'Mobile largest paint is still 4.0 s on PageSpeed Insights.',
      },
      {
        slug: 'blocking-scripts',
        rank: '2',
        item: 'Scripts behind blocking time',
        why: 'Investigate whether the Lighthouse 333 ms to 472 ms rise repeats.',
      },
      {
        slug: 'contrast-headings',
        rank: '3',
        item: 'Text contrast and heading order',
        why: 'Two remaining accessibility findings holding the score at 94.',
      },
      {
        slug: 'logo-size',
        rank: '4',
        item: 'Logo image file size',
        why: 'Stored larger than the space where it is displayed.',
      },
      {
        slug: 'placeholder-content',
        rank: '5',
        item: 'Placeholder text and invented figures',
        why: 'Handled separately in the post-Fix content clean-up, not counted in these numbers.',
      },
    ],
    excludedAriaLabel: 'Items outside the Fix scope',
    excludedHeading: 'Not covered by this Fix',
    excluded: [
      { slug: 'new-design', text: 'a new visual design;' },
      { slug: 'new-pages', text: 'new pages;' },
      { slug: 'copy-editing', text: 'written copy or content editing;' },
      { slug: 'monthly-care', text: 'ongoing monthly care;' },
      { slug: 'cache-headers', text: 'and browser cache headers set by GitHub Pages.' },
    ],
  },
  closing: {
    h2: 'Want the same measured Fix on your own site?',
    body: "Book a free 30-minute call, and I'll check your site's speed, mobile layout and search basics beforehand so we look at real findings together. If the USD 600 Website Fix fits, we agree a written scope; if a Rebuild makes more sense, I tell you plainly.",
    bullets: [
      {
        slug: 'fixed-fee',
        text: 'Fixed USD 600 fee (USD 300 at scope sign-off, USD 300 at handover) for up to 10 pages, finished in 14 days.',
      },
      {
        slug: 'working-copy',
        text: 'Full backup first and every repair tested on a working copy you approve before anything goes live.',
      },
      {
        slug: 'honest-readings',
        text: 'Honest before-and-after readings you can re-run yourself, with every login kept in your name.',
      },
    ],
    proofPrefix: 'Read the full Website Fix scope on ',
    proofServicesLabel: 'Services',
    proofServicesHref: 'services.html',
    proofMid1: ', see the original build on ',
    proofCorpLabel: 'Corporate case study',
    proofCorpHref: '02-case-study-corporate.html',
    proofMid2: ', or write first on the ',
    proofContactLabel: 'Contact page',
    proofContactHref: '07-contact.html',
    proofSuffix: '.',
  },
  footer: {
    ...homeCopy.footer,
    links: homeCopy.footer.links.map((link) =>
      link.slug === 'sample-fix' ? { ...link, href: 'sample-fix.html' } : link,
    ),
  },
};
