/*
Program name : Footer.jsx
Description  : Site-wide footer with page, contact and source links.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add page and source links         EPPE
2026-12-10    Link the privacy page             EPPE
2026-12-10    Follow the reference layout       EPPE
2026-12-10    Move offer pages to the footer    EPPE
2026-12-10    Put contacts on the right         EPPE
2026-12-10    Remove duplicate footer links     EPPE
2026-12-10    Show my mark by my name           EPPE
2026-12-10    Add cookie settings               EPPE
2026-12-10    Offer the theme on wide screens   EPPE
2026-12-10    Remove the footer theme buttons   EPPE
2026-12-11    Remove the Credits link           EPPE
2026-12-14    Style with Tailwind utilities     EPPE
*/

import { Link } from 'react-router-dom'
import Icon from './Icon'
import Logo from './Logo'
import CookieSettings from './CookieSettings'
import { links, sourceRepo } from '../data/links'

// Pages listed in the footer; Credits is reached by its address.
const footerPages = [['/privacy', 'Privacy']]

// Keep footer contact details available from every route.
export default function Footer() {
  return <footer className="site-footer m-0 bg-[var(--night)] text-[var(--on-night)]">
    <div className="wrap grid gap-6 pt-14 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <p className="flex items-center gap-2 font-display text-[1.375rem] font-medium leading-[normal]"><Logo />Evan Exanes</p>
          <p>Fixed on a copy first, then live.</p>
        </div>
        <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-1 p-0">
          {links.map(link => <li key={link.label}><a className="inline-flex min-h-[44px] items-center gap-2 !no-underline" href={link.href}><Icon name={link.label === 'Email' ? 'mail' : link.label.toLowerCase()} plain />{link.label}</a></li>)}
        </ul>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-0 border-t border-solid border-t-[#FFFFFF33] pt-6">
        <small>© 2026 Evan Exanes. Built with React and Vite.</small>
        <nav aria-label="Footer">
          <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-1 p-0 [&_a]:inline-flex [&_a]:min-h-[44px] [&_a]:items-center">
            <li><a href={sourceRepo}>View the code on GitHub</a></li>
            {footerPages.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
            <li><CookieSettings /></li>
          </ul>
        </nav>
      </div>
    </div>
  </footer>
}
