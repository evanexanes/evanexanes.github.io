/*
Program name : Footer.jsx
Description  : Link to contact channels and portfolio credits.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { Link } from 'react-router-dom'

// Keep footer contact details available from every route.
export default function Footer() {
  return <footer className="wrap site-footer">
    <small>© 2026 Evan Exanes</small>
    <a href="mailto:exanesevan@gmail.com">Email</a>
    <a href="https://www.linkedin.com/in/evan-prens-exanes-409434378/">LinkedIn</a>
    <a href="https://github.com/evanexanes">GitHub</a>
    <Link to="/credits">Credits</Link>
  </footer>
}
