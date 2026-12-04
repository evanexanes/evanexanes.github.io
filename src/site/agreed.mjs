/*
Program name : agreed.mjs
Description  : The agreed differences between today's pages and the port.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-22

History
Date          Description                       Programmer name
2026-11-22    Initial Implementation            EPPE
2026-11-28    Add label & Contact intro       EPPE
2026-12-04    Add case study corrections      EPPE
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

/* Wording corrected after two practice sites changed in December 2026.
   Per page: [words as on main, words now]. Each old wording must be on main exactly once.
   The port script rebuilds pages from main, so re-running it would undo these. */
export const CORRECTIONS = {
  '02-case-study-corporate': [
    ["Self-initiated practice project — placeholder content. Names, text and images in this build are dummy content, not a real client's.",
     "Self-initiated practice project — sample content. The company is made up. Its text and images are sample content, not a real client's."],
    ["Headings & text Counters Accordions Testimonial Contact form",
     "Headings & text Accordions Contact form"],
    ["The names and text are placeholders; there is no real company behind it.",
     "The company is made up and the text is sample content."],
    ["Home has counters and a testimonial,",
     "Home leads from a headline into service cards and three steps,"],
    ["The pages look and link the same.",
     "That copy was updated in December 2026 with speed, phone and search fixes, and its made-up counters, team and testimonial were taken out, so it no longer matches the original build exactly."],
  ],
  '05-case-study-personal': [
    ["rates six skills,",
     "names six skills,"],
    ["Kept as I built it in June 2025. The footer's sample text is the theme's, not mine.",
     "Built in June 2025; its sample content was cleared out in December 2026."],
    ["One page, 5 sections",
     "One page, 4 sections"],
    ["About Me, 6 skill bars What I Can Do Follow Me on…",
     "About Me, 6 skills What I Can Do"],
    ["The About text is from that time, so it still describes a first-year student.",
     "Most of the About text is from that time."],
    ["One page in five sections.",
     "One page in four sections."],
    ["A skills section with six progress bars:",
     "A skills section listing six skills:"],
    ["Canva, video editing, MS Office and troubleshooting.",
     "Canva, video editing, MS Office and troubleshooting. They first showed as progress bars with percentages that nothing had measured, so they are now a plain list."],
    ["The footer also still carries the theme's sample content: a lorem ipsum \"About Evan\" block and a Facebook link to Apple's page, and the social icons point at Facebook's home page instead of a profile. I would clear every piece of demo content before calling a site finished.",
     "I also first published it with the theme's sample content still in place: a lorem ipsum block in the footer, a Facebook box showing Apple's page, and social icons that led to no profile. All of that was cleared in December 2026. I would now clear every piece of demo content before calling a site finished."],
  ],
};

/* Meta descriptions corrected the same way: [words on main, words now]. */
export const META_CORRECTIONS = {
  '02-case-study-corporate': [['with placeholder content.', 'with sample content.']],
};
