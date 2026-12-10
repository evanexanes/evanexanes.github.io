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
*/

import { Link } from 'react-router-dom'
import Icon from './Icon'
import Logo from './Logo'
import CookieSettings from './CookieSettings'
import ThemeToggle from './ThemeToggle'
import { links, sourceRepo } from '../data/links'

// Pages listed in the footer, Credits included.
const footerPages = [['/credits', 'Credits'], ['/privacy', 'Privacy']]

// Keep footer contact details available from every route.
export default function Footer() {
  return <footer className="site-footer">
    <div className="wrap site-footer__inner">
      <div className="site-footer__top">
        <div>
          <p className="site-footer__brand"><Logo />Evan Exanes</p>
          <p>Fixed on a copy first, then live.</p>
          <ThemeToggle className="theme-picker--footer" />
        </div>
        <ul className="site-footer__links">
          {links.map(link => <li key={link.label}><a href={link.href}><Icon name={link.label === 'Email' ? 'mail' : link.label.toLowerCase()} plain />{link.label}</a></li>)}
        </ul>
      </div>
      <div className="site-footer__base">
        <small>© 2026 Evan Exanes. Built with React and Vite.</small>
        <nav aria-label="Footer">
          <ul className="site-footer__links">
            <li><a href={sourceRepo}>View the code on GitHub</a></li>
            {footerPages.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
            <li><CookieSettings /></li>
          </ul>
        </nav>
      </div>
    </div>
  </footer>
}
