/*
Program name : CtaStrip.jsx
Description  : A thin band holding only the request.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
*/

import { Link } from 'react-router-dom'

// The same request as the closing band, offered between long sections.
export default function CtaStrip() {
  return <div className="cta-strip">
    <Link className="button button--primary" to="/contact">Request a free site check</Link>
  </div>
}
