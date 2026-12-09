/*
Program name : contents.js
Description  : Marks the active contents link on initial load and scroll, and keeps the desktop rail open.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Sync desktop details open state   EPPE
2026-12-10    Fallback active item on top load  EPPE
*/

/* Marks the topmost visible section (defaulting to item 0 at top) and forces details open at >= 1024 px. */
export function initContents(doc = typeof document !== 'undefined' ? document : undefined, Observer = globalThis.IntersectionObserver) {
  if (!doc) return;

  const media = doc.defaultView?.matchMedia?.('(min-width: 1024px)');
  const panels = [...doc.querySelectorAll('[data-contents] details')];
  if (media && panels.length > 0) {
    /* Mirrors the desktop media query onto each details element's open state. */
    const syncOpen = (matches) => {
      for (const panel of panels) panel.open = matches;
    };
    syncOpen(media.matches);
    media.addEventListener?.('change', (event) => syncOpen(event.matches));
  }

  const links = [...doc.querySelectorAll('[data-contents] a[href^="#"]')];
  const sections = links.map((link) => doc.getElementById(link.getAttribute('href').slice(1)));
  const inView = new Set();

  /* Marks the first link whose section is in view, defaulting to link 0 when at the top of the page. */
  function mark() {
    const firstObserved = sections.findIndex((section) => section && inView.has(section));
    const fallback = sections.findIndex((section) => Boolean(section));
    const active = firstObserved >= 0 ? firstObserved : fallback;
    links.forEach((link, i) => {
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  mark();
  if (!Observer) return;

  const observer = new Observer((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) inView.add(entry.target);
      else inView.delete(entry.target);
    }
    mark();
  }, { rootMargin: '-80px 0px -55% 0px' });
  sections.forEach((section) => section && observer.observe(section));
}
