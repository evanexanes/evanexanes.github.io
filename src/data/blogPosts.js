/*
Program name : blogPosts.js
Description  : Blog index metadata, FAQs and three grounded technical articles from Evan's measured work.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

/* Index copy, topic list and index FAQ shown on /blog.html. */
export const blogCopy = {
  meta: {
    title: 'Blog | Website Fix Notes by Evan Exanes',
    description: 'Practical guides on mobile page speed, search metadata and safe WordPress or Wix site repairs from real measured work.',
  },
  hero: {
    eyebrow: 'Blog',
    h1: 'Questions about your website, answered',
    intro: 'Short technical notes from my own measured builds and site fixes. Every figure below comes from real tests run in the open.',
  },
  topics: ['All', 'Speed and UX', 'Technical SEO', 'Site Fixes'],
  faq: {
    h2: 'Questions about these notes',
    items: [
      {
        q: 'Where do the measurements in these articles come from?',
        a: 'Every reading comes directly from my own practice sites, my portfolio build gates, or public software coursework documented on this site.',
        link: { text: 'Read the Sample Fix', href: '/sample-fix.html' },
      },
      {
        q: 'Do you test recommendations on a live client site?',
        a: 'No. Every repair runs on an isolated working copy backed by a full pre-work backup, and nothing goes live until you approve it.',
      },
      {
        q: 'Can you check whether these issues affect my own website?',
        a: 'Yes. Send your website URL through the contact form and I will inspect your pages and reply within 2 working days at no cost.',
        link: { text: 'Request a free site check', href: '/07-contact.html' },
      },
    ],
  },
};

/* Three grounded technical articles backed by Evan's measured builds and audits. */
export const blogPosts = [
  {
    slug: 'why-slow-wordpress-pages-lose-mobile-enquiries',
    title: 'Why a slow WordPress page loses mobile enquiries before visitors see your button',
    topic: 'Speed and UX',
    date: '10 December 2026',
    dateIso: '2026-12-10',
    readTime: '4 min read',
    author: 'Evan Exanes',
    summary: 'On our measured four-page WordPress practice site, mobile main content took 5.3 seconds and the enquiry button sat below the first phone screen. Trimming 376 KB of unused assets and placing one working CTA above the fold lifted mobile PageSpeed from 78 to 85.',
    metaDescription: 'How unoptimized WordPress scripts and buried buttons cost mobile enquiries, with measured before-and-after PageSpeed figures.',
    image: {
      src: '/assets/shots/samplefix-after-pagespeed-mobile.webp',
      alt: 'Google PageSpeed Insights mobile result after the Sample Website Fix showing a score of 85',
      width: 1280,
      height: 1000,
    },
    sections: [
      {
        id: 'what-visitors-hit-first',
        label: 'What visitors hit first',
        body: 'Most small business visitors open your link on a phone over mobile data, not an office desktop. In our December 2026 audit of a four-page Elementor practice site, Lighthouse measured 5.3 seconds before the largest hero text or visual finished painting on a phone screen.',
      },
      {
        id: 'unused-code-blocks-rendering',
        label: 'Unused scripts block rendering',
        body: 'Page builders often load full icon libraries, slider scripts and multiple Google Font families on every page even when only one button is rendered. Removing unused stylesheets and JavaScript on the practice site cut 376 KB from initial transfer and brought Largest Contentful Paint down to 4.0 seconds before cleanup and 3.1 seconds after trimming oversized images.',
      },
      {
        id: 'dead-first-screen-cta',
        label: 'A buried or broken button',
        body: 'Even fast pages lose enquiries when the first phone screen contains no working next step. Before the fix, the 390 by 844 phone view showed a hero headline with a Free Consultation button that scrolled nowhere. Adding one clear contact route and 44 px minimum tap targets fixed the mobile path without redesigning the brand.',
      },
      {
        id: 'how-to-verify-yours',
        label: 'How to verify your own page',
        body: 'Open Google PageSpeed Insights on mobile and check two numbers: Largest Contentful Paint and whether your own thumb can tap your primary enquiry link without scrolling. Every item in the USD 600 Website Fix targets those measurable bottlenecks on a working copy first.',
      },
    ],
    faq: [
      {
        q: 'Why did mobile PageSpeed reach 85 instead of 100 on the WordPress practice site?',
        a: 'Hosted font stylesheets and remaining builder scripts stay outside single-plugin tweaks on WordPress. I report the real ceiling honestly rather than cherry-picking desktop runs.',
      },
      {
        q: 'Do you delete Elementor or switch my theme to make WordPress faster?',
        a: 'No. The Website Fix keeps your existing theme and visual layout intact while removing dead scripts, resizing heavy media and fixing layout congestion.',
      },
      {
        q: 'How can I check if mobile layout or speed is costing me leads?',
        a: 'Send your site URL for a free check and I will reply within 2 working days with your measured mobile readings and concrete recommendations.',
      },
    ],
  },
  {
    slug: 'why-your-site-shows-no-description-in-google',
    title: 'Why Google shows blank or copied snippets for small business pages',
    topic: 'Technical SEO',
    date: '10 December 2026',
    dateIso: '2026-12-10',
    readTime: '4 min read',
    author: 'Evan Exanes',
    summary: 'Missing meta descriptions, duplicate page titles, broken canonical URLs and invalid schema stop search engines from understanding your services. Here is what our 0-to-7 metadata cleanup and structured-data gate caught.',
    metaDescription: 'Why small business websites show weak search snippets, and how unique titles, descriptions, canonicals and JSON-LD fix search clarity.',
    image: {
      src: '/assets/shots/portfolio-seo-jsonld-gate.webp',
      alt: 'Structured-data JSON-LD validation check passing across all portfolio pages with zero problems',
      width: 1280,
      height: 800,
    },
    sections: [
      {
        id: 'copied-menu-snippets',
        label: 'Why snippets look random',
        body: 'When a page lacks a unique meta description tag or repeats generic titles such as Home or Services without context, search engines pull random navigation text from the top of the page. In our practice site check, zero of seven pages carried a description before repair.',
      },
      {
        id: 'canonicals-and-sitemaps',
        label: 'Canonicals and sitemaps keep URLs clean',
        body: 'Template exports often point canonical tags to staging domains or omit pages from sitemap.xml. Updating all internal links, verifying HTTP 200 status across every route and pairing clean robots.txt directives ensures crawlers index the real public address.',
      },
      {
        id: 'schema-matching-visible-text',
        label: 'Schema that matches visible text',
        body: 'Adding JSON-LD structured data for WebSite, Service, ProfilePage and FAQPage works only when every claim inside the script matches visible page text. Never inject fabricated Review or AggregateRating schemas, which violate search guidelines.',
      },
      {
        id: 'automated-checks-prevent-drift',
        label: 'Verify every page automatically',
        body: 'On this portfolio, every build runs automated URL, anchor and JSON-LD parity gates before deploy so broken fragments, missing titles or mismatched schemas fail immediately.',
      },
    ],
    faq: [
      {
        q: 'Does adding FAQPage schema guarantee expanded FAQ rich results in Google?',
        a: 'No. Since August 2023 Google displays FAQ rich results primarily for government and health domains. Clean schema still gives search and AI crawlers exact, structured facts.',
      },
      {
        q: 'Will changing meta descriptions break my live page design?',
        a: 'No. Page titles, meta descriptions, canonical links and JSON-LD sit cleanly inside the document head without changing visual styling.',
      },
      {
        q: 'How many pages are covered for search basics in the Website Fix?',
        a: 'The USD 600 Website Fix covers up to 10 core pages, including your Home, Services, About and Contact pages.',
      },
    ],
  },
  {
    slug: 'how-i-fix-live-client-sites-without-breaking-them',
    title: 'How to fix a live WordPress or Wix site without risking downtime',
    topic: 'Site Fixes',
    date: '10 December 2026',
    dateIso: '2026-12-10',
    readTime: '3 min read',
    author: 'Evan Exanes',
    summary: 'Editing CSS or plugins straight on a live business website invites broken checkouts and lost enquiries. A strict backup-first staging copy lets you inspect every fix side by side before anything switches live.',
    metaDescription: 'Why website repairs should never run on live pages, and how backup-first staging copies and 14-day restore terms protect your site.',
    image: {
      src: '/assets/shots/samplefix-after-desktop.webp',
      alt: 'Repaired website rendered cleanly on a desktop screen with working layout and enquiry button',
      width: 1440,
      height: 900,
    },
    sections: [
      {
        id: 'never-edit-live',
        label: 'Why live edits go wrong',
        body: 'Updating plugins, dequeuing scripts or changing header HTML directly on a live production domain leaves visitors hitting broken buttons while fixes are mid-flight. If a plugin update conflicts, recovery under pressure wastes hours.',
      },
      {
        id: 'step-one-full-backup',
        label: 'Day 1 starts with a full backup',
        body: 'Before changing a single line of configuration or styling, I take a complete pre-work backup kept separately in your name and clone the site onto a private working copy. Your real domain stays untouched throughout development.',
      },
      {
        id: 'approve-before-switch',
        label: 'You review before going live',
        body: 'You inspect the repaired copy alongside before-and-after PageSpeed readings and mobile captures, check every link and contact submission, and pay the second half only when you approve the switch.',
      },
      {
        id: 'fourteen-day-protection',
        label: 'Written 14-day restore guarantee',
        body: 'Once the approved copy goes live, if anything that worked on your pre-work backup stops working within 14 days because of the Fix, I restore and repair it within 3 working days at zero extra fee.',
      },
    ],
    faq: [
      {
        q: 'Who keeps ownership of backups, logins and files after handover?',
        a: 'You do. Every account, login, backup archive and edited file stays registered in your business name with zero lock-in.',
      },
      {
        q: 'Can you still help if my site is on Wix instead of WordPress?',
        a: 'Yes. While WordPress allows deeper script pruning, mobile layout repair, clean metadata, image compression and contact routing all work safely on Wix or static template sites.',
      },
      {
        q: 'What if my site turns out to need a full rebuild rather than a Fix?',
        a: 'During the free site check I tell you plainly if template constraints block the Fix and quote a custom rebuild in writing before any commitment.',
      },
    ],
  },
];
