/*
Program name : workCopy.js
Description  : Approved verbatim copy for every section of the Work page.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-06    Remove em dash in slot labels   EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-07    Add featured and site shots     EPPE
2026-12-08    Add blog and shop screenshots   EPPE
2026-12-09    Wire 11 and MotoPulse shots     EPPE
2026-12-09    Wire NCTN Bank school capture   EPPE
*/

import { homeCopy } from './homeCopy.js';

/* Structured section copy drawn verbatim from the approved Work copy deck. */
export const workCopy = {
  meta: {
    title: 'Work and Case Studies | Evan Exanes',
    description:
      "One measured Sample Website Fix, published bilingual client blog work, four labelled WordPress practice builds, this site's search setup and two school projects.",
  },
  cta: {
    button: 'Book a 30-minute call',
    fud: 'Free 30-minute call with a pre-call check of your site.',
  },
  hero: {
    proofTop: 'One measured Fix, published client work, four practice sites, two school builds.',
    h1: 'Work and case studies',
    sub: 'Real screenshots, measured readings and honest scope across every project.',
    jumpAriaLabel: 'Jump to work sections',
    jumpPrefix: 'Jump to:',
    jumps: [
      { slug: 'sample-fix', label: 'Sample Fix', href: '#sample-fix' },
      { slug: 'client-work', label: 'Client work', href: '#client-work' },
      { slug: 'websites', label: 'Websites', href: '#websites' },
      { slug: 'this-site', label: 'This site', href: '#this-site' },
      { slug: 'school', label: 'School', href: '#school' },
    ],
  },
  featured: {
    h2: 'Featured: the Sample Website Fix',
    tag: 'Measured before and after, 4 December 2026',
    title: 'Four-page practice company site fixed in place',
    body: 'Mobile PageSpeed rose from 78 to 85, Lighthouse largest paint dropped from 5.3 s to 3.1 s, and Free Consultation now sits on the first phone screen.',
    linkLabel: 'Read the full Sample Fix report',
    href: 'sample-fix.html',
    desktopCaption: 'Corporate practice site after the Website Fix (4 Dec 2026)',
    desktopSrc: 'assets/shots/samplefix-after-desktop.webp',
    desktopAlt: 'Corporate practice site on desktop after the Fix, with a Free Consultation button in the hero',
    desktopWidth: 1440,
    desktopHeight: 900,
    desktopSlotLabel: '[NEEDED: samplefix-after-desktop.webp (1440 x 900), featured Sample Fix corporate practice site on desktop after optimisation]',
    phones: [
      {
        slug: 'phone-before',
        caption: 'Phone before: no enquiry button',
        src: 'assets/shots/samplefix-before-phone.webp',
        alt: 'Phone view before the fix with no enquiry button on the first screen',
        width: 780,
        height: 1688,
      },
      {
        slug: 'phone-after',
        caption: 'Phone after: Free Consultation visible',
        src: 'assets/shots/samplefix-after-phone.webp',
        alt: 'Phone view after the fix with the Free Consultation button above the fold',
        width: 780,
        height: 1688,
      },
    ],
    deltasAriaLabel: 'Headline Sample Fix metrics',
    deltas: [
      { slug: 'pagespeed', label: 'Mobile PageSpeed', value: '78 -> 85' },
      { slug: 'lcp', label: 'Mobile LCP', value: '5.3 s -> 3.1 s' },
      { slug: 'meta', label: 'Meta descriptions', value: '0 -> 7 of 7' },
    ],
  },
  client: {
    h2: 'Client work',
    tag: 'Published client work',
    title: 'Tecadvance blog articles',
    body: '28 B2B topics published as 56 linked English and German pages (12 March to 5 May 2026). I wrote the 28 English articles and built the 28 German pages from approved drafts.',
    linkLabel: 'Read client case study',
    href: '08-case-study-tecadvance-blog.html',
    note: 'Screenshots wait on written client approval; the diagram shows the public workflow.',
    workflow: {
      ariaLabel: 'Bilingual WordPress publishing workflow',
      heading: 'Bilingual publishing workflow (WordPress + Polylang)',
      steps: [
        {
          slug: 'topic',
          num: 'Step 1',
          title: 'One B2B topic',
          detail: 'Focus keyword, slug, meta title and link plan',
        },
        {
          slug: 'pair',
          num: 'Step 2',
          title: 'EN + DE pair',
          detail: 'English written by Evan; German built from approved drafts',
        },
        {
          slug: 'publish',
          num: 'Step 3',
          title: 'Joint publish',
          detail: 'Scheduled together and joined by Polylang switcher',
        },
      ],
      facts: [
        { slug: 'topics', strong: '28', rest: 'topics' },
        { slug: 'pages', strong: '56', rest: 'public pages' },
        { slug: 'dates', strong: '12 Mar to 5 May 2026', rest: '' },
      ],
    },
  },
  websites: {
    h2: 'Websites I built for practice',
    body: 'Four WordPress builds created for practice, each clearly marked as a practice project.',
    sites: [
      {
        slug: 'corporate',
        title: 'Company site in Elementor',
        tag: 'Practice project',
        body: 'Four-page company site on OceanWP and Elementor. The Sample Fix was measured here.',
        linkLabel: 'Read case study',
        href: '02-case-study-corporate.html',
        src: 'assets/shots/corporate-home-desktop.webp',
        alt: 'Home page of the corporate practice website on desktop',
        width: 1280,
        height: 800,
        slotLabel: '[NEEDED: corporate-home-desktop.webp (1280 x 800), cleaned desktop view of the corporate practice website]',
      },
      {
        slug: 'personal',
        title: 'One-page personal site',
        tag: 'Practice project',
        body: 'One-page personal build on OceanWP and Elementor with a Hire Me popup form.',
        linkLabel: 'Read case study',
        href: '05-case-study-personal.html',
        src: 'assets/shots/personal-home-desktop.webp',
        alt: 'Home section of the personal practice website on desktop',
        width: 1280,
        height: 800,
        slotLabel: '[NEEDED: personal-home-desktop.webp (1280 x 800), cleaned desktop view of the one-page personal practice website]',
      },
      {
        slug: 'blog',
        title: 'Travel blog in WordPress',
        tag: 'Practice project',
        body: '32 posts across six categories and a custom Destinations taxonomy on Blocksy.',
        linkLabel: 'Read case study',
        href: '03-case-study-blog.html',
        src: 'assets/shots/blog-home-desktop.webp',
        alt: 'Home page of the travel blog practice website on desktop',
        width: 1280,
        height: 800,
        slotLabel: '[NEEDED: blog-home-desktop.webp (1280 x 800), cleaned desktop view of the travel blog practice website]',
      },
      {
        slug: 'ecommerce',
        title: 'OneStopShop WooCommerce store',
        tag: 'Practice project',
        body: '30 practice products and Elementor shop templates. Nothing is for sale.',
        linkLabel: 'Read case study',
        href: '04-case-study-ecommerce.html',
        src: 'assets/shots/shop-home-desktop.webp',
        alt: 'First screen of the OneStopShop practice store on desktop',
        width: 1280,
        height: 800,
        slotLabel: '[NEEDED: shop-home-desktop.webp (1280 x 800), cleaned desktop first screen of the practice WooCommerce store]',
      },
    ],
  },
  siteSeo: {
    h2: "This site's own search setup",
    tag: 'Portfolio SEO case study',
    title: 'Technical SEO on evanexanes.github.io',
    body: 'Canonical tags, sitemap, JSON-LD and what automated checks missed on the previous site (5 October 2026). Live rebuild readings sit beside the 5 October baseline.',
    linkLabel: 'Read SEO case study',
    href: '11-case-study-seo.html',
    src: 'assets/shots/portfolio-pagespeed-mobile.webp',
    alt: 'Live Google PageSpeed Insights mobile report showing 100 across Performance, Accessibility, Best Practices and SEO',
    width: 1280,
    height: 800,
    slotLabel: '[NEEDED: Phase 7 PageSpeed shot]',
  },
  school: {
    h2: 'School projects',
    body: 'Two earlier software projects built in two-person teams at Asia Pacific College.',
    projects: [
      {
        slug: 'motopulse',
        title: 'MotoPulse',
        tag: 'School project (Python, heapq, JSON)',
        body: 'Terminal app that queues overdue motorcycle maintenance by urgency.',
        linkLabel: 'Read case study',
        href: '09-case-study-motopulse.html',
        src: 'assets/shots/motopulse-alerts-desktop.webp',
        alt: 'MotoPulse Python terminal urgent maintenance banner and prioritized alerts list',
        width: 1280,
        height: 800,
        slotLabel: '[NEEDED: Phase 5 MotoPulse capture]',
      },
      {
        slug: 'nctn-bank',
        title: 'NCTN Bank',
        tag: 'School project (Java, Swing)',
        body: 'Desktop banking app that locks an account after three wrong passwords.',
        linkLabel: 'Read case study',
        href: '10-case-study-nctn-bank.html',
        src: 'assets/shots/nctn-main-menu-desktop.webp',
        alt: 'NCTN Bank Java Swing JOptionPane main menu and account menu dialogs on desktop',
        width: 1280,
        height: 800,
        slotLabel: '[NEEDED: Phase 5 NCTN Bank capture]',
      },
    ],
  },
  closing: {
    h2: 'Want a technical check on your own site?',
    bodyPrefix: 'Read the Website Fix scope on ',
    bodyServicesLabel: 'Services',
    bodyServicesHref: 'services.html',
    bodySuffix: ', or book a free 30-minute call.',
  },
  footer: {
    ...homeCopy.footer,
    links: homeCopy.footer.links.map((link) =>
      link.slug === 'sample-fix' ? { ...link, href: 'sample-fix.html' } : link,
    ),
  },
};
