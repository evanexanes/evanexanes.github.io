/*
Program name : Header.jsx
Description  : Provide the wordmark and navigation.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add the phone button row          EPPE
2026-12-10    Show my mark by my name           EPPE
2026-12-10    Move the button above the menu    EPPE
2026-12-13    Keep only name and menu buttons   EPPE
*/

import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import Logo from './Logo'
import styles from './Header.module.css'

// Keep the content skip link first, then the name and the navigation.
export default function Header() {
  return <header className={styles.header}>
    <a href="#main" className={styles.skip}>Skip to content</a>
    <div className={'wrap ' + styles.inner}>
      <Link to="/" className={styles.wordmark}><Logo />Evan Exanes</Link>
      <Navbar />
    </div>
  </header>
}
