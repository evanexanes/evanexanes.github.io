/*
Program name : CreditsPage.jsx
Description  : Credits: packages, fonts, lessons, pictures, tools and chats.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add page sections                 EPPE
2026-12-10    Add questions                     EPPE
*/

import FinalCta from '../components/FinalCta'
import Faq from '../components/Faq'
import { faqs } from '../data/faqs'
import { credits, creditGroups } from '../data/credits'
import { aiChats, visibleChats } from '../data/aiChats'
import { sourceRepo } from '../data/links'

// One table per kind of source, each in a scrollable region on phones.
export default function CreditsPage() {
  const chats = visibleChats(aiChats)
  return <>
    <section className="page-stack">
      <p className="eyebrow">Credits</p>
      <h1>Credits and how this site was built</h1>
      <p className="lead">Every package, font, lesson, picture and tool behind this site, with a link to each source.</p>
    </section>

    {creditGroups.map(group => {
      const rows = credits.filter(credit => credit.kind === group.kind)
      const titleId = 'credits-' + group.kind
      return <section key={group.kind} className="band" aria-labelledby={titleId}>
        <h2 id={titleId}>{group.title}</h2>
        <div className="table-wrap" role="region" aria-labelledby={titleId} tabIndex={0}>
          <table>
            <caption className="sr-only">{group.title} used on this site</caption>
            <thead><tr><th scope="col">Name</th><th scope="col">Used for</th><th scope="col">Licence</th></tr></thead>
            <tbody>
              {rows.map(row => <tr key={row.name}><td><a href={row.url}>{row.name}</a></td><td>{row.usedFor}</td><td>{row.licence}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>
    })}

    <section className="band" aria-labelledby="credits-help">
      <h2 id="credits-help">How I used chat assistants</h2>
      <p>I used Claude and ChatGPT to plan the routes and hooks, review code and explain validator errors. I wrote the page copy, chose the design, ran every test and validator myself, and checked each change in the browser.</p>
      {chats.length > 0 ? <ul>{chats.map(chat => <li key={chat.href}><a href={chat.href}>{chat.label}</a>: {chat.usedFor}</li>)}</ul> : null}
      <p>Patterns such as the figure strip, the closing call-to-action band and the questions section were studied on professional portfolio and service sites. No text, code or images were reused.</p>
      <p><a href={sourceRepo}>View this site's code on GitHub</a></p>
    </section>

    <Faq items={faqs['/credits']} />
    <FinalCta />
  </>
}
