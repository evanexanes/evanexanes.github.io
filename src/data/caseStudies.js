/*
Program name : caseStudies.js
Description  : Approved verbatim copy and structure for all eight rebuilt case study pages.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-06    Relabel page 05 next link         EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-07    Add live figures to page 11       EPPE
2026-12-07    Add page 02 and 05 screenshots  EPPE
2026-12-07    Correct popup form caption       EPPE
2026-12-08    Add 03 and 04 shots, metrics    EPPE
2026-12-09    Wire 08, 09 and 11 visuals      EPPE
2026-12-09    Wire NCTN Bank desktop shots    EPPE
2026-12-10    Footer moved to siteCopy          EPPE
2026-12-10    Redesign 2: add FAQ, drop CTA   EPPE
*/


/* Ordered array of all eight case studies keyed by slug, matching the approved copy decks. */
export const caseStudies = [
  {
    slug: '02-case-study-corporate',
    ns: 'cs02',
    variant: 'standard',
    meta: {
      title: 'Case Study: Four-Page Company Site in Elementor | Evan Exanes',
      description:
        'Four-page WordPress and Elementor practice company site on OceanWP, later used as the site for the measured Sample Website Fix.',
      breadcrumb: 'Case Study: Four-Page Company Site in Elementor',
    },
    hero: {
      prooftop: 'Practice project: sample company content, not a client',
      h1: 'A four-page company site, built in Elementor',
      sub: "Home, About, Services and Contact for a made-up company, built from Elementor's standard widgets on the OceanWP theme. Later used for the measured Sample Website Fix.",
      links: [
        {
          slug: 'live-site',
          label: 'View live site',
          href: 'https://evanexanes.github.io/corporate-website/',
          external: true,
          primary: true,
        },
        {
          slug: 'github',
          label: 'View on GitHub',
          href: 'https://github.com/evanexanes/corporate-website',
          external: true,
          primary: false,
        },
        {
          slug: 'sample-fix',
          label: 'Read the Sample Fix',
          href: '/sample-fix.html',
          external: false,
          primary: false,
        },
      ],
      visual: {
        kind: 'pair',
        desktopSrc: 'assets/shots/corporate-home-desktop.webp',
        desktopAlt: 'Home page of the corporate practice website on desktop',
        desktopWidth: 1280,
        desktopHeight: 800,
        desktopSlot:
          '[NEEDED: corporate-home-desktop.webp (1280 x 800), cleaned desktop view of the four-page corporate practice site]',
        phoneSrc: 'assets/shots/corporate-home-phone.webp',
        phoneAlt: 'Home page of the corporate practice website on a phone',
        phoneWidth: 780,
        phoneHeight: 1688,
        phoneSlot:
          '[NEEDED: corporate-home-phone.webp (780 x 1688), cleaned phone view of the four-page corporate practice site]',
        caption: 'Cleaned desktop and phone captures of the four-page corporate practice site',
      },
    },
    proof: {
      h2: 'At a glance',
      facts: [
        { slug: 'role', label: 'Role', value: 'Solo build' },
        { slug: 'size', label: 'Build size', value: '4 pages' },
        { slug: 'stack', label: 'Stack', value: 'WordPress, Elementor, OceanWP, Contact Form 7' },
        {
          slug: 'status',
          label: 'Status',
          value: 'Practice project (sample content; static copy on GitHub Pages)',
        },
      ],
    },
    value: {
      h2: 'What I built',
      body: 'A small company website covering the four core pages most local service businesses start with. The point was practising clean page structure in Elementor, not representing a real firm.',
      shots: [
        {
          slug: 'about',
          src: 'assets/shots/corporate-about-desktop.webp',
          alt: 'Questions and answers accordions on the corporate About page',
          width: 1280,
          height: 800,
          slotLabel:
            '[NEEDED: corporate-about-desktop.webp (1280 x 800), cleaned desktop view of the corporate About page]',
          aspect: '1280 / 800',
          caption: "About page using two native accordions inside OceanWP's shared header and footer.",
        },
        {
          slug: 'services',
          src: 'assets/shots/corporate-services-desktop.webp',
          alt: 'Service blocks on the corporate Services page',
          width: 1280,
          height: 800,
          slotLabel:
            '[NEEDED: corporate-services-desktop.webp (1280 x 800), cleaned desktop view of the corporate Services page]',
          aspect: '1280 / 800',
          caption: 'Services page arranged as headed service blocks using standard Elementor widgets.',
        },
        {
          slug: 'contact',
          src: 'assets/shots/corporate-contact-desktop.webp',
          alt: 'Contact form and email address on the corporate Contact page',
          width: 1280,
          height: 800,
          slotLabel:
            '[NEEDED: corporate-contact-desktop.webp (1280 x 800), cleaned desktop view of the corporate Contact page]',
          aspect: '1280 / 800',
          caption:
            'Contact page pairing an icon list of business details with a Contact Form 7 form (routed through Web3Forms on the static copy).',
        },
      ],
    },
    compare: {
      h2: 'Results and live-copy limits',
      body: 'The live version is a static copy because GitHub Pages cannot run PHP, so Contact Form 7 routes through Web3Forms instead. In December 2026 I ran the measured Sample Website Fix on this static copy (before a separate content clean-up removed its made-up counters, team and testimonial).',
      metrics: [
        { slug: 'pagespeed', label: 'Mobile PageSpeed (Fix-only)', value: '78 before to 85 after' },
        { slug: 'lcp', label: 'Lighthouse mobile LCP (Fix-only)', value: '5.3 s before to 3.1 s after' },
        {
          slug: 'enquiry',
          label: 'First phone screen enquiry',
          value: 'None to visible Free Consultation button',
        },
      ],
      link: {
        label: 'See full before-and-after evidence on Sample Fix',
        href: '/sample-fix.html',
      },
      visual: {
        kind: 'slot',
        src: 'assets/shots/samplefix-after-pagespeed-mobile.webp',
        alt: 'Google PageSpeed Insights mobile report after the Fix, Performance 85',
        width: 1280,
        height: 1000,
        slotLabel:
          '[NEEDED: samplefix-after-pagespeed-mobile.webp (1280 x 1000), Google PageSpeed Insights mobile capture after the Fix-only pass]',
        aspect: '1280 / 1000',
        caption:
          'Google PageSpeed Insights mobile capture after the Fix-only pass (4 December 2026, score 85)',
      },
    },
    how: {
      h2: 'What I would do differently',
      body: "Every page here was built one by one with no saved Elementor templates, so adding a fifth page meant starting from a blank canvas. My later WooCommerce store build uses Elementor's theme builder with one reusable template per page type, and this company site would have been easier to maintain built the same way.",
    },
    faq: {
      h2: "Questions about this build",
      items: [
        {
          slug: 'q1',
          q: "How does this case study differ from the Sample Website Fix page?",
          a: "This page documents how the four-page Elementor practice site was built originally. The Sample Fix page measures the technical speed, mobile layout, contact-path and search-basics repair run on top of it on 4 December 2026.",
        },
        {
          slug: 'q2',
          q: "Does the live WordPress contact form work without PHP on GitHub Pages?",
          a: "Contact Form 7 cannot run natively on static hosting, so the exported Contact page submits through Web3Forms while keeping the four original fields.",
        },
        {
          slug: 'q3',
          q: "Can you fix an existing Elementor site built without saved templates?",
          a: "Yes. Most small business Elementor sites are put together page by page, and the USD 600 Website Fix targets their heavy images, unused icon fonts, script weight and search basics without rebuilding your templates.",
        },
      ],
    },
    closer: {
      prev: { label: 'Back to Work', href: '/work.html' },
      next: { label: 'Next: Travel blog in WordPress', href: '/03-case-study-blog.html' },
    },
  },
  {
    slug: '03-case-study-blog',
    ns: 'cs03',
    variant: 'standard',
    meta: {
      title: 'Case Study: Travel Blog in WordPress | Evan Exanes',
      description:
        'WordPress travel blog on Blocksy with 32 posts, six categories and a custom Destinations taxonomy built with Custom Post Type UI.',
      breadcrumb: 'Case Study: Travel Blog in WordPress',
    },
    hero: {
      prooftop: 'Practice project: sample article text, not a client',
      h1: 'A travel blog you can browse by trip type or by place',
      sub: 'Thirty-two posts sorted two ways at once on the Blocksy theme: six categories for the kind of post, and a custom Destinations taxonomy for 17 places.',
      links: [
        {
          slug: 'live-site',
          label: 'View live site',
          href: 'https://evanexanes.github.io/blog-website/',
          external: true,
          primary: true,
        },
        {
          slug: 'github',
          label: 'View on GitHub',
          href: 'https://github.com/evanexanes/blog-website',
          external: true,
          primary: false,
        },
      ],
      visual: {
        kind: 'pair',
        desktopSrc: 'assets/shots/blog-home-desktop.webp',
        desktopAlt: 'Home page of the travel blog practice website on desktop',
        desktopWidth: 1280,
        desktopHeight: 800,
        desktopSlot:
          '[NEEDED: blog-home-desktop.webp (1280 x 800), cleaned desktop view of the travel blog home page]',
        phoneSrc: 'assets/shots/blog-home-phone.webp',
        phoneAlt: 'Home page of the travel blog practice website on a phone',
        phoneWidth: 780,
        phoneHeight: 1688,
        phoneSlot:
          '[NEEDED: blog-home-phone.webp (780 x 1688), cleaned phone view of the travel blog home page]',
        caption: 'Cleaned desktop and phone captures of the travel blog home page',
      },
    },
    proof: {
      h2: 'At a glance',
      facts: [
        { slug: 'role', label: 'Role', value: 'Solo build' },
        { slug: 'size', label: 'Build size', value: '32 posts, 6 categories, 17 destinations' },
        {
          slug: 'stack',
          label: 'Stack',
          value: 'WordPress, Blocksy, Custom Post Type UI, Contact Form 7',
        },
        {
          slug: 'status',
          label: 'Status',
          value: 'Practice project (static copy; sample content cleared December 2026)',
        },
      ],
    },
    value: {
      h2: 'What I built',
      body: 'A multi-archive blog built to test separating content type from location in WordPress, alongside About, Advertise and newsletter sign-up pages.',
      shots: [
        {
          slug: 'categories',
          src: 'assets/shots/blog-destinations-desktop.webp',
          alt: 'Top Destinations tiles for Paris, Dubai and Malaysia on the travel blog home page',
          width: 1280,
          height: 800,
          slotLabel:
            '[NEEDED: blog-destinations-desktop.webp (1280 x 800), Top Destinations tiles on the cleaned blog home page]',
          aspect: '1280 / 800',
          caption:
            'Top Destinations tiles on the cleaned home page alongside six trip-type categories across 32 posts: Itineraries (13), Activities (8), Airbnb (5), Hotels (4), Stays (1 direct) and Food (1).',
        },
        {
          slug: 'destinations',
          src: 'assets/shots/blog-destination-dubai-desktop.webp',
          alt: 'Dubai destination archive page with breadcrumb and post cards on the travel blog',
          width: 1280,
          height: 800,
          slotLabel:
            '[NEEDED: blog-destination-dubai-desktop.webp (1280 x 800), Dubai archive inside the custom Destinations taxonomy]',
          aspect: '1280 / 800',
          caption:
            'Dubai archive inside the custom Destinations taxonomy built with Custom Post Type UI, holding 17 places (such as Penang, Chicago, Bali and Dubai) plus activity tags.',
        },
        {
          slug: 'forms',
          src: 'assets/shots/blog-newsletter-desktop.webp',
          alt: 'Newsletter sign-up form and footer on the travel blog practice website',
          width: 1280,
          height: 800,
          slotLabel:
            '[NEEDED: blog-newsletter-desktop.webp (1280 x 800), newsletter sign-up page on the cleaned travel blog]',
          aspect: '1280 / 800',
          caption:
            'Newsletter sign-up page and footer form alongside the Advertise contact form (routed via Web3Forms on the static copy; search and comments note they require PHP).',
        },
      ],
    },
    compare: {
      h2: 'Results and live-copy limits',
      body: 'A December 2026 clean-up replaced placeholder Latin text, removed default WordPress posts, swapped the placeholder logo and outside avatar and replaced unconfirmed home and group photos. On the cleaned static export measured locally with Lighthouse 13.6.0 on 8 December 2026 (three runs, noindex SEO omitted), mobile median scored 75 performance with 6.6 s LCP, 96 accessibility and 96 best practices. Posts, categories and destination archives run on GitHub Pages, while search, comments and a real mailing list require PHP.',
      metrics: [
        {
          slug: 'speed',
          label: 'Lighthouse mobile (local, 3 runs)',
          value: '75 performance, 6.6 s LCP, 96 accessibility',
        },
        {
          slug: 'archives',
          label: 'Working archives on static copy',
          value: '32 posts, 6 categories, 17 destinations',
        },
      ],
      visual: {
        kind: 'slot',
        src: 'assets/shots/blog-destination-dubai-desktop.webp',
        alt: 'Dubai destination archive page on the cleaned travel blog',
        width: 1280,
        height: 800,
        slotLabel:
          '[NEEDED: blog-destination-dubai-desktop.webp (1280 x 800), cleaned Dubai destination archive rendered on the static export]',
        aspect: '1280 / 800',
        caption: 'Cleaned Dubai destination archive rendered on the static export (December 2026)',
      },
    },
    how: {
      h2: 'What I would do differently',
      body: 'I configured Destinations as a hierarchy and never nested it: all 17 places sit flat at the top level, so Chicago is not under Illinois and cities sit beside countries. Tags drifted too ("Paragliding" and "Paraglding", "Jet-Ski" and "Jetski"), and Stays holds 1 post while Hotels and Airbnb hold 9 between them, showing Stays belonged as their parent category.',
    },
    faq: {
      h2: "Questions about this build",
      items: [
        {
          slug: 'q1',
          q: "Why separate trip type from destination in two WordPress taxonomies?",
          a: "Keeping trip-type categories separate from a custom Destinations taxonomy lets visitors browse all Hotels regardless of country, or browse everything in Dubai regardless of format, without duplicating posts.",
        },
        {
          slug: 'q2',
          q: "Why is mobile LCP 6.6 s in the December 2026 Lighthouse run?",
          a: "This build only had its demo text and unconfirmed images cleaned up; unlike the Corporate practice site, I did not run the USD 600 speed repair pass on the exported blog pages.",
        },
        {
          slug: 'q3',
          q: "Which parts of the exported travel blog do not work without PHP?",
          a: "All 32 posts, six categories and 17 destination archives open normally on static hosting, while live WordPress search, comment posting and mailing-list storage require a live PHP server.",
        },
      ],
    },
    closer: {
      prev: { label: 'Back to Work', href: '/work.html' },
      next: { label: 'Next: OneStopShop WooCommerce store', href: '/04-case-study-ecommerce.html' },
    },
  },
  {
    slug: '04-case-study-ecommerce',
    ns: 'cs04',
    variant: 'standard',
    meta: {
      title: 'Case Study: OneStopShop WooCommerce Store | Evan Exanes',
      description:
        'Practice WooCommerce store on Hello Elementor with 30 products, 44 size and colour variations and 14 Elementor theme-builder templates.',
      breadcrumb: 'Case Study: OneStopShop WooCommerce Store',
    },
    hero: {
      prooftop: 'Practice project: sample catalogue data only, nothing is for sale',
      h1: 'A WooCommerce store with a template for every page type',
      sub: 'OneStopShop is a practice store on Hello Elementor with 30 products, 44 size and colour variations and 14 Elementor theme-builder templates across shop, product, cart and account pages.',
      links: [
        {
          slug: 'live-site',
          label: 'View live site',
          href: 'https://evanexanes.github.io/ecommerce-website/',
          external: true,
          primary: true,
        },
        {
          slug: 'github',
          label: 'View on GitHub',
          href: 'https://github.com/evanexanes/ecommerce-website',
          external: true,
          primary: false,
        },
      ],
      visual: {
        kind: 'pair',
        desktopSrc: 'assets/shots/shop-home-desktop.webp',
        desktopAlt: 'First screen of the OneStopShop practice store on desktop',
        desktopWidth: 1280,
        desktopHeight: 800,
        desktopSlot:
          '[NEEDED: shop-home-desktop.webp (1280 x 800), cleaned desktop first screen of the practice store front]',
        phoneSrc: 'assets/shots/shop-home-phone.webp',
        phoneAlt: 'First screen of the OneStopShop practice store on a phone',
        phoneWidth: 780,
        phoneHeight: 1688,
        phoneSlot:
          '[NEEDED: shop-home-phone.webp (780 x 1688), cleaned phone first screen of the practice store front]',
        caption: 'Cleaned desktop and phone captures of the practice store front',
      },
    },
    proof: {
      h2: 'At a glance',
      facts: [
        { slug: 'role', label: 'Role', value: 'Solo build' },
        {
          slug: 'size',
          label: 'Build size',
          value: '30 products, 44 variations, 14 Elementor templates',
        },
        {
          slug: 'stack',
          label: 'Stack',
          value: 'WordPress, WooCommerce, Hello Elementor, Themify Product Filter',
        },
        {
          slug: 'status',
          label: 'Status',
          value: 'Practice project (sample data; cleaned December 2026)',
        },
      ],
    },
    value: {
      h2: 'What I built',
      body: 'A template-driven WooCommerce catalogue designed so WooCommerce holds every product attribute while Elementor theme-builder templates render every page layout consistently.',
      shots: [
        {
          slug: 'catalogue',
          src: 'assets/shots/shop-cart-desktop.webp',
          alt: 'Empty cart template on the OneStopShop practice store',
          width: 1280,
          height: 800,
          slotLabel:
            '[NEEDED: shop-cart-desktop.webp (1280 x 800), empty cart template on the OneStopShop practice store]',
          aspect: '1280 / 800',
          caption:
            'Empty cart template from the 14 Elementor theme-builder templates built around the 30-product, 44-variation catalogue across 14 categories, 8 sample brands and 3 collections (product grids stay off screenshots because sample product photos have unconfirmed licences).',
        },
        {
          slug: 'templates',
          src: 'assets/shots/shop-account-desktop.webp',
          alt: 'My Account login and registration template on the OneStopShop practice store',
          width: 1280,
          height: 800,
          slotLabel:
            '[NEEDED: shop-account-desktop.webp (1280 x 800), My Account login and registration template on OneStopShop]',
          aspect: '1280 / 800',
          caption:
            'My Account login and registration template inside the shared header with mega menu and mini cart, one of 14 Elementor theme-builder templates covering product, archive, cart and account layouts.',
        },
        {
          slug: 'flows',
          src: 'assets/shots/shop-thankyou-desktop.webp',
          alt: 'Shared header and cleaned footer on the custom thank-you route of OneStopShop',
          width: 1280,
          height: 800,
          slotLabel:
            '[NEEDED: shop-thankyou-desktop.webp (1280 x 800), shared header and cleaned footer on the custom thank-you route]',
          aspect: '1280 / 800',
          caption:
            'Shared header and cleaned footer on the custom thank-you route after removing footer payment marks (order details, cart, checkout, product filter and live search require PHP and WordPress).',
        },
      ],
    },
    compare: {
      h2: 'Results and live-copy limits',
      body: 'A December 2026 clean-up replaced placeholder Latin text, removed invented counters and footer payment marks, fixed sideways scroll across 67 pages on phones and replaced first-screen images with licensed Pexels photos. On the cleaned static export measured locally with Lighthouse 13.6.0 on 8 December 2026 (three runs, noindex SEO omitted), mobile median scored 59 performance with 11.7 s LCP, 83 accessibility and 96 best practices. Shop, category and product pages browse statically and the support popup sends through Web3Forms, while cart, checkout, accounts, filtering and search require PHP.',
      metrics: [
        {
          slug: 'speed',
          label: 'Lighthouse mobile (local, 3 runs)',
          value: '59 performance, 11.7 s LCP, 83 accessibility',
        },
        {
          slug: 'coverage',
          label: 'Theme-builder coverage',
          value: '14 reusable templates across shop flows',
        },
      ],
      visual: {
        kind: 'slot',
        src: 'assets/shots/shop-account-desktop.webp',
        alt: 'My Account page on the cleaned OneStopShop static export',
        width: 1280,
        height: 800,
        slotLabel:
          '[NEEDED: shop-account-desktop.webp (1280 x 800), cleaned account template rendered on the static export]',
        aspect: '1280 / 800',
        caption: 'Cleaned account template rendered on the static export after the December 2026 clean-up',
      },
    },
    how: {
      h2: 'What I would do differently',
      body: 'All 14 categories sit flat at the top level, mixing three levels of detail in one row: Aquatic, Citrus, Woody and Spicy belong under Fragrance; Desktop, Mobile and Laptops under Electronics; Shirts, Bottoms and Shoes under Clothing. Next time I would design the category hierarchy first and import products afterwards.',
    },
    faq: {
      h2: "Questions about this build",
      items: [
        {
          slug: 'q1',
          q: "Does the USD 600 Website Fix cover an online shop like this?",
          a: "No. WooCommerce shops with a product catalogue sit outside the USD 600 Fix because plugins, variations and checkout flows need separate testing. If you run a store, I tell you plainly in my site-check reply and send a written Rebuild or store-scope quote instead.",
        },
        {
          slug: 'q2',
          q: "Why are mobile speed scores 59 performance and 11.7 s LCP here?",
          a: "The December 2026 pass on this practice store only cleaned placeholder data and sideways scroll on 67 pages; no speed compression or script pass was run on it.",
        },
        {
          slug: 'q3',
          q: "Why show empty cart and login screens instead of product grids?",
          a: "Sample product images uploaded during early practice had unconfirmed licences, so those grids stay off public screenshots while the 14 reusable Elementor layout templates remain visible.",
        },
      ],
    },
    closer: {
      prev: { label: 'Back to Work', href: '/work.html' },
      next: { label: 'Next: One-page personal site', href: '/05-case-study-personal.html' },
    },
  },
  {
    slug: '05-case-study-personal',
    ns: 'cs05',
    variant: 'standard',
    meta: {
      title: 'Case Study: One-Page Personal Site in Elementor | Evan Exanes',
      description:
        'Earlier one-page personal website from June 2025 built in Elementor on OceanWP with a Popup Maker Hire Me enquiry form.',
      breadcrumb: 'Case Study: One-Page Personal Site in Elementor',
    },
    hero: {
      prooftop: 'Practice project: earlier personal site from June 2025, cleaned December 2026',
      h1: 'A one-page personal site with a Hire Me popup',
      sub: 'One scrolling page built in my first year of BSIT to learn Elementor on OceanWP: introduction, six skills, three services and a Hire Me enquiry popup.',
      links: [
        {
          slug: 'live-site',
          label: 'View live site',
          href: 'https://evanexanes.github.io/personal-website/',
          external: true,
          primary: true,
        },
        {
          slug: 'github',
          label: 'View on GitHub',
          href: 'https://github.com/evanexanes/personal-website',
          external: true,
          primary: false,
        },
      ],
      visual: {
        kind: 'pair',
        desktopSrc: 'assets/shots/personal-home-desktop.webp',
        desktopAlt: 'Home section of the personal practice website on desktop',
        desktopWidth: 1280,
        desktopHeight: 800,
        desktopSlot:
          '[NEEDED: personal-home-desktop.webp (1280 x 800), cleaned desktop view of the one-page personal site]',
        phoneSrc: 'assets/shots/personal-home-phone.webp',
        phoneAlt: 'Home section of the personal practice website on a phone',
        phoneWidth: 780,
        phoneHeight: 1688,
        phoneSlot:
          '[NEEDED: personal-home-phone.webp (780 x 1688), cleaned phone view of the one-page personal site]',
        caption: 'Cleaned desktop and phone captures of the one-page personal site',
      },
    },
    proof: {
      h2: 'At a glance',
      facts: [
        { slug: 'role', label: 'Role', value: 'Solo build (84 saved revisions, 3 to 20 June 2025)' },
        {
          slug: 'size',
          label: 'Build size',
          value: '1 scrolling page, 4 anchor sections, 1 popup form',
        },
        {
          slug: 'stack',
          label: 'Stack',
          value: 'WordPress, Elementor, OceanWP, Popup Maker, Contact Form 7',
        },
        {
          slug: 'status',
          label: 'Status',
          value: 'Practice project (sample content cleared December 2026)',
        },
      ],
    },
    value: {
      h2: 'What I built',
      body: 'Built section by section across 84 revisions in June 2025 so visitors could read my background and open a Hire Me form without leaving the page.',
      shots: [
        {
          slug: 'about',
          src: 'assets/shots/personal-about-desktop.webp',
          alt: 'About Me and skills section of the personal practice website',
          width: 1280,
          height: 800,
          slotLabel:
            '[NEEDED: personal-about-desktop.webp (1280 x 800), cleaned desktop view of the personal site About and skills section]',
          aspect: '1280 / 800',
          caption:
            'Anchor-linked sections listing six skills (WordPress, web design, Canva, video editing, MS Office and troubleshooting) as a plain list after replacing unmeasured percentage bars.',
        },
        {
          slug: 'popup',
          src: 'assets/shots/personal-popup-phone.webp',
          alt: 'Hire Me popup form on the personal practice website on a phone',
          width: 780,
          height: 1688,
          slotLabel:
            '[NEEDED: personal-popup-phone.webp (780 x 1688), cleaned phone view of the Hire Me popup form]',
          aspect: '780 / 1688',
          caption:
            'Popup Maker modal triggered by every Hire Me button, holding a six-field form (name, email, business name, service, subject and an optional message) wired to Web3Forms on the static export.',
        },
      ],
    },
    compare: {
      h2: 'Results and live-copy limits',
      body: 'Not measured for speed in this rebuild (the measured Sample Fix ran on the corporate practice site instead). On the static GitHub Pages copy, the page, anchor menu and Hire Me popup work cleanly via Web3Forms, while WordPress site search notes that it requires PHP.',
      metrics: [
        { slug: 'benchmark', label: 'Speed benchmark', value: 'Not measured in this rebuild' },
        {
          slug: 'cleanup',
          label: 'December 2026 clean-up',
          value:
            'Removed footer lorem ipsum, Apple Facebook box, dead social icons and unmeasured skill bars',
        },
      ],
      visual: {
        kind: 'slot',
        src: 'assets/shots/personal-popup-phone.webp',
        alt: 'Hire Me popup form on the personal practice website on a phone',
        width: 780,
        height: 1688,
        slotLabel:
          '[NEEDED: personal-popup-phone.webp (780 x 1688), cleaned Hire Me popup form on a phone viewport]',
        aspect: '780 / 1688',
        caption: 'Cleaned Hire Me popup form rendered on a phone viewport',
      },
    },
    how: {
      h2: 'What I would do differently',
      body: 'I built the About section twice (one copy for desktop, one for phones), so every text edit had to be repeated in two places; a single responsive section would have avoided that. I also originally shipped it with leftover theme demo blocks still visible, which I cleared in December 2026. Now I clear every piece of demo content before treating any site as finished.',
    },
    faq: {
      h2: "Questions about this build",
      items: [
        {
          slug: 'q1',
          q: "Why keep an early June 2025 student site on your portfolio?",
          a: "Keeping early builds visible alongside later work shows what changed over 18 months: moving from duplicated desktop-and-mobile sections and percentage skill bars to single responsive layouts and measured proofs.",
        },
        {
          slug: 'q2',
          q: "Why did you remove the skill percentage bars in December 2026?",
          a: "Self-assigned skill percentages have no real test behind them. Replacing them with plain skill names keeps the page honest with what can actually be verified.",
        },
        {
          slug: 'q3',
          q: "Can a one-page Elementor site qualify for the USD 600 Website Fix?",
          a: "Yes, provided the build can load fast and stay steady after repairs in place. Send your URL through the free site check and I will tell you within 2 working days whether a Fix fits.",
        },
      ],
    },
    closer: {
      prev: { label: 'Back to Work', href: '/work.html' },
      next: { label: 'Next: Published client blog articles', href: '/08-case-study-tecadvance-blog.html' },
    },
  },
  {
    slug: '08-case-study-tecadvance-blog',
    ns: 'cs08',
    variant: 'client-bilingual',
    meta: {
      title: 'Case Study: 28 Bilingual B2B Blog Articles | Evan Exanes',
      // Employer name stays out of head metadata and JSON-LD per privacy and scope rules.
      description:
        '28 English B2B articles written and 28 matching German pages built in WordPress and Polylang for a Swiss B2B company between 12 March and 5 May 2026.',
      breadcrumb: 'Case Study: 28 Bilingual B2B Blog Articles',
    },
    hero: {
      prooftop: "Published client work for Tecadvance GmbH, shared with the company's agreement",
      h1: '28 B2B articles for a Swiss company blog, in English and German',
      sub: 'For Tecadvance GmbH in Hallau, Switzerland, I wrote 28 English articles (2,000 to 2,500 words each), built the 28 matching German pages from approved drafts, linked every post across the site and scheduled all 56 pages in pairs.',
      links: [
        {
          slug: 'en-articles',
          label: 'Read English articles',
          href: 'https://tecadvance.ch/en/growth-insights/',
          external: true,
          primary: true,
        },
        {
          slug: 'de-articles',
          label: 'Read German articles',
          href: 'https://tecadvance.ch/wachstums-insights/',
          external: true,
          primary: false,
        },
      ],
      visual: {
        kind: 'drawn-workflow',
        workflow: {
          ariaLabel: 'Bilingual WordPress publishing workflow',
          heading: 'Bilingual publishing workflow (WordPress + Polylang)',
          steps: [
            {
              slug: 'brief',
              title: '1. One B2B topic brief',
              detail: 'Title, focus keyword, meta description, slug and cluster keywords',
            },
            {
              slug: 'pair',
              title: '2. English + German pair',
              detail:
                '28 English articles written by Evan; 28 German pages built from approved German drafts',
            },
            {
              slug: 'schedule',
              title: '3. Joint scheduled publish',
              detail: 'Connected via Polylang language switcher, 12 March to 5 May 2026',
            },
          ],
          facts: [
            { slug: 'topics', strong: '28', rest: 'topics' },
            { slug: 'pages', strong: '56', rest: 'public pages' },
            { slug: 'links', strong: '10+', rest: 'internal links/post' },
          ],
        },
      },
    },
    proof: {
      h2: 'At a glance',
      facts: [
        {
          slug: 'role',
          label: 'Role',
          value: 'Writer (English) and WordPress publisher (English and German)',
        },
        {
          slug: 'volume',
          label: 'Languages and volume',
          value: '28 topics, 56 public pages (28 English, 28 German)',
        },
        {
          slug: 'schedule',
          label: 'Schedule',
          value: 'One topic every two days, 12 March to 5 May 2026',
        },
        { slug: 'stack', label: 'Stack', value: 'WordPress, Elementor, Polylang' },
      ],
    },
    value: {
      h2: 'What I produced across both languages',
      body: 'I took on 28 topics for the Growth Insights blog (14 briefed directly and 14 handed over by my team lead). Articles belong to Tecadvance and are linked publicly rather than copied here.',
      shots: [
        {
          slug: 'bilingual-breakdown',
          drawn: {
            id: 'drawn:page08-deliverables',
            ariaLabel: 'Per-topic bilingual production breakdown',
            heading: 'Per-topic production breakdown (28 EN + 28 DE)',
            rows: [
              { slug: 'briefs', label: 'Source briefs', value: '14 briefed directly + 14 handed over (28 topics)' },
              { slug: 'english', label: 'English originals', value: '28 articles written to brief (2,000 to 2,500 words each)' },
              { slug: 'german', label: 'German page builds', value: '28 pages built from approved German drafts (Polylang paired)' },
              {
                slug: 'linking',
                label: 'Linking and cadence',
                value: '10+ internal links (median 12), 3 to 22 citations (median 10), every 2 days',
              },
            ],
          },
          caption:
            'Drawn production summary of the 56 public bilingual pages; every published English and German article is publicly linked above.',
        },
      ],
      items: [
        {
          slug: 'english-writing',
          title: 'English writing (28 articles)',
          body: 'researched, outlined and wrote each 2,000 to 2,500 word article to its brief (title, focus keyword, meta title, meta description, slug and cluster keywords).',
        },
        {
          slug: 'german-builds',
          title: 'German page builds (28 pages)',
          body: 'built and formatted every German page from approved German drafts (I do not write German) and paired each to its English counterpart in Polylang.',
        },
        {
          slug: 'linking',
          title: 'Internal and external linking',
          body: 'verified on the live English pages at 10 or more internal links each (median 12) pointing to service pages and related posts, plus 3 to 22 external citations (median 10).',
        },
        {
          slug: 'publishing',
          title: 'Paired publishing',
          body: 'matched English and German publish dates and times on a two-day cadence from 12 March to 5 May 2026.',
        },
      ],
    },
    compare: {
      h2: 'What you can verify, and what I cannot show',
      body: 'All 56 pages are live and publicly checkable on Growth Insights (English) and Wachstums-Insights (German), accounting for 28 of the 60 posts per language on the blog. I do not have traffic or ranking figures for these pages, so I make no claim about traffic or rankings.',
      metrics: [
        {
          slug: 'deliverables',
          label: 'Public deliverables',
          value: '28 topics, 56 paired EN and DE pages',
        },
        {
          slug: 'internal-links',
          label: 'Verified internal links (EN)',
          value: 'At least 10 per article (median 12)',
        },
        {
          slug: 'traffic',
          label: 'Traffic and rankings',
          value: 'Not measured (no figures available)',
        },
      ],
      visual: {
        kind: 'drawn-results',
        panel: {
          ariaLabel: 'Published bilingual output summary',
          heading: 'Public output on Growth Insights (EN & DE)',
          rows: [
            { slug: 'topics', label: 'Topics produced', value: '28 of 60 per language' },
            { slug: 'pages', label: 'Live public pages', value: '56 linked pages (28 EN + 28 DE)' },
            {
              slug: 'internal',
              label: 'Internal links (EN)',
              value: 'At least 10 per article (median 12)',
            },
            {
              slug: 'external',
              label: 'External sources (EN)',
              value: '3 to 22 per article (median 10)',
            },
            {
              slug: 'traffic',
              label: 'Traffic / rankings',
              value: 'Not measured (no figures available)',
            },
          ],
        },
      },
    },
    how: {
      h2: 'What I would do differently',
      body: 'I would set up a Search Console URL filter for all 56 addresses before publishing day one so outcomes can be tracked cleanly later. Because external citations ranged from 3 to 22 per article, I would also agree a clear minimum in the brief so lighter articles stay consistent with the rest.',
    },
    faq: {
      h2: "Questions about this work",
      items: [
        {
          slug: 'q1',
          q: "Did you write the German articles yourself?",
          a: "No. I researched and wrote all 28 English articles from briefs, then built, formatted and linked the 28 German pages inside WordPress and Polylang from approved German drafts.",
        },
        {
          slug: 'q2',
          q: "Why are traffic and Google rankings not shown here?",
          a: "Client analytics stay private to the company, and I never invent or estimate traffic numbers. What anyone can inspect publicly are all 56 paired pages, link counts and publishing dates.",
        },
        {
          slug: 'q3',
          q: "Does the USD 600 Website Fix include writing blog articles like this?",
          a: "No. Writing new copy or articles sits outside the USD 600 technical Website Fix, which covers speed, mobile layouts, search metadata and your enquiry path on up to 10 existing pages.",
        },
      ],
    },
    closer: {
      prev: { label: 'Back to Work', href: '/work.html' },
      next: { label: 'Next: MotoPulse (Python)', href: '/09-case-study-motopulse.html' },
    },
  },
  {
    slug: '09-case-study-motopulse',
    ns: 'cs09',
    variant: 'school-team',
    meta: {
      title: 'Case Study: MotoPulse Python Maintenance Tracker | Evan Exanes',
      description:
        'Terminal motorcycle maintenance tracker built in Python with heapq priority queues, dictionary lookup, undo stack and JSON storage in a two-person team.',
      breadcrumb: 'Case Study: MotoPulse Python Maintenance Tracker',
    },
    hero: {
      prooftop: 'School project (two-person team, data structures course, Asia Pacific College)',
      h1: 'A maintenance reminder that tells you which job to do first',
      sub: 'MotoPulse is a Python terminal app for motorcycle owners that stores service records and ranks the most overdue job at the top using a priority queue. Runs on a computer, with full source on GitHub.',
      links: [
        {
          slug: 'github',
          label: 'View code on GitHub',
          href: 'https://github.com/evanexanes/motopulse',
          external: true,
          primary: true,
        },
      ],
      visual: {
        kind: 'slot',
        src: 'assets/shots/motopulse-alerts-desktop.webp',
        alt: 'MotoPulse Python terminal urgent maintenance banner and prioritized alerts list',
        width: 1280,
        height: 800,
        aspect: '16 / 10',
        caption:
          'Terminal window showing MotoPulse priority queue alerts (desktop program only, no phone version)',
      },
    },
    proof: {
      h2: 'Team and project facts',
      facts: [
        {
          slug: 'team-role',
          label: 'Team and role',
          value: 'Co-developer in a two-person team (shared design, data structures and terminal UI)',
        },
        {
          slug: 'timeline',
          label: 'Course and timeline',
          value: 'Data structures course, started April 2026',
        },
        {
          slug: 'stack',
          label: 'Stack',
          value: 'Python, heapq priority queue, dictionary, undo stack, JSON',
        },
        {
          slug: 'runtime',
          label: 'Runtime',
          value: 'Desktop terminal application (no browser deployment)',
        },
      ],
    },
    value: {
      h2: 'What we built',
      body: 'Every data structure in the course had to earn its place in the app. Storing maintenance records is straightforward; deciding which overdue service job matters most first is the core problem.',
      shots: [
        {
          slug: 'alerts',
          src: 'assets/shots/motopulse-priority-desktop.webp',
          alt: 'MotoPulse Python terminal ranked alert list ordered by urgency score using heapq',
          width: 1280,
          height: 800,
          aspect: '16 / 10',
          caption:
            "Ranked alert list scoring open jobs by kilometres overdue plus 10 x days overdue, served directly from Python's heapq priority queue.",
        },
        {
          slug: 'garage',
          src: 'assets/shots/motopulse-garage-desktop.webp',
          alt: 'MotoPulse multi-motorcycle garage listing and standard maintenance schedule with saved intervals',
          width: 1280,
          height: 800,
          aspect: '16 / 10',
          caption:
            'Multi-motorcycle garage with dictionary plate lookup, 9 standard jobs with remembered custom intervals, cost history, undo stack and single-file JSON save accepting 11 date formats.',
        },
      ],
    },
    compare: {
      h2: 'Results and scope drift',
      body: 'Not measured with live riders because this is a class project. The working terminal app runs end to end, every course data structure plays a clear role (dictionary for lookup, heap for priority, list for history, stack for undo), and the finished code improved on our original paper by weighting overdue days 10x and adding 9 preset jobs.',
      metrics: [
        { slug: 'users', label: 'Live user figures', value: 'Not measured (class project)' },
        {
          slug: 'structures',
          label: 'Data structures shipped',
          value: 'Heap priority queue, dict lookup, list history, undo stack',
        },
      ],
      visual: {
        kind: 'slot',
        src: 'assets/shots/motopulse-history-desktop.webp',
        alt: 'MotoPulse logged maintenance history, total peso expenses and undo stack action',
        width: 1280,
        height: 800,
        aspect: '16 / 10',
        caption: '',
      },
    },
    how: {
      h2: 'What I would do differently',
      body: 'Passwords are stored as unsalted SHA-256 hashes, which is not safe for real users and needs a slow salted hash instead. The alert view also rebuilds the heap every time it opens, and free-text date entry invites typos where a date picker would prevent them. Those three come first if I rebuild this for the web.',
    },
    faq: {
      h2: "Questions about this project",
      items: [
        {
          slug: 'q1',
          q: "Why include a Python terminal assignment on a web services portfolio?",
          a: "Client site repairs fail when you skip backups, ignore inputs or miss edge cases. MotoPulse shows the data handling, undo paths and honest security review behind how I work on websites.",
        },
        {
          slug: 'q2',
          q: "Which part of MotoPulse did you build yourself?",
          a: "Two of us shared design, data structures and the terminal interface, including MotoPulse_UX.py lines 164 to 179 (get_tasks_by_priority) linked on the About page.",
        },
        {
          slug: 'q3',
          q: "Can I inspect or run the MotoPulse code myself?",
          a: "Yes. The full Python repository sits public on GitHub via the link at the top of this page, with no browser server required.",
        },
      ],
    },
    closer: {
      prev: { label: 'Back to Work', href: '/work.html' },
      next: { label: 'Next: NCTN Bank (Java)', href: '/10-case-study-nctn-bank.html' },
    },
  },
  {
    slug: '10-case-study-nctn-bank',
    ns: 'cs10',
    variant: 'school-team',
    meta: {
      title: 'Case Study: NCTN Bank Java Desktop App | Evan Exanes',
      description:
        'Java Swing desktop banking application built in a two-person team with three-strikes password lockout, transfers, transaction history and an admin menu.',
      breadcrumb: 'Case Study: NCTN Bank Java Desktop App',
    },
    hero: {
      prooftop: 'School project (two-person team, intermediate programming course, Asia Pacific College)',
      h1: 'A small bank that locks an account after three wrong passwords',
      sub: 'NCTN Bank is a Java Swing desktop app built with dialog menus: open accounts, deposit, withdraw, transfer funds and let an admin unlock locked-out accounts. Runs on desktop, with code on GitHub.',
      links: [
        {
          slug: 'github',
          label: 'View code on GitHub',
          href: 'https://github.com/evanexanes/nctn-bank-java',
          external: true,
          primary: true,
        },
      ],
      visual: {
        kind: 'slot',
        src: 'assets/shots/nctn-main-menu-desktop.webp',
        alt: 'NCTN Bank Java Swing JOptionPane main menu and account menu dialogs on desktop',
        width: 1280,
        height: 800,
        aspect: '16 / 10',
        caption: 'Java Swing JOptionPane dialog windows (desktop program only, no phone version)',
      },
    },
    proof: {
      h2: 'Team and project facts',
      facts: [
        {
          slug: 'team-role',
          label: 'Team and role',
          value: 'Co-developer in a two-person team (shared Java class design and dialog flows)',
        },
        {
          slug: 'timeline',
          label: 'Course and timeline',
          value: 'Intermediate programming course, started January 2026',
        },
        { slug: 'stack', label: 'Stack', value: 'Java, Swing (JOptionPane), ArrayList' },
        { slug: 'runtime', label: 'Runtime', value: 'Desktop Java application (no browser deployment)' },
      ],
    },
    value: {
      h2: 'What we built',
      body: 'Instead of a bare console calculator with no login, we designed two separated Java classes behind Swing JOptionPane dialogs with authentication rules at the centre.',
      shots: [
        {
          slug: 'classes',
          src: 'assets/shots/nctn-account-ops-desktop.webp',
          alt: 'NCTN Bank Java Swing dialogs showing account creation, inter-account transfer and updated balance',
          width: 1280,
          height: 800,
          aspect: '16 / 10',
          caption:
            'BankAccount (private balance, password, history) and Bank (ArrayList starting at account 1001) handling deposits, zero-floor withdrawals and inter-account transfers.',
        },
        {
          slug: 'lockout',
          src: 'assets/shots/nctn-lockout-admin-desktop.webp',
          alt: 'NCTN Bank three-strikes password lockout alert and admin menu account unlock dialogs',
          width: 1280,
          height: 800,
          aspect: '16 / 10',
          caption:
            'Three-strikes account lockout paired with a password-protected admin menu to unlock accounts, reset passwords or inspect all accounts.',
        },
      ],
    },
    compare: {
      h2: 'Results and scope delivered',
      body: 'Not measured with live users because this is a class project. Every dialog path runs cleanly end to end, and the finished code delivered nine capabilities compared with the five originally proposed in our idea paper (adding transaction history, transfers, three-strikes lockout and the admin menu).',
      metrics: [
        { slug: 'users', label: 'Live user figures', value: 'Not measured (class project)' },
        {
          slug: 'features',
          label: 'Features shipped vs proposal',
          value: '9 delivered (up from 5 planned)',
        },
      ],
      visual: {
        kind: 'slot',
        src: 'assets/shots/nctn-history-accounts-desktop.webp',
        alt: 'NCTN Bank transaction history dialog paired with the admin list of active accounts',
        width: 1280,
        height: 800,
        aspect: '16 / 10',
        caption: '',
      },
    },
    how: {
      h2: 'What I would do differently',
      body: 'Accounts live strictly in memory, so closing the app wipes all data; real use requires file or database storage. Passwords are stored in plain text (the hardcoded admin password was replaced with an obvious demo value before publishing) and should be hashed. The hand-written digit check rejects decimals like 50.50, and a full Swing window with tables would beat chained dialog boxes.',
    },
    faq: {
      h2: "Questions about this project",
      items: [
        {
          slug: 'q1',
          q: "Why put an in-memory Java class assignment next to website work?",
          a: "It shows the basics behind reliable site work: validating inputs, handling wrong credentials and testing what fails before putting logic in front of users.",
        },
        {
          slug: 'q2',
          q: "Is NCTN Bank safe to store real passwords or balances?",
          a: "No. Accounts wipe when the window closes, decimals like 50.50 fail the digit check and demo passwords sit in plain text; those gaps stay listed above so nobody mistakes coursework for production software.",
        },
        {
          slug: 'q3',
          q: "Can I inspect the Java source code?",
          a: "Yes. Both classes (`BankAccount` and `Bank`) and the Swing dialog code sit public on GitHub via the link in the header strip.",
        },
      ],
    },
    closer: {
      prev: { label: 'Back to Work', href: '/work.html' },
      next: { label: 'Next: SEO on this site', href: '/11-case-study-seo.html' },
    },
  },
  {
    slug: '11-case-study-seo',
    ns: 'cs11',
    variant: 'numbers-first',
    meta: {
      title: 'Case Study: Technical SEO on This Portfolio Site | Evan Exanes',
      description:
        'Technical SEO pass on evanexanes.github.io (canonical tags, sitemap, JSON-LD, noindex practice isolation) measured 5 October 2026, plus what Lighthouse 100 could not show.',
      breadcrumb: 'Case Study: Technical SEO on This Portfolio Site',
    },
    hero: {
      prooftop:
        'Measured on the previous version of this site, 5 October 2026 (Phase 7 rebuild readings added after launch)',
      h1: 'What I did to make this site findable, and what Lighthouse 100 could not show',
      sub: 'The first build of this portfolio had zero canonical tags, zero Open Graph tags, no sitemap and no robots file, yet still scored 100 in Lighthouse SEO. Below is what I added, what I measured, and why tag counts mattered more than the score.',
      links: [
        {
          slug: 'inspect-home',
          label: 'Inspect Home live',
          href: '/',
          external: false,
          primary: true,
        },
        {
          slug: 'github',
          label: 'View code on GitHub',
          href: 'https://github.com/evanexanes/evanexanes.github.io',
          external: true,
          primary: false,
        },
      ],
      benefits: [
        { slug: 'canonical', label: 'Canonical tags', value: '0 of 7 -> 8 of 8 pages' },
        { slug: 'og', label: 'Open Graph tags', value: '0 of 7 -> 8 of 8 pages' },
        {
          slug: 'jsonld',
          label: 'JSON-LD blocks',
          value: '2 -> 4 blocks (Person, WebSite, ProfilePage)',
        },
        { slug: 'noindex', label: 'Practice demo isolation', value: '159 demo pages marked noindex' },
      ],
      visual: {
        kind: 'slot',
        src: 'assets/shots/portfolio-pagespeed-mobile.webp',
        alt: 'Live Google PageSpeed Insights mobile report for evanexanes.github.io showing 100 across all four categories',
        width: 1280,
        height: 800,
        aspect: '16 / 10',
        caption:
          'Live Google PageSpeed Insights mobile capture of the rebuilt portfolio (9 December 2026): 100 across Performance, Accessibility, Best Practices and SEO.',
      },
    },
    proof: {
      h2: 'At a glance',
      facts: [
        {
          slug: 'role',
          label: 'Role',
          value: 'Solo: planning, implementation, build gates and measurement',
        },
        {
          slug: 'dates',
          label: 'Baseline dates',
          value: 'Added 28 September 2026, measured 5 October 2026',
        },
        {
          slug: 'stack',
          label: 'Stack',
          value: 'JSON-LD, Open Graph, XML sitemap, robots.txt, Lighthouse 12',
        },
        {
          slug: 'rebuild',
          label: 'Rebuild update',
          value: 'Live rebuild measured: 100 across all 4 categories on all 15 pages',
        },
      ],
    },
    value: {
      h2: 'What I changed and gated in code',
      body: 'Instead of trusting a green Lighthouse badge, I added explicit search metadata across every page and wrote automated build checks that stop deployment if any piece breaks.',
      shots: [
        {
          slug: 'tags-sitemap',
          src: 'assets/shots/portfolio-seo-urls-gate.webp',
          alt: 'Terminal check showing 50 of 50 URLs present, 15 of 15 canonical and Open Graph tags, sitemap.xml and robots.txt',
          width: 1280,
          height: 800,
          aspect: '16 / 10',
          caption:
            'Canonical and Open Graph tags on every page, paired with a sitemap and robots.txt validated against existing files before publishing.',
        },
        {
          slug: 'jsonld-noindex',
          src: 'assets/shots/portfolio-seo-jsonld-gate.webp',
          alt: 'JSON-LD schema gate passing all 15 built pages with WebSite, Person, Service, ProfilePage and CreativeWork blocks',
          width: 1280,
          height: 800,
          aspect: '16 / 10',
          caption:
            'Expanded JSON-LD from 2 to 4 blocks (Person with @id, WebSite on Home, ProfilePage on About) and placed noindex tags across 159 practice-site pages so demos cannot compete with the portfolio.',
        },
      ],
    },
    compare: {
      h2: 'What the measurements showed (and missed)',
      body: "On 5 October 2026 (Lighthouse 12, median of 3 runs), every live page scored 99 or 100 across all four categories, with Home LCP at 1.8 s and 115 KB transferred. Mobile performance held at 98 vs 99 (not improved, because tags add bytes). Underlining inline links raised one page's accessibility from 96 to 100. Because Lighthouse SEO read 100 both before and after, counting tags and build gates proved the work; there is no real-user field data yet, so no traffic or ranking claim is made.",
      metrics: [
        {
          slug: 'baseline',
          label: 'Live Lighthouse 12 baseline (5 Oct)',
          value: '99 to 100 across all 4 categories; Home LCP 1.8 s (115 KB)',
        },
        {
          slug: 'speed-compare',
          label: 'Speed comparison (old vs tagged)',
          value: 'Held: 99 before, 98 after (tags add bytes)',
        },
        {
          slug: 'rebuilt',
          label: 'Rebuilt site, Lighthouse 13.6 mobile (7 Dec)',
          value: '100 in all 4 categories on all 15 pages; Home LCP 1.80 s (362 KB), other pages 0.9 s (171 to 317 KB)',
        },
        {
          slug: 'field',
          label: 'Field traffic and rankings',
          value: 'Not measured (site too new for field data)',
        },
      ],
      visual: {
        kind: 'slot',
        src: 'assets/shots/portfolio-pagespeed-desktop.webp',
        alt: 'Live Google PageSpeed Insights desktop report showing 100 Performance and 0.3 s LCP',
        width: 1280,
        height: 800,
        aspect: '16 / 10',
        caption: '',
      },
    },
    how: {
      h2: 'What I would do differently',
      body: 'Canonical tags, sitemap and structured data belong in the very first build rather than a second pass. I would also run Lighthouse on Chrome and a real phone instead of relying on emulated Edge, and run three-run medians on every page rather than single spot checks.',
    },
    faq: {
      h2: "Questions about this search work",
      items: [
        {
          slug: 'q1',
          q: "Why could Lighthouse SEO score 100 on a page missing canonicals and a sitemap?",
          a: "Automated SEO audits check minimum mechanics like crawlability and status codes, not whether your canonical URLs match production or whether demo sub-sites are excluded with noindex. That is why the USD 600 Fix checks those tags directly rather than relying on one green badge.",
        },
        {
          slug: 'q2',
          q: "Did adding canonicals, Open Graph tags and JSON-LD improve loading speed?",
          a: "No. Extra head markup adds bytes, so mobile performance stayed at 98 vs 99 on 5 October 2026. Speed comes from cutting heavy assets and unused scripts, while metadata makes pages readable to search engines.",
        },
        {
          slug: 'q3',
          q: "Do these automated gates also run on client WordPress or Wix Fixes?",
          a: "On WordPress and Wix Fixes I verify the live HTML, canonical tags, sitemap and Google's Rich Results Test against your working copy and re-run them at handover so nothing ships broken.",
        },
      ],
    },
    closer: {
      prev: { label: 'Back to Work', href: '/work.html' },
      next: { label: 'Next: Company site in Elementor', href: '/02-case-study-corporate.html' },
    },
  },
];

/* Returns the case study entry matching a page slug, or throws if missing. */
export function getCaseStudy(slug) {
  const found = caseStudies.find((item) => item.slug === slug);
  if (!found) {
    throw new Error(`Unknown case study slug "${slug}"`);
  }
  return found;
}
