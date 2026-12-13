/*
Program name : Icon.jsx
Description  : Draw the small line icons used beside facts and habits.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add contact icons                 EPPE
2026-12-10    Add Home section icons            EPPE
2026-12-13    Rebuild facts and file bands      EPPE
*/

// One path per icon, all drawn with the same stroke.
const paths = {
  category: 'M4 4h8l8 8-8 8-8-8zM8.5 8.5v.01',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
  title: 'M12 3l2.4 2 3.1-.2.9 3 2.6 1.7-1.1 2.9 1.1 2.9-2.6 1.7-.9 3-3.1-.2L12 21l-2.4-2-3.1.2-.9-3L3 14.5l1.1-2.9L3 8.7l2.6-1.7.9-3 3.1.2zM8.5 12l2.5 2.5 4.5-5',
  focus: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8z',
  work: 'M4 8h16v12H4zM9 8V5h6v3M4 13h16',
  course: 'M3 9l9-4 9 4-9 4zM7 11v5c3 2 7 2 10 0v-5',
  school: 'M5 20V9l7-5 7 5v11zM10 20v-5h4v5',
  place: 'M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 8a2 2 0 100 4 2 2 0 000-4z',
  time: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
  stack: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  award: 'M12 3a6 6 0 100 12 6 6 0 000-12zM8.5 14L7 21l5-3 5 3-1.5-7',
  page: 'M6 3h9l4 4v14H6zM9 12h7M9 16h7',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  gauge: 'M4 18a8 8 0 1116 0M12 18l4-5',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  linkedin: 'M4 4h16v16H4zM8 10v7M8 7v.01M12 17v-7M12 13c0-4 5-4 5 0v4',
  github: 'M8 6l-5 6 5 6M16 6l5 6-5 6',
  phone: 'M8 3h8v18H8zM11 18h2',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l4 4',
  chart: 'M4 4v16h16M8 16v-4M12 16V8M16 16v-6',
  shield: 'M12 3l7 3v6c0 5-4 8-7 9-3-1-7-4-7-9V6z',
  cross: 'M6 6l12 12M18 6L6 18',
  person: 'M12 4a4 4 0 100 8 4 4 0 000-8zM4 21c1-5 15-5 16 0',
}

// Decorative only: the text beside the icon carries the meaning.
export default function Icon({ name, plain = false }) {
  return <span className={plain ? 'icon icon--plain' : 'icon'} aria-hidden="true">
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" focusable="false">
      <path d={paths[name]} />
    </svg>
  </span>
}
