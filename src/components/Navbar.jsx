/*
Program name : Navbar.jsx
Description  : Show current navigation and manage the mobile menu.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Show a hamburger icon             EPPE
2026-12-10    Move theme switch into the menu   EPPE
2026-12-10    Place the three-way theme choice  EPPE
2026-12-10    Put the theme icon left of Menu   EPPE
2026-12-10    Show the icon by the wide button  EPPE
*/

import { Fragment, useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { navLinks } from '../data/navLinks'
import ThemeToggle from './ThemeToggle'
import styles from './Header.module.css'

// Share the same links across desktop navigation and the mobile disclosure.
export default function Navbar({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => { setMenuOpen(false) }, [pathname])
  useEffect(() => {
    if (!menuOpen) return
    // Escape restores focus to the button that opened the menu.
    function handleKey(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [menuOpen])
  return <>
    <ThemeToggle />
    <button ref={menuButton} type="button" className={styles.menu} aria-expanded={menuOpen} aria-controls="main-navigation" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>
      Menu
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" aria-hidden="true" focusable="false">
        <path d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
      </svg>
    </button>
    {children}
    <nav aria-label="Main" id="main-navigation" className={styles.nav} data-open={menuOpen}>
      {/* Wide screens show the theme icon just before the button; phones use the one above. */}
      {navLinks.filter(link => link.inNav).map(link =>
        <Fragment key={link.path}>
          {link.path === '/contact' ? <ThemeToggle /> : null}
          <NavLink end to={link.path} className={link.path === '/contact' ? styles.contact : undefined} onClick={() => setMenuOpen(false)}>{link.label}</NavLink>
        </Fragment>
      )}
    </nav>
  </>
}
