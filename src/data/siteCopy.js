/*
Program name : siteCopy.js
Description  : Approved copy shared by every page: header words, call to action, figures and footer.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { CTA_LABEL, CTA_HREF } from '../site/agreed.mjs';

/* Words and links used on more than one page, held to src/site/shared-deck.txt. */
export const siteCopy = {
  skip: 'Skip to main content',
  logo: 'Evan Exanes',
  theme: { dark: 'Switch to dark theme', light: 'Switch to light theme' },
  menu: { open: 'Menu', close: 'Close menu', closeShort: 'Close' },
  cta: {
    label: CTA_LABEL,
    href: CTA_HREF,
    promise: 'Send your name, email and website address. Within 2 working days I email you your site\'s speed and search readings and tell you whether the Fix fits.',
  },
  finalCta: {
    role: 'Free site check',
    h2: 'Get your website\'s speed and search readings in 2 working days',
    body: 'Send your name, email and website address. I reply by email with the readings and tell you whether the Fix fits. The check is free and you owe nothing afterwards.',
  },
  figures: [
    {
      slug: 'certificates',
      value: '33',
      label: 'certificates',
      meaning: 'Each one opens as a PDF on my About page, so you can check it yourself.',
      href: '/06-about.html#certificates',
    },
    {
      slug: 'sites',
      value: '5',
      label: 'sites of my own',
      meaning: 'Practice and personal sites I built, each with a case study that shows the work.',
      href: '/work.html#own-sites',
    },
    {
      slug: 'school',
      value: '4',
      label: 'school projects',
      meaning: 'Coursework in Python, Java and web development, each linked to its write-up, live site or code.',
      href: '/work.html#school-projects',
    },
  ],
  footer: {
    line: 'I fix websites on a copy first, with a full backup, and nothing goes live until you approve it.',
    links: [
      { slug: 'email', label: 'Email', href: 'mailto:exanesevan@gmail.com' },
      { slug: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/evan-prens-exanes-409434378/' },
      { slug: 'github', label: 'GitHub', href: 'https://github.com/evanexanes' },
      { slug: 'privacy', label: 'Privacy', href: '/privacy.html' },
    ],
    copyright: '© 2026 Evan Exanes',
  },
};
