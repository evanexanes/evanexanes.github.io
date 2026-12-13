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
2026-12-13    Hold every page in a hamburger    EPPE
2026-12-13    Drop down service pages on wide   EPPE
2026-12-13    Fold services, drop email line    EPPE
*/

import { Fragment, useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { navLinks } from '../data/navLinks'
import { servicePages, servicePath } from '../data/servicePages'
import ThemeToggle from './ThemeToggle'
import styles from './Header.module.css'

// The width at which the links sit in one row, as in Header.module.css.
const wide = '(min-width: 75em)'

// One set of links: a row on wide screens, a menu under the header below that.
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)
  const { pathname } = useLocation()
  const [subOpen, setSubOpen] = useState(false)
  const subGroup = useRef(null)
  const subButton = useRef(null)
  const pointed = useRef(false)
  const close = () => { setMenuOpen(false); setSubOpen(false) }
  useEffect(close, [pathname])
  // A mouse opens the service pages by pointing at Services; touch and keys use the arrow.
  const point = (event, open) => {
    if (menuOpen || event.pointerType !== 'mouse') return
    pointed.current = open
    setSubOpen(open)
  }
  useEffect(() => {
    // In the open menu only its own arrow closes the list.
    if (!subOpen || menuOpen) return
    // Escape or a press elsewhere puts the dropdown away.
    function handleKey(event) {
      if (event.key !== 'Escape') return
      if (subGroup.current.contains(document.activeElement)) subButton.current.focus()
      setSubOpen(false)
    }
    function handlePress(event) {
      if (!subGroup.current.contains(event.target)) setSubOpen(false)
    }
    document.addEventListener('keydown', handleKey)
    document.addEventListener('pointerdown', handlePress)
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.removeEventListener('pointerdown', handlePress)
    }
  }, [subOpen, menuOpen])
  useEffect(() => {
    if (!menuOpen) return
    // While the menu is open the page behind it cannot be scrolled or reached.
    const behind = document.querySelectorAll('main, footer, .to-top')
    behind.forEach(element => element.setAttribute('inert', ''))
    document.body.style.overflow = 'hidden'
    // Escape restores focus to the button that opened the menu.
    function handleKey(event) {
      if (event.key === 'Escape') {
        close()
        menuButton.current?.focus()
      }
    }
    // A window dragged to desktop width has no menu to close, so let the page go.
    const media = window.matchMedia(wide)
    media.addEventListener('change', close)
    document.addEventListener('keydown', handleKey)
    return () => {
      behind.forEach(element => element.removeAttribute('inert'))
      document.body.style.overflow = ''
      media.removeEventListener('change', close)
      document.removeEventListener('keydown', handleKey)
    }
  }, [menuOpen])
  return <>
    <ThemeToggle />
    {menuOpen ? <div className={styles.scrim} data-testid="menu-scrim" onClick={close} /> : null}
    <button ref={menuButton} type="button" className={styles.menu} aria-expanded={menuOpen} aria-controls="main-navigation" aria-label="Menu" onClick={() => menuOpen ? close() : setMenuOpen(true)}>
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" focusable="false">
        <path d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
      </svg>
    </button>
    <nav aria-label="Main" id="main-navigation" className={styles.nav} data-open={menuOpen}>
      {/* Wide screens show the theme icon just before the button; phones use the one above. */}
      {navLinks.filter(link => link.inNav).map(link => {
        const page = <NavLink end to={link.path} className={link.path === '/contact' ? styles.contact : undefined} onClick={close}>{link.label}</NavLink>
        if (link.path !== '/services') return <Fragment key={link.path}>
          {link.path === '/contact' ? <ThemeToggle /> : null}
          {page}
        </Fragment>
        // Services also names each service page, in a list its arrow opens and closes.
        return <div key={link.path} ref={subGroup} className={styles.group} onPointerEnter={event => point(event, true)} onPointerLeave={event => point(event, false)} onBlur={event => { if (!menuOpen && !event.currentTarget.contains(event.relatedTarget)) setSubOpen(false) }}>
          {page}
          <button ref={subButton} type="button" className={styles.more} aria-label="Service pages" aria-expanded={subOpen} aria-controls="service-pages" onClick={() => setSubOpen(open => pointed.current || !open)}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6" /></svg>
          </button>
          {subOpen
            ? <ul id="service-pages" className={styles.sub}>{servicePages.map(item => <li key={item.slug}><NavLink to={servicePath(item.slug)} onClick={close}>{item.name}</NavLink></li>)}</ul>
            : null}
        </div>
      })}
    </nav>
  </>
}
