/*
Program name : projects.js
Description  : Describe public school projects and independently built sites.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add modal headlines               EPPE
2026-12-10    Add case study pages              EPPE
2026-12-10    Add two project pictures          EPPE
2026-12-10    Picture the last two projects     EPPE
2026-12-11    Add Home card stories             EPPE
2026-12-13    Add second brain, group by type   EPPE
2026-12-13    Add this portfolio                EPPE
*/

// Approved work samples and their public destinations.
export const projects = [
  {
    "slug": "portfolio",
    "title": "My portfolio in React",
    "course": "Independent project",
    "kind": "own-site",
    "label": "My own site",
    "featured": true,
    "year": 2026,
    "status": "completed",
    "summary": "This site. A React app with its own colour system, pre-rendered pages and a test suite.",
    "tech": ["React", "React Router", "Vite", "Vitest"],
    "links": {
      "live": "https://evanexanes.github.io/",
      "code": "https://github.com/evanexanes/evanexanes.github.io"
    },
    "image": {
      "src": "gallery/portfolio-home-desktop.webp",
      "width": 1280,
      "height": 800,
      "alt": "Home page of my portfolio"
    }
  },
  {
    "slug": "corporate-website",
    "title": "Company site in Elementor",
    "course": "Independent project",
    "kind": "own-site",
    "label": "Practice site",
    "featured": true,
    "year": 2026,
    "status": "completed",
    "summary": "An Elementor practice site for a fictional company. I used a copy of it to measure the Sample Fix.",
    "card": {
      "topic": "WordPress and Elementor",
      "headline": "The company site behind my Sample Fix",
      "text": "I built this site for a made-up company, then fixed a copy of it. Its PageSpeed score on a phone went from 78 to 85.",
      "tags": ["Web design", "Page speed"]
    },
    "tech": [
      "WordPress",
      "Elementor",
      "OceanWP",
      "Contact Form 7"
    ],
    "links": {
      "live": "https://evanexanes.github.io/corporate-website/",
      "code": "https://github.com/evanexanes/corporate-website"
    },
    "image": {
      "src": "gallery/corporate-home-desktop.webp",
      "width": 1280,
      "height": 800,
      "alt": "Company website home page"
    }
  },
  {
    "slug": "blog-website",
    "title": "Travel blog in WordPress",
    "course": "Independent project",
    "kind": "own-site",
    "label": "Practice site",
    "featured": false,
    "year": 2026,
    "status": "completed",
    "summary": "A WordPress travel blog with category archives and a custom Destinations taxonomy.",
    "tech": [
      "WordPress",
      "Blocksy",
      "Custom Post Type UI"
    ],
    "links": {
      "live": "https://evanexanes.github.io/blog-website/",
      "code": "https://github.com/evanexanes/blog-website"
    },
    "image": {
      "src": "gallery/blog-home-desktop.webp",
      "width": 1280,
      "height": 800,
      "alt": "Travel blog home page"
    }
  },
  {
    "slug": "ecommerce-website",
    "title": "OneStopShop WooCommerce store",
    "course": "Independent project",
    "kind": "own-site",
    "label": "Practice site",
    "featured": false,
    "year": 2026,
    "status": "completed",
    "summary": "A practice shop with Elementor templates for the catalogue and product pages.",
    "tech": [
      "WordPress",
      "WooCommerce",
      "Elementor"
    ],
    "links": {
      "live": "https://evanexanes.github.io/ecommerce-website/",
      "code": "https://github.com/evanexanes/ecommerce-website"
    },
    "image": {
      "src": "gallery/shop-home-desktop.webp",
      "width": 1280,
      "height": 800,
      "alt": "OneStopShop storefront"
    }
  },
  {
    "slug": "personal-website",
    "title": "One-page personal site",
    "course": "Independent project",
    "kind": "own-site",
    "label": "Practice site",
    "featured": false,
    "year": 2026,
    "status": "completed",
    "summary": "A personal site with a Hire Me form that opens in a popup.",
    "tech": [
      "WordPress",
      "Elementor",
      "OceanWP",
      "Popup Maker"
    ],
    "links": {
      "live": "https://evanexanes.github.io/personal-website/",
      "code": "https://github.com/evanexanes/personal-website"
    },
    "image": {
      "src": "gallery/personal-home-desktop.webp",
      "width": 1280,
      "height": 800,
      "alt": "Personal website home page"
    }
  },
  {
    "slug": "evanexanes.github.io",
    "title": "Technical SEO on my portfolio",
    "course": "Independent project",
    "kind": "own-site",
    "label": "Live site",
    "featured": false,
    "year": 2026,
    "status": "completed",
    "summary": "I added canonical tags, structured data and a sitemap to my earlier portfolio.",
    "tech": [
      "Technical SEO",
      "JSON-LD",
      "Lighthouse"
    ],
    "links": {
      "live": "https://evanexanes.github.io/",
      "code": "https://github.com/evanexanes/evanexanes.github.io"
    },
    "image": {
      "src": "gallery/portfolio-pagespeed-desktop.webp",
      "width": 1280,
      "height": 800,
      "alt": "PageSpeed Insights desktop report of my earlier portfolio"
    }
  },
  {
    "slug": "motopulse",
    "headline": "A maintenance reminder that tells you which job to do first.",
    "title": "MotoPulse",
    "course": "School project",
    "kind": "school",
    "label": "School project",
    "featured": true,
    "year": 2026,
    "status": "completed",
    "summary": "A terminal app that puts the most overdue motorcycle service job first. Built with a classmate.",
    "card": {
      "topic": "Python",
      "headline": "MotoPulse says which service job comes first",
      "text": "A list of due services does not say which is most urgent. A classmate and I built a terminal app that puts the most overdue job at the top.",
      "tags": ["Terminal app", "Priority queue"]
    },
    "tech": [
      "Python",
      "heapq",
      "JSON"
    ],
    "links": {
      "live": null,
      "code": "https://github.com/evanexanes/motopulse"
    },
    "image": {
      "src": "gallery/motopulse-alerts-desktop.webp",
      "width": 1280,
      "height": 800,
      "alt": "Motorcycle maintenance alerts in MotoPulse"
    }
  },
  {
    "slug": "nctn-bank-java",
    "headline": "A Java bank simulator that locks an account after three wrong passwords.",
    "title": "NCTN Bank",
    "course": "School project",
    "kind": "school",
    "label": "School project",
    "featured": true,
    "year": 2026,
    "status": "completed",
    "summary": "A Java desktop bank simulator with account operations and a login lockout. Built with a classmate.",
    "card": {
      "topic": "Java Swing",
      "headline": "A bank that locks after three wrong passwords",
      "text": "A classmate and I built this desktop simulator with deposits, withdrawals, transfers and a transaction history.",
      "tags": ["Desktop app", "Login lockout"]
    },
    "tech": [
      "Java",
      "Swing"
    ],
    "links": {
      "live": null,
      "code": "https://github.com/evanexanes/nctn-bank-java"
    },
    "image": {
      "src": "gallery/nctn-main-menu-desktop.webp",
      "width": 1280,
      "height": 800,
      "alt": "NCTN Bank main menu"
    }
  },
  {
    "slug": "webprog-activity4-bootstrap",
    "title": "Portfolio prototype in Bootstrap",
    "course": "WEBPROG",
    "kind": "school",
    "label": "School project",
    "featured": false,
    "year": 2026,
    "status": "completed",
    "summary": "My USERDES portfolio prototype from Figma, rebuilt in Bootstrap for WEBPROG.",
    "tech": [
      "Bootstrap 5",
      "HTML",
      "CSS",
      "Figma"
    ],
    "links": {
      "live": null,
      "code": "https://github.com/evanexanes/webprog-activity4-bootstrap"
    },
    "image": {
      "src": "gallery/bootstrap-portfolio-desktop.webp",
      "alt": "Home page of my Bootstrap portfolio prototype",
      "width": 1280,
      "height": 800
    }
  },
  {
    "slug": "webprog-activity3-term-by-term",
    "title": "Term-by-term blog",
    "course": "WEBPROG",
    "kind": "school",
    "label": "School project",
    "featured": false,
    "year": 2026,
    "status": "completed",
    "summary": "A blog about my second year of IT, with CSS Grid and a phone menu.",
    "tech": [
      "HTML",
      "CSS Grid",
      "JavaScript"
    ],
    "links": {
      "live": "https://evanexanes.github.io/webprog-activity3-term-by-term/",
      "code": "https://github.com/evanexanes/webprog-activity3-term-by-term"
    },
    "image": {
      "src": "gallery/term-blog-home-desktop.webp",
      "alt": "Home page of the Term by Term blog with its course map",
      "width": 1280,
      "height": 800
    }
  },
  {
    "slug": "second-brain",
    "title": "Second brain with AI agents",
    "course": "Independent project",
    "kind": "own-system",
    "label": "My own system",
    "featured": false,
    "year": 2026,
    "status": "completed",
    "summary": "Linked notes in Obsidian that AI agents read before they work on a project and update when they stop.",
    "tech": ["Obsidian", "Claude Code", "Git", "Python"],
    "links": { "live": null, "code": null },
    "image": {
      "src": "gallery/second-brain-graph-desktop.webp",
      "width": 1280,
      "height": 800,
      "alt": "Obsidian graph view of my notes vault"
    }
  }
]
