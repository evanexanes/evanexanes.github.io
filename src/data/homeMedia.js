/*
Program name : homeMedia.js
Description  : Image metadata for the Home hero workspace and four audience scenes.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
*/

/* Hero workspace image with responsive WebP sources and descriptive alt text. */
export const heroImage = {
  src: 'assets/shots/hero-desk.webp',
  srcSet: 'assets/shots/hero-desk-480.webp 480w, assets/shots/hero-desk.webp 840w',
  sizes: '(max-width: 900px) calc(100vw - 32px), 420px',
  width: 840,
  height: 1050,
  alt: 'Wooden desk by a sunlit window with an open laptop, ceramic mug and blue notebook',
};

/* Four small service business scene images for the audience fit band. */
export const whoForScenes = [
  {
    slug: 'clinic',
    src: 'assets/shots/scene-clinic.webp',
    width: 640,
    height: 480,
    alt: 'Reception counter of a small private clinic with an appointment book, pen and waiting chair by a sunlit window',
  },
  {
    slug: 'workshop',
    src: 'assets/shots/scene-workshop.webp',
    width: 640,
    height: 480,
    alt: 'Small workshop bench with hand tools, wood shavings and blue work gloves beside an open sunlit door',
  },
  {
    slug: 'cafe',
    src: 'assets/shots/scene-cafe.webp',
    width: 640,
    height: 480,
    alt: 'Counter of an independent café before opening with stacked ceramic cups, a folded blue towel and an espresso machine',
  },
  {
    slug: 'office',
    src: 'assets/shots/scene-office.webp',
    width: 640,
    height: 480,
    alt: 'Small two-desk professional office with paper folders, mugs and a potted plant beside a sunlit window',
  },
];
