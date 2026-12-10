/*
Program name : Header.jsx
Description  : Provide the wordmark, navigation and theme control.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import ThemeToggle from './ThemeToggle'
import styles from './Header.module.css'

// Keep the content skip link first in keyboard order.
export default function Header() {
  return <header className={styles.header}>
    <a href="#main" className={styles.skip}>Skip to content</a>
    <div className={'wrap ' + styles.inner}>
      <Link to="/" className={styles.wordmark}>Evan Exanes</Link>
      <Navbar /><ThemeToggle />
    </div>
  </header>
}
