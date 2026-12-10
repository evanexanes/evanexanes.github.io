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
*/

import { Link } from 'react-router-dom'
import { links, sourceRepo } from '../data/links'

// Pages listed in the footer, Credits included.
const footerPages = [['/services', 'Services'], ['/blog', 'Blog'], ['/sample-fix', 'Sample Fix'], ['/credits', 'Credits'], ['/privacy', 'Privacy']]

// Keep footer contact details available from every route.
export default function Footer() {
  return <footer className="site-footer">
    <div className="wrap site-footer__inner">
      <p className="site-footer__brand">Evan Exanes</p>
      <p>I fix websites on a copy first, with a full backup, and nothing goes live until you approve it.</p>
      <ul className="site-footer__links">
        {links.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}
        <li><a href={sourceRepo}>View the code on GitHub</a></li>
      </ul>
      <div className="site-footer__base">
        <small>© 2026 Evan Exanes. Built with React and Vite.</small>
        <nav aria-label="Footer">
          <ul className="site-footer__links">
            {footerPages.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
          </ul>
        </nav>
      </div>
    </div>
  </footer>
}
