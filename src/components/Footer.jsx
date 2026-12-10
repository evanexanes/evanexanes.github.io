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
*/

import { Link } from 'react-router-dom'
import { links, sourceRepo } from '../data/links'

// Pages listed in the footer, Credits included.
const footerPages = [['/work', 'Work'], ['/about', 'About'], ['/gallery', 'Gallery'], ['/guestbook', 'Guestbook'], ['/contact', 'Contact'], ['/credits', 'Credits'], ['/privacy', 'Privacy']]

// Keep footer contact details available from every route.
export default function Footer() {
  return <footer className="site-footer">
    <div className="wrap site-footer__inner">
      <p className="site-footer__line">Built by Evan Exanes with React and Vite.</p>
      <nav aria-label="Footer">
        <ul className="site-footer__links">
          {footerPages.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
        </ul>
      </nav>
      <ul className="site-footer__links">
        {links.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}
        <li><a href={sourceRepo}>View the code on GitHub</a></li>
      </ul>
      <small>© 2026 Evan Exanes</small>
    </div>
  </footer>
}
