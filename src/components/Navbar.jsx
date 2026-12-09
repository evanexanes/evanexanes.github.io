/*
Program name : Navbar.jsx
Description  : Sticky 3-zone header with hamburger Menu button and mobile CTA tucked inside the menu panel.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-05    One-row header, Menu stays put    EPPE
2026-12-05    Fix skip link and 320 logo hit    EPPE
2026-12-06    Support active nav item prop      EPPE
2026-12-06    Support optional header CTA     EPPE
2026-12-06    Focus first link on menu open   EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-10    Redesign 2: one token block       EPPE
2026-12-10    Shared copy, Home link, plain CTA EPPE
2026-12-10    Collapse nav below 1024px         EPPE
2026-12-10    Hamburger icon, 3-zone, menu CTA  EPPE
2026-12-10    Rust indicator on Contact CTA   EPPE
*/

import { useEffect, useId, useRef, useState } from 'react';
import { siteCopy } from '../data/siteCopy.js';
import { navLinks } from '../data/navLinks.js';
import ThemeToggle from './ThemeToggle.jsx';

/* Renders the site header with skip link, centered desktop nav, hamburger button and menu-contained CTA on mobile. */
export default function Navbar({ current = null, showCta = true }) {
  const links = navLinks;
  const [menuOpen, setMenuOpen] = useState(false);
  const [raised, setRaised] = useState(false);
  const menuBtnRef = useRef(null);
  const navRef = useRef(null);
  const navId = useId();

  /* Adds a shadow under the bar once the page has scrolled. */
  useEffect(() => {
    /* Reads scroll offset to toggle raised header shadow. */
    function handleScroll() {
      setRaised(window.scrollY > 0);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  /* Moves focus into the menu on open, closes on Escape, and restores focus to the hamburger button. */
  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    navRef.current?.querySelector('a')?.focus();

    /* Closes expanded mobile panel on Escape keydown. */
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  /* Toggles mobile menu visibility between open and closed states. */
  function handleToggle() {
    setMenuOpen((open) => !open);
  }

  /* Closes mobile drawer on link activation and restores menu button focus. */
  function handleLinkClick() {
    if (menuOpen) {
      setMenuOpen(false);
      menuBtnRef.current?.focus();
    }
  }

  return (
    /* Sticky top navigation bar with focus-only skip link. */
    <header
      className={`sticky top-0 z-[100] bg-page border-b border-line ${raised ? 'shadow-[var(--shadow-raised)]' : ''}`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[200] focus:inline-flex focus:items-center focus:min-h-[44px] focus:px-4 focus:py-[10px] bg-surface text-ink border border-field-border rounded-control font-semibold no-underline focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2"
      >
        {siteCopy.skip}
      </a>

      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4 flex flex-wrap lg:flex-nowrap items-center justify-between gap-4 py-2.5">
        {/* Brand link returning to Home cleanly across desktop and narrow phones. */}
        <a
          href="/"
          className="inline-flex items-center gap-2 min-h-[44px] text-ink hover:text-denim font-display text-[1.25rem] font-medium no-underline hover:no-underline whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control"
        >
          <span>{siteCopy.logo}</span>
        </a>

        {/* Mobile hamburger button shown only under 1024px when scripts are active. */}
        <button
          ref={menuBtnRef}
          type="button"
          onClick={handleToggle}
          aria-expanded={menuOpen}
          aria-controls={navId}
          className="hidden max-lg:[html.js_&]:inline-flex lg:hidden items-center justify-center gap-2 min-h-[44px] px-3.5 py-2 rounded-control bg-transparent hover:bg-surface text-ink border border-field-border hover:border-ink font-sans text-[15px] font-medium leading-[1.2] cursor-pointer whitespace-nowrap shrink-0 transition-[background-color,border-color] duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2"
        >
          {menuOpen ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
          {menuOpen ? (
            <>
              <span>{siteCopy.menu.closeShort}</span>
              <span className="sr-only">{siteCopy.menu.close.slice(siteCopy.menu.closeShort.length)}</span>
            </>
          ) : (
            <span>{siteCopy.menu.open}</span>
          )}
        </button>

        {/* Primary nav panel: 3-zone centered links + right utilities on desktop, stacked inside drawer on mobile. */}
        <nav
          id={navId}
          ref={navRef}
          aria-label="Main"
          className={
            menuOpen
              ? 'flex order-3 w-full flex-col items-stretch gap-2 pt-3 pb-2 border-t border-line lg:order-none lg:flex-1 lg:w-auto lg:flex-row lg:items-center lg:gap-4 lg:py-0 lg:border-t-0'
              : 'flex order-3 w-full flex-col items-stretch gap-2 pt-3 pb-2 border-t border-line max-lg:[html.js_&]:hidden lg:order-none lg:flex-1 lg:w-auto lg:flex-row lg:items-center lg:gap-4 lg:py-0 lg:border-t-0'
          }
        >
          <ul className="flex flex-col lg:flex-row items-start lg:items-center w-full lg:w-auto lg:mx-auto list-none gap-1 m-0 p-0">
            {links.map((link) => {
              const isCurrent = link.slug === current;
              return (
                <li key={link.slug} className="w-full lg:w-auto">
                  <a
                    href={link.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={handleLinkClick}
                    className={`inline-flex items-center w-full lg:w-auto min-h-[44px] px-2.5 py-2 rounded-control hover:bg-surface hover:text-ink text-[15px] whitespace-nowrap transition-[background-color,color] duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 ${
                      isCurrent
                        ? 'text-ink font-semibold underline decoration-rust decoration-2 underline-offset-[8px]'
                        : 'text-ink font-medium no-underline hover:no-underline'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-wrap lg:flex-nowrap items-center gap-2.5 pt-2 mt-1 border-t border-line lg:border-t-0 lg:pt-0 lg:mt-0 shrink-0">
            <ThemeToggle />
            {showCta && (
              <a
                href={siteCopy.cta.href}
                data-cta="header"
                onClick={handleLinkClick}
                aria-current={current === 'contact' ? 'page' : undefined}
                className={`inline-flex flex-1 lg:flex-none items-center justify-center min-h-[44px] px-4 py-2 rounded-control bg-denim text-on-denim hover:bg-denim-hover hover:text-on-denim font-sans text-[15px] font-semibold leading-[1.3] no-underline hover:no-underline border whitespace-nowrap transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 ${
                  current === 'contact' ? 'border-transparent border-b-[3px] border-b-rust' : 'border-transparent'
                }`}
              >
                {siteCopy.cta.label}
              </a>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
