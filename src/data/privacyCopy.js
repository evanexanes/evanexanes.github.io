/*
Program name : privacyCopy.js
Description  : Approved verbatim 6-paragraph Privacy notice naming Web3Forms and excluding Cal.com/map.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-06    Name only the Contact form        EPPE
2026-12-06    Add new-tab hint copy             EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Footer moved to siteCopy          EPPE
2026-12-10    Redesign 2: drop Cal.com and map  EPPE
*/

/* Structured Privacy notice copy drawn verbatim from src/site/privacy-deck.txt. */
export const privacyCopy = {
  newTabHint: '(opens in a new tab)',
  meta: {
    title: 'Privacy Notice | Evan Exanes',
    description:
      'How this portfolio site handles hosting on GitHub Pages, free site check submissions via Web3Forms and saved light or dark theme preference.',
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
      before: 'When you submit the form on the ',
      contactLabel: 'Contact',
      contactHref: '/07-contact.html',
      middle:
        ' page, Web3Forms, the service that delivers the form, receives your name, email address, website address and optional note and emails them to me so I can run your free site check and reply. Web3Forms handles that submission under ',
      policyLabel: 'its own privacy policy',
      policyHref: 'https://web3forms.com/privacy',
      after: '.',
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
      linkHref: '/07-contact.html',
      external: false,
      after: '.',
    },
  ],
};
