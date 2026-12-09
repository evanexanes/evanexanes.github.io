/*
Program name : contents.js
Description  : Marks the contents link nearest the top of the screen and keeps the desktop panel open.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Sync desktop details open state   EPPE
*/

/* Marks the topmost visible section and forces details open at >= 1024 px; safe without Observer. */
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

  if (!Observer) return;
  const links = [...doc.querySelectorAll('[data-contents] a[href^="#"]')];
  const sections = links.map((link) => doc.getElementById(link.getAttribute('href').slice(1)));
  const inView = new Set();

  /* Marks the first link, in page order, whose section is in view, and clears the rest. */
  function mark() {
    const topmost = sections.findIndex((section) => section && inView.has(section));
    links.forEach((link, i) => {
      if (i === topmost) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  const observer = new Observer((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) inView.add(entry.target);
      else inView.delete(entry.target);
    }
    mark();
  }, { rootMargin: '-80px 0px -55% 0px' });
  sections.forEach((section) => section && observer.observe(section));
}
