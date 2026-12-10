/*
Program name : App.jsx
Description  : Render the portfolio shell for stylesheet validation.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import styles from './components/Header.module.css'

// Exercise the portfolio type, colours and layout in one page.
export default function App() {
  return <>
    <header className={styles.header + ' max-w-3xl mx-auto px-6'}>
      <a className="sr-only focus:not-sr-only" href="#main">Skip to main content</a>
      <a className="flex p-4 font-semibold hover:underline focus-visible:outline transition-colors" href="./">Evan Exanes</a>
    </header>
    <main id="main" className="grid md:grid-cols-2 gap-4 p-4 max-w-3xl mx-auto text-ink">
      <section>
        <h1>Evan Exanes</h1>
        <p className="text-lg">I fix websites on a copy first, with a full backup, and nothing goes live until you approve it.</p>
      </section>
      <div aria-hidden="true" className="bg-tint border border-line rounded shadow-sm" style={{ aspectRatio: '16 / 9', maxWidth: '20rem' }} />
    </main>
  </>
}
