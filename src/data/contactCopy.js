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
*/

import { homeCopy } from './homeCopy.js';

/* Structured section copy drawn verbatim from the approved Contact copy deck. */
export const contactCopy = {
  meta: {
    title: 'Contact Evan Exanes | Book a Call or Send a Message',
    description:
      'Book a free 30-minute call or send a message about your website. Email and call hours are on this page. I reply within one working day.',
  },
  cta: {
    button: 'Book a 30-minute call',
    fud: 'Free, no obligation. Times are 07:00 to 09:00 and 16:00 to 19:00 Manila time.',
  },
  hero: {
    h1: 'Book a call, or write to me first',
    body: 'Either way your request comes straight to me. I check your website before I reply, and I answer written messages within one working day.',
  },
  call: {
    h2: 'Book a free call',
    body: 'Thirty minutes, with no obligation. The button opens a booking calendar in a new tab, and every slot shows in your own time.',
    hours: 'Monday to Friday, 07:00 to 09:00 and 16:00 to 19:00 Manila time.',
    zone: 'Manila is UTC+8 all year, with no daylight saving.',
  },
  form: {
    h2: 'Send a message',
    intro: "Send your website address and what's going wrong. I reply within one working day.",
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email address',
    emailHint: 'So I can reply.',
    emailPlaceholder: 'you@email.com',
    messageLabel: 'Message',
    messageHint: "Your website address and a sentence on what's wrong is enough.",
    errName: 'Please enter your name.',
    errEmail: 'Please enter an email address I can reply to.',
    errMessage: 'Please write a short message.',
    button: 'Send message',
    sending: 'Sending...',
    success: 'Thanks, your message has been sent. I reply within one working day.',
    error: 'Sorry, that did not send. Please email me directly at exanesevan@gmail.com.',
    notePrefix: 'Web3Forms delivers the message straight to my inbox. The ',
    noteLinkLabel: 'Privacy page',
    noteLinkHref: 'privacy.html',
    noteSuffix: ' says what it receives.',
  },
  direct: {
    h2: 'Email and location',
    emailLabel: 'Email',
    email: 'exanesevan@gmail.com',
    locationLabel: 'Location',
    location: 'Metro Manila, Philippines',
    map: {
      h3: 'Map',
      note: 'The map is switched off, so Google receives nothing from your visit until you load it.',
      button: 'Load the map',
      open: 'Open in Google Maps',
      hint: '(opens in a new tab)',
      embedSrc: 'https://maps.google.com/maps?q=Metro%20Manila%2C%20Philippines&z=11&output=embed',
      embedTitle: 'Map: Metro Manila, Philippines',
      externalHref: 'https://www.google.com/maps/search/?api=1&query=Metro%20Manila%2C%20Philippines',
    },
  },
  faq: {
    h2: 'Three quick questions',
    items: [
      {
        slug: 'book-first',
        defaultOpen: true,
        q: 'Do I have to book a call first?',
        a: 'No. Write first if you prefer, and I reply by email within one working day.',
      },
      {
        slug: 'after-send',
        defaultOpen: false,
        q: 'What happens after I send a message?',
        a: 'I read it myself, look at your website, and reply with what I found and a suggested next step.',
      },
      {
        slug: 'if-fails',
        defaultOpen: false,
        q: 'What if the form does not send?',
        a: 'Email me at exanesevan@gmail.com. The form shows the same address if it fails.',
        emailPrefix: 'Email me at ',
        email: 'exanesevan@gmail.com',
        emailSuffix: '. The form shows the same address if it fails.',
      },
    ],
  },
  footer: homeCopy.footer,
};
