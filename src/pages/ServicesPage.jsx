/*
Program name : ServicesPage.jsx
Description  : Services: each step priced, the schedule and the limits.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add the section list              EPPE
2026-12-10    Show a real reading               EPPE
2026-12-11    Mark the rebuild as a fallback    EPPE
2026-12-12    Prioritise the first picture      EPPE
2026-12-12    Add step pictures and links       EPPE
2026-12-12    Give the steps full width         EPPE
2026-12-13    Follow the reference layout       EPPE
2026-12-13    Explain each step and picture it  EPPE
2026-12-13    Lay Services out as a document    EPPE
2026-12-13    Keep the price on one line        EPPE
*/

import { Link } from 'react-router-dom'
import Block from '../components/Block'
import Faq from '../components/Faq'
import FinalCta from '../components/FinalCta'
import Report, { Figure, Part, Table } from '../components/Report'
import { useViewer } from '../components/PictureViewer'
import { fit, ladder, schedule, scope } from '../data/site'
import { servicePageForSlug, servicePath } from '../data/servicePages'
import { faqs } from '../data/faqs'

// What each step hands over, what you do for it and where to read more, in ladder order.
const detail = [
  {
    part: 'Your name, email and website address',
    more: [
      'You get an email with the phone speed readings from Google’s PageSpeed Insights, a note on what a phone visitor meets first and the pages that are missing a title or a description.',
      'I read only what any visitor can see, so there are no logins to share. The readings are yours to keep, and you can pass them to anyone else who works on your site.',
      'The reply ends with a plain answer: the Website Fix fits, a rebuild is the better route, or your site does not need either one.',
    ],
    links: [['/services/free-site-check', 'What the free check covers']],
  },
  {
    part: 'About 1 to 2 hours across the 14 days, an estimate',
    more: [
      'The Fix repairs what the free check found: what slows the page down, what breaks on a phone, what stops a visitor from enquiring and what a search engine cannot read.',
      'All of it happens on a separate copy. You open that copy on your own phone, compare it with the live site and approve it before anything changes for your visitors.',
    ],
    parts: scope.flatMap(group => group.items),
    notes: [
      'You pay USD 300 when we agree the written scope and USD 300 at handover, with no retainer.',
      'If something in the written scope is not done on the copy by the agreed day, you keep what was done and do not pay the second half.',
      'Not covered: product catalogue shops, full redesigns and monthly upkeep.',
    ],
    links: [['/services/website-fix', 'What the Fix covers'], ['/sample-fix', 'Read the Sample Fix'], ['/work/corporate-website', 'Read the case study']],
  },
  {
    part: 'Time for me to look at the site before I quote',
    more: [
      'Some sites cannot hold repairs, for example when the theme or page builder is the reason they are slow. I say so in the free check reply instead of starting a Fix that would not work.',
      'The quote states the pages, the price and the date before any work begins. The travel blog and the shop linked below are sites I built from an empty WordPress install.',
    ],
    links: [['/work/blog-website', 'A travel blog I built'], ['/work/ecommerce-website', 'A shop I built']] },
]

// The question each step answers, its heading id and its screenshots, in ladder order.
const steps = [
  { id: 'check-title', question: 'What do you get before paying anything?', shots: [0] },
  { id: 'fix-title', question: 'What changes on your site for USD 600?', shots: [1, 2] },
  { id: 'rebuild-title', question: 'What if the site cannot be repaired?', shots: [3, 4] },
]

// Every screenshot on the page, in reading order, for the full-size viewer.
const pictures = [
  { src: 'proof/report-before.webp', width: 955, height: 607, alt: 'PageSpeed Insights mobile report of the practice company site, performance 78', caption: 'A phone speed reading from PageSpeed Insights: the practice site before its fix.' },
  { src: 'gallery/samplefix-before-phone.webp', width: 780, height: 1688, alt: 'The practice home page on a phone before the fix, with no enquiry button', caption: 'Before' },
  { src: 'gallery/samplefix-after-phone.webp', width: 780, height: 1688, alt: 'The same page after the fix, with a Free Consultation button', caption: 'After' },
  { src: 'gallery/blog-home-desktop.webp', width: 1280, height: 800, alt: 'Home page of the practice travel blog', caption: 'The travel blog.' },
  { src: 'gallery/shop-home-desktop.webp', width: 1280, height: 800, alt: 'Home page of the practice shop', caption: 'The shop.' },
  { src: 'gallery/search-sitemap-desktop.webp', width: 900, height: 620, alt: 'The XML sitemap of my portfolio open in a browser', caption: 'The sitemap of my live portfolio.' },
  { src: 'gallery/search-article-desktop.webp', width: 1120, height: 760, alt: 'An article on my portfolio with a question as its heading', caption: 'An article that answers one question.' },
]

// The sections listed beside the document.
const sections = [...ladder.map((step, position) => [steps[position].id, step.title]), ['days-title', 'The 14 days'], ['search-title', 'Search and AI answers'], ['audience-title', 'Who this is for'], ['faq-title', 'Questions']]

// Screenshots side by side; the two phone screens keep their narrow columns.
function Shots({ indexes, open }) {
  const phones = indexes.every(index => pictures[index].height > pictures[index].width)
  return <div className={indexes.length > 1 ? 'shot-pair' + (phones ? ' shot-pair--phones' : '') : 'shot-stack'}>
    {indexes.map(index => <Figure key={index} picture={pictures[index]} onOpen={() => open(index)} />)}
  </div>
}

// One step: its facts, what it involves and what it looks like.
function Step({ step, position, open }) {
  const { part, more, parts, notes, links } = detail[position]
  const { id, question, shots } = steps[position]
  const facts = [['Price', step.price], ['Time', step.when], ['Done by', 'Evan Exanes'], ['Your part', part]]
  return <Part id={id} title={step.title} question={question}>
    <dl className="step__facts">{facts.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
    <p>{step.body}</p>
    {more.map(text => <p key={text}>{text}</p>)}
    {parts ? <ul className="part__list">{parts.map(item => <li key={item.title}><strong>{item.title}.</strong> {item.body}</li>)}</ul> : null}
    {notes ? <ul className="rows">{notes.map(note => <li key={note}>{note}</li>)}</ul> : null}
    <Shots indexes={shots} open={open} />
    <div className="actions">{links.map(([to, label]) => <Link key={to} className="arrow-link" to={to}>{label}</Link>)}</div>
  </Part>
}

// The prices first, then each step in turn, the second line and who it is all for.
export default function ServicesPage() {
  const search = servicePageForSlug('search-and-ai-answers')
  const { open, viewer } = useViewer(pictures)
  return <>
    <Block>
      <div className="cover">
        <div className="stack">
          <h1>The Website Fix: USD&nbsp;600, finished in 14 days</h1>
          <p className="cover-note">I repair slow loading, broken phone layouts, search basics and your enquiry path on a copy first, then show you the readings.</p>
          <div className="actions">
            <Link className="button button--primary" to="/contact">Request a free site check</Link>
            <Link className="button button--secondary" to="/sample-fix">Read the Sample Fix first</Link>
          </div>
        </div>
        <dl className="report__facts">{ladder.map(step => <div key={step.title}><dt>{step.title}</dt><dd><strong>{step.price}</strong>. {step.when}</dd></div>)}</dl>
      </div>
    </Block>

    <Report sections={sections}>
      {ladder.map((step, position) => <Step key={step.title} step={step} position={position} open={open} />)}

      <Part id="days-title" title="The 14 days of a Fix">
        <Table className="table--pair" label="What happens, and when" head={['When', 'What happens']} rows={schedule} />
      </Part>

      <Part id="search-title" title={search.name} question="Can people and AI tools find you?">
        <p>{search.lead}</p>
        <p>It is for a business whose site works but is hard to find, or is described wrongly when someone asks a search engine or an AI tool about it. I check what crawlers can open, the titles and descriptions, the structured data and the text your server sends, and I keep a dated record of what AI answers say.</p>
        <p><strong>{search.card.price}.</strong> {search.card.body}</p>
        <Shots indexes={[5, 6]} open={open} />
        <Link className="arrow-link" to={servicePath(search.slug)}>What the search work covers</Link>
      </Part>

      <Part id="audience-title" title="Who this is for" question="Is this your kind of site?">
        <p>When few visitors write to you, finding out why is one more job on your list. Send me your name, email and website address, and within 2 working days I email your speed and search readings and say whether the Fix fits.</p>
        <ul className="part__list">{fit.map(item => <li key={item.text}>{item.text}</li>)}</ul>
        <p><strong>Not covered:</strong> product catalogue shops, full redesigns and monthly upkeep.</p>
      </Part>

      <div className="part"><Faq items={faqs['/services']} title="Questions about price and timing" /></div>
    </Report>
    <FinalCta />
    {viewer}
  </>
}
