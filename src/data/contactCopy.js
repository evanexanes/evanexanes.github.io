/*
Program name : contactCopy.js
Description  : Approved verbatim copy for every section of the Contact page.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-06    Own the form wording              EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Footer moved to siteCopy          EPPE
2026-12-10    Redesign 2: rebuild Contact       EPPE
*/

/* Structured section copy drawn verbatim from src/site/07-contact-deck.txt. */
export const contactCopy = {
  meta: {
    title: 'Contact Evan Exanes | Request a Free Site Check',
    description:
      'Request a free site check for your WordPress, Wix or template website. Send your website address and email, and I reply with measured readings within 2 working days.',
  },
  hero: {
    h1: 'Request a free site check',
    body: 'Send your name, email address and website URL below. I test your pages myself, check what is slowing visitors down and email my readings within 2 working days with a plain recommendation.',
  },
  form: {
    h2: 'Send your website for a free check',
    intro: 'No obligation. You get real PageSpeed Insights, mobile layout and search-basics findings by email within 2 working days.',
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email address',
    emailHint: 'So I can email your site check readings.',
    emailPlaceholder: 'you@email.com',
    websiteLabel: 'Website address',
    websiteHint: 'With or without https://, for example mysite.com.',
    websitePlaceholder: 'mysite.com',
    messageLabel: 'Notes (optional)',
    messageHint: 'Tell me what looks broken or slow, or leave this blank.',
    messagePlaceholder: 'Optional note about your site',
    errName: 'Please enter your name.',
    errEmail: 'Please enter an email address I can reply to.',
    errWebsite: 'Please enter your website address.',
    button: 'Request a free site check',
    sending: 'Sending...',
    success: 'Thanks, your request has been sent. I will inspect your site and email your readings within 2 working days.',
    error: 'Sorry, that did not send. Your text is still in the boxes above so nothing was lost. Please email me directly at exanesevan@gmail.com.',
    notePrefix: 'Web3Forms delivers your request straight to my inbox. What it receives is explained in the ',
    noteLinkLabel: 'Privacy notice',
    noteLinkHref: '/privacy.html',
  },
  direct: {
    h2: 'Direct email and working hours',
    emailLabel: 'Email',
    email: 'exanesevan@gmail.com',
    hoursLabel: 'Working hours',
    hours: 'Monday to Friday, 07:00 to 09:00 and 16:00 to 19:00 Manila time',
    zoneLabel: 'Time zone',
    zone: 'UTC+8 all year, with no daylight saving',
    locationLabel: 'Location',
    location: 'Metro Manila, Philippines',
  },
  faq: {
    h2: 'Questions before you write',
    items: [
      {
        slug: 'after-send',
        q: 'What happens after I send my website address?',
        a: 'I run PageSpeed Insights on your pages, inspect phone layouts and search basics myself, and email the readings within 2 working days alongside whether the USD 600 Fix fits or a Rebuild quote is needed.',
      },
      {
        slug: 'no-obligation',
        q: 'Do I owe anything for the site check?',
        a: 'No. Checking your site and telling you what I found is free and carries no obligation. Payment starts only if we agree a written scope afterwards.',
      },
      {
        slug: 'rebuild-needed',
        q: 'What if my website needs more than a USD 600 Fix?',
        a: 'If patching your current build will not hold up, I tell you plainly in my email reply and include a written Rebuild quote instead of fitting you into the wrong service.',
      },
      {
        slug: 'if-fails',
        q: 'What if the contact form fails to submit?',
        a: 'Your details stay in the fields so you do not have to retype them, and the error box shows my email address (exanesevan@gmail.com) so you can send your site address straight from your inbox.',
      },
    ],
  },
};
