/*
Program name : Block.jsx
Description  : Wrap one full-width band of a page.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

// Bands alternate between paper and white down the page.
export default function Block({ white = false, labelledBy, id, className = '', children }) {
  return <section id={id} className={'block' + (white ? ' block--white' : '') + (className ? ' ' + className : '')} aria-labelledby={labelledBy}>
    <div className="wrap">{children}</div>
  </section>
}
