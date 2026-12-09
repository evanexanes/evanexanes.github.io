/*
Program name : Navbar.jsx
Description  : Sticky header with skip link, brand, menu, theme toggle and the free site check link.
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
*/

import { useEffect, useId, useRef, useState } from 'react';
import { siteCopy } from '../data/siteCopy.js';
import { navLinks } from '../data/navLinks.js';
import ThemeToggle from './ThemeToggle.jsx';

/* Renders the site header with skip link, responsive navigation and actions. */
export default function Navbar({ current = null, showCta = true }) {
  const links = navLinks;
  const [menuOpen, setMenuOpen] = useState(false);
  const [raised, setRaised] = useState(false);
  const menuBtnRef = useRef(null);
  const navRef = useRef(null);
  const navId = useId();

  /* Adds a shadow under the bar once the page has scrolled. */
  useEffect(() => {
    /* Reads the scroll position and updates the raised state. */
    function handleScroll() {
      setRaised(window.scrollY > 0);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  /* Closes the mobile menu on Escape and returns focus to the menu button. */
  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    /* The nav sits before the button in the page order, so move focus into it on open. */
    navRef.current?.querySelector('a')?.focus();

    /* Handles keydown events while the mobile menu is expanded. */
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

  /* Closes the mobile menu when a link is chosen and restores button focus. */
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

      <div className="w-full max-w-[1200px] mx-auto px-6 max-[560px]:px-4 flex flex-wrap lg:flex-nowrap items-center gap-4 max-[960px]:gap-[10px] max-[480px]:gap-[6px] py-[10px]">
        {/* Brand link showing text above 360px and logo mark below 360px. */}
        <a
          href="/"
          className="inline-flex items-center max-[359px]:justify-center max-[359px]:min-w-[44px] min-h-[44px] mr-auto text-ink hover:text-denim font-display text-[1.125rem] max-[480px]:text-[15px] font-semibold no-underline hover:no-underline whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 focus-visible:rounded-control"
        >
          <span className="max-[359px]:sr-only">{siteCopy.logo}</span>
          <img
            src="/assets/favicon.svg"
            alt=""
            width={32}
            height={32}
            aria-hidden="true"
            className="hidden max-[359px]:block w-8 h-8 shrink-0"
          />
        </a>

        {/* Primary navigation list and theme toggle, always mounted in the DOM. */}
        <nav
          id={navId}
          ref={navRef}
          aria-label="Main"
          className={
            menuOpen
              ? 'flex order-3 w-full flex-col items-start gap-[6px] pt-3 pb-2 border-t border-line lg:order-none lg:w-auto lg:flex-row lg:items-center lg:gap-2 lg:py-0 lg:border-t-0'
              : 'flex order-3 w-full flex-col items-start gap-[6px] pt-3 pb-2 border-t border-line max-lg:[html.js_&]:hidden lg:order-none lg:w-auto lg:flex-row lg:items-center lg:gap-2 lg:py-0 lg:border-t-0'
          }
        >
          <ul className="flex flex-col lg:flex-row items-start lg:items-center w-full lg:w-auto list-none gap-1">
            {links.map((link) => {
              const isCurrent = link.slug === current;
              return (
                <li key={link.slug} className="w-full lg:w-auto">
                  <a
                    href={link.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={handleLinkClick}
                    className={`inline-flex items-center w-full lg:w-auto min-h-[44px] px-3 py-2 rounded-control hover:bg-surface hover:text-ink text-[15px] whitespace-nowrap transition-[background-color,color] duration-[130ms] hover:duration-200 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2 ${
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
          <ThemeToggle />
        </nav>

        {/* Mobile menu trigger and the free site check link. */}
        <div className="flex flex-wrap items-center gap-2 max-[480px]:gap-[6px] min-w-0 max-w-full shrink-0">
          <button
            ref={menuBtnRef}
            type="button"
            onClick={handleToggle}
            aria-expanded={menuOpen}
            aria-controls={navId}
            className="hidden max-lg:[html.js_&]:inline-flex lg:hidden items-center justify-center min-h-[44px] min-w-[72px] max-[480px]:min-w-[58px] px-[14px] py-[9px] max-[480px]:px-2 max-[480px]:py-2 rounded-control bg-transparent hover:bg-surface text-ink border border-field-border hover:border-ink font-sans text-[15px] max-[480px]:text-[14px] font-medium leading-[1.2] cursor-pointer whitespace-nowrap transition-[background-color,border-color] duration-[130ms] hover:duration-200 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2"
          >
            {/* Short visible word keeps the width; the rest is for screen readers. */}
            {menuOpen ? (
              <>
                {siteCopy.menu.closeShort}
                <span className="sr-only">{siteCopy.menu.close.slice(siteCopy.menu.closeShort.length)}</span>
              </>
            ) : (
              siteCopy.menu.open
            )}
          </button>
          {showCta && (
            <a
              href={siteCopy.cta.href}
              data-cta="header"
              aria-current={current === 'contact' ? 'page' : undefined}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-[11px] max-[480px]:px-2 max-[480px]:py-2 max-[480px]:text-[14px] rounded-control bg-denim text-on-denim hover:text-on-denim font-sans text-[16px] font-semibold leading-[1.35] no-underline hover:no-underline border border-transparent whitespace-nowrap transition-[filter] duration-[130ms] hover:brightness-[1.06] hover:duration-200 focus-visible:outline-[3px] focus-visible:outline-denim focus-visible:outline-offset-2"
            >
              {siteCopy.cta.label}
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
