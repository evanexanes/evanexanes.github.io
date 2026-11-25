/*
Program name : certificates.js
Description  : Opens the certificate list from a tile or the address.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-26

History
Date          Description                       Programmer name
2026-11-26    Initial Implementation            EPPE
*/

/* Handles opening and scrolling to certificate groups from topic links or URL hashes. */
export function initCertificates(
  doc = typeof document !== 'undefined' ? document : undefined,
  win = typeof window !== 'undefined' ? window : undefined
) {
  if (!doc || !win) {
    return;
  }

  // Find the collapsible container that houses all certificate items.
  const list = doc.getElementById('cert-list');
  if (!list) {
    return;
  }

  /* Opens the certificates list when the hash points at an item inside it. Returns that item or null. */
  function openFor(hash) {
    if (!hash || hash.length < 2) {
      return null;
    }
    const id = hash.startsWith('#') ? hash.slice(1) : hash;
    const target = doc.getElementById(id);
    if (!target || !list.contains(target)) {
      return null;
    }
    list.open = true;
    return target;
  }

  // Attach click listener to each certificate topic link to expand the list first.
  const topics = doc.querySelectorAll('.cert-topic');
  for (let i = 0; i < topics.length; i++) {
    const a = topics[i];
    a.addEventListener('click', () => {
      openFor(a.getAttribute('href'));
    });
  }

  // Open the list whenever the address hash changes to a certificate item.
  win.addEventListener('hashchange', () => {
    openFor(win.location ? win.location.hash : '');
  });

  // Handle direct page arrival with a hash in the address bar.
  const arrived = openFor(win.location ? win.location.hash : '');
  if (arrived && typeof arrived.scrollIntoView === 'function') {
    arrived.scrollIntoView();
  }
}
