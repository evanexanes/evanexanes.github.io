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
2026-12-10    Ian 2-col layout + 1-2-3 stepper  EPPE
*/

/* Structured section copy drawn verbatim from src/site/07-contact-deck.txt. */
export const contactCopy = {
  meta: {
    title: 'Contact Evan Exanes | Request a Free Site Check',
    description:
      'Request a free site check for your WordPress, Wix or template website. Send your website address and email, and I reply with measured readings within 2 working days.',
  },
  hero: {
    eyebrow: 'Free site check',
    h1: 'Request a free site check',
    body: 'I read only what any visitor can see, so there are no logins to share and nothing to set up. Send your website URL below and I email your readings within 2 working days.',
  },
  next: {
    heading: 'What happens after you send it',
    steps: [
      {
        num: '1',
        title: 'Inspect live pages',
        body: 'I run mobile PageSpeed Insights, layout checks and search-basics checks myself.',
      },
      {
        num: '2',
        title: 'Written readings in 2 working days',
        body: 'You receive the measured numbers by email with what is slowing enquiries down.',
      },
      {
        num: '3',
        title: 'Plain recommendation',
        body: 'I say honestly whether the USD 600 Fix fits, whether a Rebuild fits, or if nothing needs doing.',
      },
    ],
  },
  form: {
    nameLabel: 'Name',
    emailLabel: 'Email address',
    emailHint: 'Where I email your site check readings.',
    websiteLabel: 'Website address',
    websiteHint: 'With or without https://, for example mysite.com.',
    messageLabel: 'Notes (optional)',
    messageHint: 'What looks slow or broken, or leave this blank.',
    errName: 'Please enter your name.',
    errEmail: 'Please enter an email address I can reply to.',
    errWebsite: 'Please enter your website address.',
    button: 'Request a free site check',
    sending: 'Sending...',
    success: 'Thanks, your request has been sent. I will inspect your site and email your readings within 2 working days.',
    error: 'Sorry, that did not send. Your text is still in the boxes above so nothing was lost. Please email me directly at exanesevan@gmail.com.',
    notePrefix: 'I use your details only to write your site check and reply to you. Read the ',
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
