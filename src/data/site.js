/*
Program name : site.js
Description  : Hold the offer copy shared by Home, Services and Sample Fix.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

// The three steps a business owner can take, in order.
export const ladder = [
  { title: 'Free site check', price: 'Free', when: 'Within 2 working days', body: 'Send your name, email and website address. I measure speed, phone layout and search basics and tell you whether the Fix fits.' },
  { title: 'Website Fix', price: 'USD 600', when: '14 days, half at sign-off and half at handover', body: 'Up to 10 pages repaired on a separate working copy, approved by you before anything goes live.' },
  { title: 'Full rebuild', price: 'Quoted in writing', when: 'Scoped after I inspect the site', body: 'Recommended only when the current site cannot hold repairs.' },
]

// The three faults found on the practice site before the fix.
export const faults = [
  { title: 'Slow on a phone', body: "Google's PageSpeed Insights measured 5.3 seconds before the main content appeared.", image: 'gallery/samplefix-before-speed-crop.webp', alt: 'PageSpeed Insights mobile report of the practice site before the fix' },
  { title: 'Search had little to show', body: 'No page had a description, and titles said little more than the page name.', image: 'gallery/samplefix-before-desktop.webp', alt: 'Practice company home page on a desktop screen before the fix' },
  { title: 'No clear way to get in touch', body: 'The first phone screen offered no way to enquire, and the consultation button led nowhere.', image: 'gallery/samplefix-before-phone.webp', alt: 'Practice home page on a phone before the fix, with no enquiry button on the first screen' },
]

export const outcomes = [
  'A site that loads faster on a phone, repaired in place without a rebuild.',
  'Phone layouts and buttons visitors can use, with a clear way to enquire.',
  'Page titles, descriptions, a sitemap and structured data that search engines can read.',
  "Before-and-after readings in Google's free tools, which you can run yourself.",
  'A full backup, a working copy you approve, and every login and file kept in your name.',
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

// PageSpeed Insights, one run each, 4 December 2026.
export const readings = [
  { label: 'PageSpeed score on a phone', before: '78', after: '85' },
  { label: 'Time until the main content shows', before: '5.3 s', after: '4.0 s' },
  { label: 'Way to enquire on the first screen', before: 'None', after: 'A button' },
]

export const audience = [
  { title: 'Small service businesses', body: 'Trades, clinics, agencies, consultants and local firms.' },
  { title: 'Up to 10 pages', body: 'A WordPress, Wix or template site that already exists.' },
  { title: 'Owner-run', body: 'About 1 to 2 hours of your time across the 14 days, which is an estimate.' },
  { title: 'Not covered', body: 'Product catalogue shops, full redesigns and monthly upkeep.' },
]
