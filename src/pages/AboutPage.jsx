/*
Program name : AboutPage.jsx
Description  : About: belief, facts table, story, skills, badge and repos.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add page sections                 EPPE
2026-12-10    Add certificates and habits       EPPE
2026-12-10    Follow the reference layout       EPPE
2026-12-10    Add the section list              EPPE
2026-12-10    Show my portrait                  EPPE
*/

import { Link } from 'react-router-dom'
import Block from '../components/Block'
import FigureStrip from '../components/FigureStrip'
import SkillList from '../components/SkillList'
import LegacyBadge from '../components/LegacyBadge'
import RepoList from '../components/RepoList'
import FinalCta from '../components/FinalCta'
import Contents from '../components/Contents'
import Faq from '../components/Faq'
import CertificateList from '../components/CertificateList'
import { certificates } from '../data/certificates'
import { faqs } from '../data/faqs'
import { skills } from '../data/skills'
import { jobLine, steps } from '../data/facts'
import { assetUrl } from '../utils/assetUrl'

// Rows for the at-a-glance table.
const glance = [
  ['Course', 'BSIT, Asia Pacific College, class of 2029'],
  ['Senior high', 'Monlimar Development Academy, ICT track'],
  ['Work', jobLine],
  ['Time zone', 'Manila, UTC+8'],
  ['Certificates', <a href="#certificates">{certificates.length} certificates</a>],
]

// Sections listed beside the page.
const sections = [['glance-title', 'At a glance'], ['story-title', 'How I learned'], ['habits-title', 'How I work'], ['skills-title', 'Tools I use'], ['certificates-title', 'Certificates'], ['repos-title', 'Repositories'], ['faq-title', 'Questions']]

// A belief first, then the facts and the story behind it.
export default function AboutPage() {
  return <>
    <Block>
      <div className="split">
        <div className="stack">
          <p className="kicker">Web developer and SEO specialist, Metro Manila</p>
          <h1>I fix it on a copy first, and nothing goes live until you approve it</h1>
          <p className="lead">I'm Evan Exanes. I fix slow, fragile WordPress, Wix and template websites for small service businesses, and you deal with me directly.</p>
        </div>
        <img className="portrait" src={assetUrl('portrait/evan-exanes-720.webp')} alt="Evan Exanes in a dark jacket and white shirt" width="720" height="900" fetchPriority="high" />
      </div>
      <FigureStrip />
    </Block>

    <div className="with-contents">
      <Contents items={sections} />
      <div className="with-contents__body">
        <Block white labelledBy="glance-title"><div className="stack">
          <h2 id="glance-title">At a glance</h2>
          <div className="table-wrap" role="region" aria-labelledby="glance-title" tabIndex={0}>
            <table>
              <caption className="sr-only">At a glance</caption>
              <tbody>
                {glance.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}
              </tbody>
            </table>
          </div>
          <LegacyBadge />
        </div></Block>

        <Block labelledBy="story-title"><div className="stack">
          <h2 id="story-title">Where I work and how I learned</h2>
          <div className="chapters">
            <article>
              <h3>Evening web support</h3>
              <p>{jobLine}. I work mostly in WordPress, Elementor and Wix, and I check every change on a copy before it touches a live page.</p>
            </article>
            <article>
              <h3>Study in Manila</h3>
              <p>I study Bachelor of Science in Information Technology at Asia Pacific College, graduating in 2029, after Senior High School on the ICT track at Monlimar Development Academy.</p>
            </article>
            <article>
              <h3>First code before websites</h3>
              <p>I learned data structures through MotoPulse, a two-person first-year project. Its get_tasks_by_priority function orders overdue motorcycle maintenance with Python's heapq priority queue.</p>
              <p><a href="https://github.com/evanexanes/motopulse">Read the MotoPulse code</a></p>
            </article>
          </div>
        </div></Block>

        <Block white labelledBy="habits-title"><div className="stack">
          <h2 id="habits-title">How I work</h2>
          <ol className="steps">{steps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.body}</p></li>)}</ol>
        </div></Block>

        <Block labelledBy="skills-title"><div className="stack">
          <h2 id="skills-title">Tools I use</h2>
          <SkillList groups={skills} />
        </div></Block>

        <Block white id="certificates" labelledBy="certificates-title"><div className="stack">
          <h2 id="certificates-title">{certificates.length} certificates</h2>
          <CertificateList />
        </div></Block>

        <Block labelledBy="repos-title"><div className="stack">
          <h2 id="repos-title">Public repositories</h2>
          <p>The list comes live from GitHub, so it is always current. <Link to="/work">See the projects with screenshots</Link>.</p>
          <RepoList />
        </div></Block>

        <Block white><Faq items={faqs['/about']} title="Questions about working with me" /></Block>
      </div>
    </div>
    <FinalCta />
  </>
}
