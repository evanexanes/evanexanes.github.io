/*
Program name : agreed.mjs
Description  : The agreed booking button label and its screen-reader hint.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-11-28    Add label & Contact intro       EPPE
2026-12-04    Add case study corrections      EPPE
2026-12-06    Keep only label and hint          EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Add site check CTA constants      EPPE
*/

/* The screen-reader hint carried by every booking link. */
export const HINT_BUILT = '(opens a booking calendar in a new tab)';

/* The approved booking button label across the rebuilt site. */
export const BOOKING_LABEL_BUILT = 'Book a 30-minute call';

/* The label of the one call to action on every page. */
export const CTA_LABEL = 'Request a free site check';

/* Where the call to action leads. */
export const CTA_HREF = '/07-contact.html';
