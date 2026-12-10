/*
Program name : NotFoundPage.jsx
Description  : Help visitors recover from an unknown route.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add tap-size link row             EPPE
*/

import { Link } from 'react-router-dom'

// Provide a way back to the main portfolio pages.
export default function NotFoundPage() {
  return <section className="not-found"><h1>Page not found</h1><p>This address does not match a portfolio page.</p><div className="actions"><Link to="/">Home</Link><Link to="/work">See my work</Link></div></section>
}
