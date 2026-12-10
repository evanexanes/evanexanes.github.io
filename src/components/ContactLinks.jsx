/*
Program name : ContactLinks.jsx
Description  : Show each contact link with what it is best for.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

// Full-width rows keep every link easy to tap on a phone.
export default function ContactLinks({ items }) {
  return <ul className="contact-links">
    {items.map(link =>
      <li key={link.label}>
        <a className="contact-links__row" href={link.href}>
          <span className="contact-links__label">{link.label}</span>
          <span className="contact-links__value">{link.value}</span>
        </a>
        <p>{link.bestFor}</p>
      </li>)}
  </ul>
}
