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
2026-12-10    Footer moved to siteCopy          EPPE
2026-12-10    Redesign 2: rebuild Work          EPPE
*/

import { projects } from './projects.js';

const a4 = projects.find((p) => p.slug === 'a4-portfolio-bootstrap');
const a3 = projects.find((p) => p.slug === 'a3-term-by-term-blog');

/* Structured section copy drawn verbatim from src/site/work-deck.txt. */
export const workCopy = {
  meta: {
    title: 'Work and Case Studies | Evan Exanes',
    description:
      'One measured Sample Website Fix, published bilingual client blog work, five own website builds and four school projects across Python, Java and web coursework.',
  },
  hero: {
    audience: 'One measured Fix, published client work, five own websites and four school builds',
    h1: 'Work and case studies',
    sub: 'Real screenshots, measured readings and honest scope across every project.',
    jumpAriaLabel: 'Jump to work sections',
    jumps: [
      { slug: 'client-work', label: 'Client work', href: '#client-work' },
      { slug: 'own-sites', label: 'Websites I built', href: '#own-sites' },
      { slug: 'school', label: 'School projects', href: '#school' },
    ],
  },
  featured: {
    h2: 'Featured: the Sample Website Fix',
    tag: 'Measured before and after, 4 December 2026',
    title: 'Four-page practice company site fixed in place',
    body: 'Mobile PageSpeed rose from 78 to 85, Lighthouse largest paint dropped from 5.3 s to 3.1 s, and Free Consultation now sits on the first phone screen.',
    linkLabel: 'Read the full Sample Fix report',
    href: '/sample-fix.html',
    desktopCaption: 'Corporate practice site after the Website Fix (4 Dec 2026)',
    desktopSrc: 'assets/shots/samplefix-after-desktop.webp',
    desktopAlt: 'Corporate practice site on desktop after the Fix, with a Free Consultation button in the hero',
    desktopWidth: 1440,
    desktopHeight: 900,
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
    problem:
      'The site needed 28 B2B articles written in English and 28 linked German partner pages built in WordPress between 12 March and 5 May 2026.',
    linkLabel: 'Read client case study',
    href: '/08-case-study-tecadvance-blog.html',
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
  own: {
    h2: 'Own websites and practice builds',
    body: "Four WordPress builds created for practice (each marked clearly as a practice project) alongside this portfolio's own search setup.",
    sites: [
      {
        slug: 'corporate',
        title: 'Company site in Elementor',
        tag: 'Practice project',
        problem:
          'Built a four-page practice company site on OceanWP and Elementor, later frozen and repaired to measure the Sample Website Fix.',
        linkLabel: 'Read case study',
        href: '/02-case-study-corporate.html',
        src: 'assets/shots/corporate-home-desktop.webp',
        alt: 'Home page of the corporate practice website on desktop',
        width: 1280,
        height: 800,
      },
      {
        slug: 'personal',
        title: 'One-page personal site',
        tag: 'Practice project',
        problem:
          'Built a one-page practice profile on OceanWP and Elementor around a Hire Me popup enquiry form.',
        linkLabel: 'Read case study',
        href: '/05-case-study-personal.html',
        src: 'assets/shots/personal-home-desktop.webp',
        alt: 'Home section of the one-page personal practice website on desktop',
        width: 1280,
        height: 800,
      },
      {
        slug: 'blog',
        title: 'Travel blog in WordPress',
        tag: 'Practice project',
        problem:
          'Organised 32 travel posts across six categories and a custom Destinations taxonomy on Blocksy.',
        linkLabel: 'Read case study',
        href: '/03-case-study-blog.html',
        src: 'assets/shots/blog-home-desktop.webp',
        alt: 'Home page of the travel blog practice website on desktop',
        width: 1280,
        height: 800,
      },
      {
        slug: 'ecommerce',
        title: 'OneStopShop WooCommerce store',
        tag: 'Practice project',
        problem:
          'Set up 30 practice products and Elementor shop templates in WooCommerce to test catalogue and filter pages; nothing is for sale.',
        linkLabel: 'Read case study',
        href: '/04-case-study-ecommerce.html',
        src: 'assets/shots/shop-home-desktop.webp',
        alt: 'First screen of the OneStopShop practice store on desktop',
        width: 1280,
        height: 800,
      },
      {
        slug: 'seo',
        title: 'Technical SEO on evanexanes.github.io',
        tag: 'Portfolio SEO case study',
        problem:
          'Added canonical tags, an XML sitemap and JSON-LD after logging what automated checks missed on the 5 October 2026 site.',
        linkLabel: 'Read case study',
        href: '/11-case-study-seo.html',
        src: 'assets/shots/portfolio-pagespeed-mobile.webp',
        alt: 'Live Google PageSpeed Insights mobile report showing 100 across Performance, Accessibility, Best Practices and SEO',
        width: 1280,
        height: 800,
      },
    ],
  },
  school: {
    h2: 'School projects',
    body: 'Four coursework builds from Asia Pacific College: two team software applications with case studies, and two earlier web programming repos.',
    projects: [
      {
        slug: 'motopulse',
        title: 'MotoPulse',
        tag: 'School project (Python, heapq, JSON)',
        problem:
          'Terminal app built in a two-person team that queues overdue motorcycle maintenance tasks by urgency.',
        linkLabel: 'Read case study',
        href: '/09-case-study-motopulse.html',
        src: 'assets/shots/motopulse-alerts-desktop.webp',
        alt: 'MotoPulse Python terminal urgent maintenance banner and prioritized alerts list',
        width: 1280,
        height: 800,
        external: false,
      },
      {
        slug: 'nctn-bank',
        title: 'NCTN Bank',
        tag: 'School project (Java, Swing)',
        problem:
          'Desktop banking app built in a two-person team that locks an account after three wrong passwords.',
        linkLabel: 'Read case study',
        href: '/10-case-study-nctn-bank.html',
        src: 'assets/shots/nctn-main-menu-desktop.webp',
        alt: 'NCTN Bank Java Swing JOptionPane main menu and account menu dialogs on desktop',
        width: 1280,
        height: 800,
        external: false,
      },
      {
        slug: 'a4-portfolio-bootstrap',
        title: 'Portfolio prototype in Bootstrap',
        tag: 'School project (HTML, CSS, Bootstrap)',
        problem:
          'Early responsive portfolio layout exercise built in Bootstrap grid classes for web programming coursework.',
        linkLabel: 'View code on GitHub',
        href: a4.repo,
        external: true,
      },
      {
        slug: 'a3-term-by-term-blog',
        title: 'Term-by-term blog',
        tag: 'School project (HTML, CSS)',
        problem:
          'Multi-page coursework reflection site written in plain HTML and CSS and hosted on GitHub Pages.',
        linkLabel: 'Open live site',
        href: a3.href,
        external: true,
      },
    ],
  },
  faq: {
    h2: 'Questions about this work',
    items: [
      {
        slug: 'practice-labels',
        q: 'Why are four websites marked as practice projects?',
        a: 'They were built to practise WordPress, Elementor, Blocksy and WooCommerce outside paid client engagements. Labelling them plainly keeps real client work separate from practice builds, and the company practice site is where the Sample Fix readings were measured.',
      },
      {
        slug: 'client-screenshots',
        q: 'Why are there no live screenshots on the client blog case study?',
        a: 'Live client page screenshots wait on written client permission. Instead, the case study documents the public bilingual publishing workflow and exact 56-page output from 12 March to 5 May 2026.',
      },
      {
        slug: 'school-relevance',
        q: 'What do the school projects show about website work?',
        a: 'MotoPulse and NCTN Bank show how I test edge cases, backups and failure states in code before anything ships, and the two coursework repos show earlier HTML and CSS builds kept public on GitHub.',
      },
      {
        slug: 'free-site-check',
        q: 'Can you look at my website before I decide?',
        a: 'Yes. Request a free site check on the Contact page with your website address, and I will email real readings and say whether the USD 600 Website Fix fits within 2 working days.',
      },
    ],
  },
};
