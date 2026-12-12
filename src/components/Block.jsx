/*
Program name : Block.jsx
Description  : Wrap one full-width band of a page.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-12    Band is a div without heading     EPPE
*/

// Bands alternate between paper and white down the page. A band named by a heading is a
// section landmark; a band with no heading of its own is a plain div, so the outline stays valid.
export default function Block({ white = false, labelledBy, id, className = '', children }) {
  const Tag = labelledBy ? 'section' : 'div'
  return <Tag id={id} className={'block' + (white ? ' block--white' : '') + (className ? ' ' + className : '')} aria-labelledby={labelledBy}>
    <div className="wrap">{children}</div>
  </Tag>
}
