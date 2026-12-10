/*
Program name : Header.jsx
Description  : Provide the wordmark, phone button and navigation.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add the phone button row          EPPE
2026-12-10    Show my mark by my name           EPPE
2026-12-10    Move the button above the menu    EPPE
*/

import { Link, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Logo from './Logo'
import styles from './Header.module.css'

// Keep the content skip link first; the phone button sits between Menu and its links.
export default function Header() {
  const { pathname } = useLocation()
  const showBar = pathname.replace(/\/$/, '') !== '/contact'
  return <header className={showBar ? styles.header + ' ' + styles.withBar : styles.header}>
    <a href="#main" className={styles.skip}>Skip to content</a>
    <div className={'wrap ' + styles.inner}>
      <Link to="/" className={styles.wordmark}><Logo />Evan Exanes</Link>
      <Navbar>
        {showBar ? <div className={styles.bar}><Link className="button button--primary" to="/contact">Request a free site check</Link></div> : null}
      </Navbar>
    </div>
  </header>
}
