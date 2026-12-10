/*
Program name : Navbar.jsx
Description  : Show current navigation and manage the mobile menu.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { navLinks } from '../data/navLinks'
import styles from './Header.module.css'

// Share the same links across desktop navigation and the mobile disclosure.
export default function Navbar() {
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
    <button ref={menuButton} type="button" className={styles.menu} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>Menu</button>
    <nav aria-label="Main" id="main-navigation" className={styles.nav} data-open={menuOpen}>
      {navLinks.filter(link => link.inNav).map(link =>
        <NavLink key={link.path} end to={link.path} className={link.path === '/contact' ? styles.contact : undefined} onClick={() => setMenuOpen(false)}>{link.label}</NavLink>
      )}
    </nav>
  </>
}
