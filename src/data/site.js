/*
Program name : site.js
Description  : Hold the offer copy shared by Home, Services and Sample Fix.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-11    Add a fourth fault and results    EPPE
2026-12-11    Group the scope sheet items       EPPE
2026-12-11    Mark the rebuild as a fallback    EPPE
2026-12-11    Add two-tool readings and links   EPPE
2026-12-11    Drop the unused three readings    EPPE
2026-12-11    Drop the two-tool readings        EPPE
2026-12-11    Add the Home fit cards            EPPE
2026-12-12    Use typographic apostrophes       EPPE
*/

// The free check, the Fix, and the rebuild that replaces the Fix when needed.
export const ladder = [
  { title: 'Free site check', price: 'Free', when: 'Within 2 working days', body: 'Send your name, email and website address. I measure speed, phone layout and search basics and tell you whether the Fix fits.' },
  { title: 'Website Fix', price: 'USD 600', when: '14 days from the day I get access. Half at sign-off, half at handover.', body: 'Up to 10 pages repaired on a separate working copy, approved by you before anything goes live.' },
  { title: 'Full rebuild', price: 'Quoted in writing', when: 'Only if a Fix will not do', body: 'For a site that cannot hold repairs. I inspect it first and put the scope, price and date in writing.', fallback: true },
]

// Four faults on the practice site, in the order a visitor meets them.
export const faults = [
  { title: 'Search had little to show', body: 'No page had a description, and titles said little more than the page name.', after: 'all 7 pages described', image: 'faults/search.webp', alt: 'A person at a laptop showing the practice company home page before the fix' },
  { title: 'Slow on a phone', body: "Google’s PageSpeed Insights measured 5.3 seconds before the main content appeared.", after: '4.0 seconds', image: 'faults/speed.webp', alt: 'A laptop showing the PageSpeed Insights mobile report before the fix: performance 78' },
  { title: 'A menu button too small to tap', body: 'The phone menu button measured 12 × 18 pixels, a hard target for a thumb.', after: '44 × 44 pixels', image: 'faults/menu.webp', alt: 'A finger reaching for the small menu button of the practice site on a phone' },
  { title: 'No clear way to get in touch', body: 'The first phone screen offered no way to enquire, and the consultation button led nowhere.', after: 'a first-screen button', image: 'faults/contact.webp', alt: 'A hand holding a phone with the practice home page before the fix, with no enquiry button' },
]

export const outcomes = [
  'A site that loads faster on a phone, repaired in place without a rebuild.',
  'Phone layouts and buttons visitors can use, with a clear way to enquire.',
  'Page titles, descriptions, a sitemap and structured data that search engines can read.',
  "Before-and-after readings in Google’s free tools, which you can run yourself.",
  'A full backup, a working copy you approve, and every login and file kept in your name.',
]

// The Home scope sheet: the same promises, split by what changes and what you keep.
export const scope = [
  { id: 'site', title: 'Fixed on your site', items: [
    { icon: 'gauge', title: 'Speed', body: outcomes[0] },
    { icon: 'phone', title: 'Phone layout and enquiries', body: outcomes[1] },
    { icon: 'search', title: 'Search basics', body: outcomes[2] },
  ] },
  { id: 'keep', title: 'Yours to keep', items: [
    { icon: 'chart', title: 'Readings you can rerun', body: outcomes[3] },
    { icon: 'shield', title: 'Backup and working copy', body: 'A full backup, and a working copy you approve before anything goes live.' },
    { icon: 'person', title: 'Logins and files', body: 'Every login and file stays in your name.' },
  ] },
]

// The 14 days, in order.
export const schedule = [
  ['Before you pay', 'The free site check. Within 2 working days I email your readings and say whether the Fix fits.'],
  ['Sign-off', 'We agree the scope in writing. You pay USD 300.'],
  ['Day 1', 'Full backup, working copy and first readings.'],
  ['Day 7', 'A written progress note with interim readings.'],
  ['By day 14', 'You check the copy and approve it. Then it goes live.'],
  ['Handover', 'We go through the final readings and every change. You pay the second USD 300.'],
]

export const audience = [
  { title: 'Small service businesses', body: 'Trades, clinics, agencies, consultants and local firms.' },
  { title: 'Up to 10 pages', body: 'A WordPress, Wix or template site that already exists.' },
  { title: 'Owner-run', body: 'About 1 to 2 hours of your time across the 14 days, which is an estimate.' },
  { title: 'Not covered', body: 'Product catalogue shops, full redesigns and monthly upkeep.' },
]

// The four Home fit cards, each with its picture built by art/fit/compose.py.
const fitPicture = (name, alt) => ({ src: 'fit/' + name + '.webp', width: 800, height: 600, alt })

export const fit = [
  { icon: 'work', text: 'Trades, clinics, agencies, consultants and local firms', image: fitPicture('shop', 'A tradesperson in an apron writing in a notebook beside measuring tools') },
  { icon: 'page', text: 'A WordPress, Wix or template site of up to 10 pages that already exists', image: fitPicture('site', 'A laptop on a shop counter showing my practice travel blog') },
  { icon: 'time', text: 'About 1 to 2 hours of your time across the 14 days, which is an estimate', image: fitPicture('time', 'A hand writing in a notebook beside a small clock and a mug') },
  { icon: 'search', text: 'A site people visit, where few of them get in touch', image: fitPicture('quiet', 'A dark phone and a cup of coffee on a counter in an empty shop') },
]

// Public places where the readings and the changes can be checked.
export const evidence = [
  ["Google’s report, before", 'https://pagespeed.web.dev/analysis/https-evanexanes-github-io-corporate-website-before/jztejpiiznn8ubi1wxrulr?form_factor=mobile'],
  ["Google’s report, after", 'https://pagespeed.web.dev/analysis/https-evanexanes-github-io-corporate-website/wad0j9s17ntxvmagte5qr7?form_factor=mobile'],
  ['The old page, kept as it was', 'https://evanexanes.github.io/corporate-website/before/'],
  ['The code that changed', 'https://github.com/evanexanes/corporate-website/commit/a5bade3'],
]
