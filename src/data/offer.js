/*
Program name : offer.js
Description  : Describe the business path and the measured Sample Fix.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-12    Add the PageSpeed readings        EPPE
*/

// The three steps a business owner can take, in order.
export const offerSteps = [
  { title: 'Free site check', body: 'Send your website address. I measure speed, phone layout and search basics and say whether a fix fits.' },
  { title: 'Website Fix', body: 'Repairs to speed, phone layout, search basics and the enquiry path, built on a copy that you approve before it goes live.' },
  { title: 'Full rebuild', body: 'Only when the current site cannot hold repairs, and recommended in writing after I look at it.' },
]

export const offerAudience = 'For owners of small service businesses with a WordPress, Wix or template site of up to 10 pages.'

// Readings from the Sample Fix on a practice company site, 4 December 2026.
export const sampleFix = {
  title: 'One Website Fix, measured before and after',
  meta: '4-page practice site, 4 Dec 2026',
  tool: 'Lighthouse 13.6.0, median of 3 runs',
  before: 71,
  after: 81,
  // The single PageSpeed Insights run on the same site, shown beside the Lighthouse medians.
  pageSpeed: { before: 78, after: 85, mainBefore: '5.3 s', mainAfter: '4.0 s', tool: 'PageSpeed Insights, one run each' },
  commit: 'https://github.com/evanexanes/corporate-website/commit/a5bade3',
  rows: [
    ['Mobile performance score', '71', '81'],
    ['Largest Contentful Paint', '5.3 s', '3.1 s'],
    ['Total Blocking Time', '333 ms', '472 ms'],
    ['Accessibility score', '94', '94'],
  ],
  pictures: [
    { src: 'gallery/samplefix-before-phone.webp', width: 780, height: 1688, alt: 'Practice company home page on a phone before the fix, with no enquiry button on the first screen', caption: 'Before' },
    { src: 'gallery/samplefix-after-phone.webp', width: 780, height: 1688, alt: 'Practice company home page on a phone after the fix, with a Free Consultation button', caption: 'After' },
  ],
}
