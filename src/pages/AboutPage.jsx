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
2026-12-10    Remove the questions block        EPPE
2026-12-10    Redesign the whole About page     EPPE
*/

import { Link } from 'react-router-dom'
import Block from '../components/Block'
import SkillList from '../components/SkillList'
import LegacyBadge from '../components/LegacyBadge'
import RepoList from '../components/RepoList'
import FinalCta from '../components/FinalCta'
import Contents from '../components/Contents'
import CertificateList from '../components/CertificateList'
import { certificates } from '../data/certificates'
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
const sections = [['glance-title', 'At a glance'], ['story-title', 'My path'], ['habits-title', 'How I work'], ['skills-title', 'Tools I use'], ['certificates-title', 'Certificates'], ['repos-title', 'Repositories']]

// My face and the promise first, then the facts that back it.
export default function AboutPage() {
  return <>
    <Block white>
      <div className="intro">
        <img className="portrait" src={assetUrl('portrait/evan-exanes-720.webp')} alt="Evan Exanes in a dark jacket and white shirt" width="720" height="900" fetchPriority="high" />
        <div className="stack">
          <h1>I fix it on a copy first</h1>
          <p className="lead">I'm Evan Exanes, a web developer and SEO specialist in Metro Manila. I fix slow, fragile WordPress, Wix and template websites, and nothing goes live until you approve it.</p>
          <div className="actions">
            <Link className="button button--primary" to="/contact">Contact me</Link>
            <Link className="button button--secondary" to="/work">See my work</Link>
          </div>
        </div>
      </div>
    </Block>

    <div className="with-contents">
      <Contents items={sections} />
      <div className="with-contents__body">
        <Block labelledBy="glance-title"><div className="stack">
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

        <Block white labelledBy="story-title"><div className="stack">
          <h2 id="story-title">My path so far</h2>
          <ol className="path">
            <li>
              <p className="path__when">Senior high</p>
              <div><h3>ICT track at Monlimar Development Academy</h3><p>Where the IT route started, before BSIT at Asia Pacific College (class of 2029).</p></div>
            </li>
            <li>
              <p className="path__when">First year of BSIT</p>
              <div><h3>First code before websites</h3><p>I learned data structures through MotoPulse, a two-person project. Its get_tasks_by_priority function orders overdue motorcycle maintenance with Python's heapq priority queue.</p><p><a href="https://github.com/evanexanes/motopulse">Read the MotoPulse code</a></p></div>
            </li>
            <li>
              <p className="path__when">Since April 2026</p>
              <div><h3>Evening web support</h3><p>{jobLine}. I work mostly in WordPress, Elementor and Wix, and I check every change on a copy before it touches a live page.</p></div>
            </li>
          </ol>
        </div></Block>

        <Block labelledBy="habits-title"><div className="stack">
          <h2 id="habits-title">How I work</h2>
          <ul className="habits">{steps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.body}</p></li>)}</ul>
        </div></Block>

        <Block white labelledBy="skills-title"><div className="stack">
          <h2 id="skills-title">Tools I use</h2>
          <SkillList groups={skills} />
        </div></Block>

        <Block id="certificates" labelledBy="certificates-title"><div className="stack">
          <h2 id="certificates-title">{certificates.length} certificates</h2>
          <CertificateList />
        </div></Block>

        <Block white labelledBy="repos-title"><div className="stack">
          <h2 id="repos-title">Public repositories</h2>
          <p>The list comes live from GitHub, so it is always current.</p>
          <RepoList />
        </div></Block>
      </div>
    </div>
    <FinalCta />
  </>
}
