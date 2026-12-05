/*
Program name : BookButton.jsx
Description  : Booking call-to-action link pointing to the 30-minute Cal.com event.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-05    Compact header size under 480px   EPPE
*/

import { CAL_URL } from '../data/booking.js';
import { BOOKING_LABEL_BUILT, HINT_BUILT } from '../site/agreed.mjs';

/* Styling variants keyed by button placement in header, hero or closing card. */
const PLACEMENT_CLASSES = {
  header:
    'inline-flex items-center justify-center min-h-[44px] px-5 py-[11px] max-[480px]:px-2 max-[480px]:py-2 max-[480px]:text-[14px] rounded-xl bg-brand-solid bg-[image:var(--grad-brand)] text-on-brand hover:text-on-brand font-sans text-[16px] font-semibold leading-[1.35] no-underline hover:no-underline border border-transparent whitespace-nowrap transition-[filter,transform] duration-[130ms] hover:brightness-[1.06] hover:duration-200 focus-visible:outline-[3px] focus-visible:outline-denim-brand focus-visible:outline-offset-2',
  hero:
    'inline-flex items-center justify-center min-h-[44px] px-5 py-[11px] rounded-xl bg-brand-solid bg-[image:var(--grad-brand)] text-on-brand hover:text-on-brand font-sans text-[16px] font-semibold leading-[1.35] no-underline hover:no-underline border border-transparent whitespace-nowrap transition-[filter,transform] duration-[130ms] hover:brightness-[1.06] hover:duration-200 focus-visible:outline-[3px] focus-visible:outline-denim-brand focus-visible:outline-offset-2',
  closing:
    'inline-flex items-center justify-center min-h-[44px] px-[22px] py-3 rounded-xl bg-paper hover:bg-on-brand-soft text-btn-ink hover:text-btn-ink font-sans text-[16px] font-semibold leading-[1.35] no-underline hover:no-underline border border-transparent transition-colors duration-[130ms] hover:duration-200 focus-visible:outline-[3px] focus-visible:outline-on-brand focus-visible:outline-offset-2',
};

/* Renders the external Cal.com booking link with screen-reader context. */
export default function BookButton({ placement = 'hero' }) {
  const classes = PLACEMENT_CLASSES[placement] ?? PLACEMENT_CLASSES.hero;

  return (
    <a
      href={CAL_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-placement={placement}
      className={classes}
    >
      {BOOKING_LABEL_BUILT}
      <span className="sr-only"> {HINT_BUILT}</span>
    </a>
  );
}
