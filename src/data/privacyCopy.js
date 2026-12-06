/*
Program name : privacyCopy.js
Description  : Approved verbatim Privacy notice paragraphs from Shared Copy.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-06    Name only the Contact form        EPPE
2026-12-06    Add new-tab hint copy             EPPE
2026-12-07    Squash for launch                 EPPE
*/

import { homeCopy } from './homeCopy.js';

/* Structured Privacy notice copy drawn verbatim from Shared Copy 2026-12-05. */
export const privacyCopy = {
  newTabHint: '(opens in a new tab)',
  meta: {
    title: 'Privacy Notice | Evan Exanes',
    description:
      'How this portfolio site handles hosting, contact form submissions, Cal.com booking, click-to-load maps and saved light or dark theme preference.',
  },
  hero: {
    h1: 'Privacy notice',
  },
  detailsAriaLabel: 'Privacy details',
  paragraphs: [
    {
      slug: 'scope',
      text: "This notice covers this site's own pages, not the practice builds, which are separate sites.",
    },
    {
      slug: 'github-pages',
      before:
        'The site is hosted on GitHub Pages, so GitHub receives the technical details every browser sends when it loads a page, such as your IP address, and handles them under ',
      linkLabel: "GitHub's own privacy statement",
      linkHref:
        'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
      external: true,
      after: '.',
    },
    {
      slug: 'web3forms',
      before: 'When you send a message through the form on the ',
      contactLabel: 'Contact',
      contactHref: '07-contact.html',
      middle:
        ' page, Web3Forms, the service that delivers the form, receives what you type and emails it to me so I can reply. Web3Forms handles it under ',
      policyLabel: 'its own privacy policy',
      policyHref: 'https://web3forms.com/privacy',
      after: '.',
    },
    {
      slug: 'cal-com',
      before:
        'The booking button opens Cal.com in a new tab, and no Cal.com code runs on this site. If you book a call, Cal.com receives the details you enter on its own site, under ',
      linkLabel: 'its own privacy policy',
      linkHref: 'https://cal.com/privacy',
      external: true,
      after: '.',
    },
    {
      slug: 'google-map',
      before: 'The Google map on the ',
      linkLabel: 'Contact page',
      linkHref: '07-contact.html',
      external: false,
      after:
        ' stays switched off until you click to load it. Until then, your visit sends nothing to Google.',
    },
    {
      slug: 'theme-choice',
      text: 'If you switch between the light and dark theme, your choice is saved only in your own browser, so the site remembers it next time. It is never sent anywhere.',
    },
    {
      slug: 'no-tracking',
      text: 'This site has no analytics, no advertising trackers and no tracking cookies.',
    },
    {
      slug: 'deletion',
      before:
        'To ask me to delete a message you sent, or your email address, write to the email address on the ',
      linkLabel: 'Contact page',
      linkHref: '07-contact.html',
      external: false,
      after: '.',
    },
  ],
  footer: homeCopy.footer,
};
