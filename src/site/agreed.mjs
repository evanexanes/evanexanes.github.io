/*
Program name : agreed.mjs
Description  : The agreed differences between today's pages and the port.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-11-28    Add label & Contact intro       EPPE
*/

/* The screen-reader hint carried by booking links on today's live pages. */
export const HINT_LIVE = '(opens a booking calendar in a pop-up or a new tab)';

/* The shortened screen-reader hint used on ported pages. */
export const HINT_BUILT = '(opens a booking calendar in a new tab)';

/* The booking button label on today's live pages. */
export const BOOKING_LABEL_LIVE = 'Schedule a call';

/* The approved booking button label across the rebuilt site. */
export const BOOKING_LABEL_BUILT = 'Book a 30-minute call';

/* The note that must open page 11. */
export const DATED_LINE = 'Measured on the previous version of this site, 5 October 2026.';

/* Approved Contact page intro replacing today's hero-support paragraph. */
export const CONTACT_INTRO = "If you'd rather write before booking a call, send your website address and a short note on what's going wrong, through the form or by email below. If you're ready to talk, the booking button opens Cal.com in a new tab, with times from 07:00 to 09:00 and 16:00 to 19:00 Manila time, and I check your site before we meet. Either way, your message comes straight to me, with no obligation.";

/* Maps each agreed block id to the single page slug permitted to carry it. */
export const AGREED_BLOCKS = {
  'where-i-started': '06-about',
  'page-11-dated-line': '11-case-study-seo',
  'contact-intro': '07-contact',
};
