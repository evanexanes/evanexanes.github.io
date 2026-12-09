/*
Program name : faq.mjs
Description  : Builds FAQPage JSON-LD from the visible FAQ items.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

/* Returns FAQPage JSON-LD for 3 to 5 items; answer text is the visible answer plus any link text. */
export function faqJsonLd(items) {
  if (items.length < 3 || items.length > 5) {
    throw new RangeError(`FAQ needs 3 to 5 items, got ${items.length}`);
  }
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.link ? `${item.a} ${item.link.text}` : item.a },
    })),
  });
}
