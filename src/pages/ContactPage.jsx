/*
Program name : ContactPage.jsx
Description  : Contact: email, LinkedIn and GitHub, with the time zone.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add page sections                 EPPE
*/

import ContactLinks from '../components/ContactLinks'
import { links } from '../data/links'

// The page is the action, so it ends without a closing band.
export default function ContactPage() {
  return <section className="page-stack page-stack--narrow">
    <p className="eyebrow">Contact</p>
    <h1>Contact me</h1>
    <p className="lead">Email is the fastest way to reach me. I work on Manila time, UTC+8, with no daylight saving.</p>
    <ContactLinks items={links} />
  </section>
}
