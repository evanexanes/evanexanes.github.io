/*
Program name : sampleReport.js
Description  : Hold the full Sample Fix report from the approved copy.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-13    Say the form note plainly         EPPE
2026-12-13    Add findings and the ranking      EPPE
2026-12-13    Word the report as one document   EPPE
*/

// Every reading was taken on 4 December 2026 at commit a5bade3.
export const sampleReport = {
  "hero": {
    "kicker": "Measured proof on a practice company site, 4 December 2026",
    "title": "One Website Fix, measured before and after",
    "intro": "This is a real Website Fix run on my own practice company site (for a made-up company, not a client). I froze the original pages first, ran the same backup, working-copy, speed, mobile and search-basics scope a buyer gets, and logged what improved alongside what did not.",
    "facts": [
      [
        "Site tested",
        "Four-page practice company site (7 exported pages at the time of the Fix), fixed on the exported static pages"
      ],
      [
        "How it was measured",
        "Lighthouse 13.6.0 (median of 3 runs), Google PageSpeed Insights (1 run each), and Playwright across 320 to 1440 px"
      ],
      [
        "Frozen before copy",
        "Personal details removed before freezing at /before/, and every page stays noindex because this is a demo"
      ],
      [
        "Separate clean-up note",
        "The live site has had a content clean-up since; every After reading and screenshot here is from the Fix-only state (commit a5bade3)"
      ]
    ]
  },
  "summary": {
    "title": "Summary",
    "body": "The three problems that cost a phone visitor or a searcher most, and what happened to each. Every figure comes from the Fix-only build of 4 December 2026 (commit a5bade3), compared with the frozen Before copy.",
    "stats": [
      [
        "Mobile PageSpeed score",
        "78 before → 85 after",
        "Single run on Google PageSpeed Insights (Lighthouse median rose from 71 to 81)"
      ],
      [
        "Mobile largest paint",
        "5.3 s before → 3.1 s after",
        "Lighthouse 13.6.0 median of 3 runs (PageSpeed single run moved from 5.3 s to 4.0 s)"
      ],
      [
        "First-screen enquiry path",
        "None → Free Consultation",
        "Broken # link at the bottom of the page replaced with a first-screen button to Contact"
      ]
    ]
  },
  "speed": {
    "title": "Speed",
    "question": "How long does a phone visitor wait before the page shows up?",
    "body": "The practice site carried a 247 KB hero photo meant for desktop monitors, an unused 154 KB icon font for four icons, five multi-script font stylesheets and scripts from unused WordPress widgets. Cutting those dropped mobile page weight from 1,067 KB to 691 KB.",
    "changes": [
      [
        "Hero image sized for phones",
        "Replaced the 247 KB, 2,560 px CSS background with a 55 KB, 1,024 px version fetched early on phones."
      ],
      [
        "Icon font replaced",
        "Swapped a 154 KB icon font and its stylesheet for four small inline SVG icons."
      ],
      [
        "Font CSS trimmed",
        "Replaced five multi-script font stylesheets with one small Latin-only stylesheet keeping the same font families."
      ],
      [
        "Unused files removed",
        "Stripped widget styles, lightbox, slider, select and Flickr scripts, old jQuery helper and emoji loader; moved jQuery out of the page head."
      ]
    ],
    "notImproved": [
      "What did not improve",
      "Lighthouse mobile blocking time rose from 333 ms to 472 ms (PageSpeed read 0 ms both times; the cause was not investigated), Accessibility stayed at 94, and mobile largest paint on PageSpeed is still 4.0 s, which is slow."
    ],
    "phone": [
      [
        "Lighthouse performance (median of 3)",
        "71",
        "81"
      ],
      [
        "Lighthouse largest paint (LCP)",
        "5.3 s",
        "3.1 s"
      ],
      [
        "Lighthouse blocking time (TBT)",
        "333 ms",
        "472 ms"
      ],
      [
        "Lighthouse page weight",
        "1,067 KB",
        "691 KB"
      ],
      [
        "PageSpeed Insights performance (1 run)",
        "78",
        "85"
      ],
      [
        "PageSpeed Insights largest paint (LCP)",
        "5.3 s",
        "4.0 s"
      ],
      [
        "PageSpeed Insights blocking time (TBT)",
        "0 ms",
        "0 ms"
      ],
      [
        "Accessibility (Lighthouse and PageSpeed)",
        "94",
        "94"
      ]
    ],
    "desktop": [
      [
        "Lighthouse performance (median of 3)",
        "99",
        "99"
      ],
      [
        "Lighthouse largest paint (LCP)",
        "1.0 s",
        "0.9 s"
      ],
      [
        "Lighthouse page weight",
        "1,067 KB",
        "884 KB"
      ],
      [
        "PageSpeed Insights performance (1 run)",
        "98",
        "99"
      ],
      [
        "PageSpeed Insights largest paint (LCP)",
        "1.1 s",
        "0.9 s"
      ]
    ]
  },
  "contact": {
    "title": "Phone and contact path",
    "question": "Can a visitor on a phone find a way to get in touch?",
    "body": "Before the Fix, a visitor on a 390 x 844 phone screen saw no way to enquire. The only Free Consultation button sat 5,246 px down a 5,411 px page and linked to #, going nowhere. The header email was plain text, and the menu button measured 12 x 18 px.",
    "rows": [
      [
        "Enquiry button on first 390 x 844 screen",
        "None",
        "Free Consultation button visible above the fold"
      ],
      [
        "Where Free Consultation links",
        "# (nowhere)",
        "Contact page with four labelled fields sending through Web3Forms"
      ],
      [
        "Email in the header",
        "Plain text",
        "Tappable email link"
      ],
      [
        "Mobile menu button size",
        "12 x 18 px",
        "44 x 44 px tap target"
      ],
      [
        "Horizontal scroll (320 to 1440 px)",
        "None",
        "None"
      ],
      [
        "Browser console errors across 7 pages",
        "Not recorded",
        "0 errors"
      ]
    ],
    "note": "The rebuilt Contact form sends through Web3Forms with four labelled fields. I have not logged a live delivery test yet."
  },
  "search": {
    "title": "Search basics",
    "question": "Can a search engine tell what each page is?",
    "body": "Every page originally carried a generic title ending in Corporate Website, zero meta descriptions, no XML sitemap and no Organization structured data. The Fix added unique titles and meta descriptions across all 7 exported pages, an Organization JSON-LD block on the home page and sitemap.xml. Every page keeps noindex because this is a practice demo.",
    "facts": [
      [
        "Pages with a meta description",
        "0 of 7",
        "7 of 7"
      ],
      [
        "Organization structured data on Home",
        "None",
        "Present (valid JSON-LD)"
      ],
      [
        "XML sitemap listing all pages",
        "None",
        "sitemap.xml (7 pages)"
      ],
      [
        "Indexing tag",
        "noindex (demo)",
        "noindex (demo)"
      ],
      [
        "Google Rich Results Test",
        "Not measured (URL not available to Google)",
        "Not measured (Google tool returned an error on both tries)"
      ]
    ],
    "titles": [
      [
        "Home",
        "Corporate Website",
        "Web design and SEO | Website Services"
      ],
      [
        "About",
        "About - Corporate Website",
        "About us | Website Services"
      ],
      [
        "Services",
        "Services - Corporate Website",
        "Services | Website Services"
      ],
      [
        "Contact",
        "Contact - Corporate Website",
        "Contact | Website Services"
      ],
      [
        "First post",
        "Hello world! - Corporate Website",
        "Hello world | Website Services"
      ],
      [
        "Category",
        "Uncategorized - Corporate Website",
        "Uncategorised posts | Website Services"
      ],
      [
        "Author",
        "corporate - Corporate Website",
        "Posts by corporate | Website Services"
      ]
    ]
  },
  "findings": [
    {
      "title": "The main content took 5.3 seconds to appear on a phone",
      "saw": "Lighthouse on mobile settings measured a largest contentful paint of 5.3 seconds. The page carried a 247 KB hero photo sized for desktop monitors.",
      "why": "A visitor on a phone waits, looking at a page that is not there yet.",
      "changed": "A 55 KB phone-sized hero picture, inline icons instead of the icon font, smaller font files and no unused scripts.",
      "result": "3.1 seconds in Lighthouse and 4.0 seconds in PageSpeed Insights. 4.0 seconds is still slow."
    },
    {
      "title": "No way to enquire on the first phone screen",
      "saw": "The only Free Consultation button sat 5,246 px down a 5,411 px page and linked to #.",
      "why": "A visitor ready to write had nothing to tap, and the button at the bottom went nowhere.",
      "changed": "A Free Consultation button on the first screen, pointing at the Contact page.",
      "result": "The button shows above the fold on a 390 x 844 screen. I have not logged a live delivery test of the form yet."
    },
    {
      "title": "The menu button measured 12 by 18 pixels",
      "saw": "On a phone, the only way to the other pages was a button 12 px wide and 18 px tall.",
      "why": "A thumb misses a target that small.",
      "changed": "The button became a 44 x 44 px tap target.",
      "result": "44 x 44 px, and no sideways scroll from 320 to 1440 px."
    },
    {
      "title": "No page had a description for search",
      "saw": "Every title ended in Corporate Website, no page had a meta description and there was no sitemap.",
      "why": "A search result then shows a generic title and whatever line the engine picks.",
      "changed": "A title and description for all 7 exported pages, Organization structured data on Home and a sitemap.",
      "result": "7 of 7 pages described. The pages keep noindex because this is a demo, so there is no ranking to report."
    }
  ],
  "ranked": [
    ["No enquiry button on the first phone screen", "Fixed", "The button is on the first screen."],
    ["Main content slow on a phone", "Partly fixed", "5.3 s to 3.1 s in Lighthouse, 4.0 s in PageSpeed."],
    ["Menu button too small to tap", "Fixed", "12 x 18 px to 44 x 44 px."],
    ["No page descriptions or sitemap", "Fixed", "0 of 7 pages described to 7 of 7."],
    ["Theme stylesheet and web fonts", "Next", "Mobile largest paint is still 4.0 s on PageSpeed Insights."],
    ["Scripts behind blocking time", "Next", "Check whether the 333 ms to 472 ms rise repeats."],
    ["Text contrast and heading order", "Next", "Two findings hold accessibility at 94."],
    ["Logo image file size", "Next", "Stored larger than it is shown."]
  ],
  "next": {
    "title": "What I would fix next",
    "outside": "Outside requests on the measured home page were 0 before and 0 after, so this Fix claims no third-party speed gain here (a single Gravatar commenter image on the Hello world post was removed).",
    "body": "A 14-day Website Fix removes the biggest technical bottlenecks without rebuilding your site. The table ranks what was fixed and what I would tackle next on this site, alongside what sits outside the fixed USD 600 scope.",
    "excluded": "Not covered by this Fix: a new visual design; new pages; written copy or content editing; ongoing monthly care; and browser cache headers set by GitHub Pages."
  }
}

// Public places where the readings can be checked.
export const reportLinks = [
  ['Open the frozen Before copy', 'https://evanexanes.github.io/corporate-website/before/'],
  ['PageSpeed report, before', 'https://pagespeed.web.dev/analysis/https-evanexanes-github-io-corporate-website-before/jztejpiiznn8ubi1wxrulr?form_factor=mobile'],
  ['PageSpeed report, after', 'https://pagespeed.web.dev/analysis/https-evanexanes-github-io-corporate-website/wad0j9s17ntxvmagte5qr7?form_factor=mobile'],
  ['See the commit with the changes', 'https://github.com/evanexanes/corporate-website/commit/a5bade3'],
]
