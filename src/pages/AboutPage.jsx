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
2026-12-10    Use the reference About layout    EPPE
2026-12-10    Match the reference order         EPPE
2026-12-10    Use the repository panel          EPPE
2026-12-10    Add the Education section         EPPE
2026-12-12    Use typographic apostrophes       EPPE
2026-12-13    Correct the checks and badges     EPPE
2026-12-13    Link schools, remove the tag      EPPE
2026-12-13    Add my habit and second brain     EPPE
2026-12-13    Lead with checkable numbers       EPPE
2026-12-13    Use the clean white portrait     EPPE
*/

import { Link } from 'react-router-dom'
import Block from '../components/Block'
import SkillList from '../components/SkillList'
import LegacyBadge from '../components/LegacyBadge'
import RepoPanel from '../components/RepoPanel'
import FinalCta from '../components/FinalCta'
import Icon from '../components/Icon'
import FigureStrip from '../components/FigureStrip'
import CertificateList from '../components/CertificateList'
import { certificates } from '../data/certificates'
import { skills } from '../data/skills'
import { jobLine, steps } from '../data/facts'
import { assetUrl } from '../utils/assetUrl'

// Icon, label and answer for the at-a-glance list.
const glance = [
  ['title', 'Title', 'Web developer and SEO specialist'],
  ['focus', 'Focus', 'Website fixes and search basics for small service businesses'],
  ['work', 'Work', jobLine],
  ['course', 'Course', 'BSIT, Asia Pacific College, class of 2029'],
  ['school', 'Senior high', 'Monlimar Development Academy, ICT track'],
  ['place', 'Based in', 'Metro Manila, Philippines'],
  ['time', 'Time zone', 'Manila, UTC+8'],
  ['stack', 'Platforms', 'WordPress, Elementor, Wix, HTML and CSS'],
  ['award', 'Certificates', <a href="#certificates">{certificates.length} certificates</a>],
]

// What a client can expect, each line already promised on Services.
const habits = [
  ['page', 'In writing first', 'The scope is agreed in writing before you pay anything.'],
  ['copy', 'A copy before your live site', steps[0].body],
  ['gauge', 'Measured before and after', steps[1].body],
  ['person', 'You deal with me directly', 'There is no account manager between us, and every login stays yours.'],
]

// A heading on the left and the story on the right.
function Story({ label, title, id, children }) {
  return <section className="story" aria-labelledby={id}>
    <div className="wrap story__inner">
      <div><p className="kicker">{label}</p><h2 id={id}>{title}</h2></div>
      <div className="story__text">{children}</div>
    </div>
  </section>
}

// Introduction, story, facts, proof, then how working together goes.
export default function AboutPage() {
  return <>
    <Block>
      <div className="intro intro--about">
        <div className="stack">
          <p className="kicker">About Evan Exanes</p>
          <h1>You can check every number I give you</h1>
          <p className="lead">I’m Evan Exanes, a web developer and SEO specialist in Metro Manila. I fix slow, fragile WordPress, Wix and template websites, and nothing goes live until you approve it.</p>
          <div className="actions"><Link className="button button--primary" to="/contact">Request a free site check</Link></div>
        </div>
        <div className="portrait-card"><img src={assetUrl('portrait/evan-exanes-about.webp')} alt="Evan Exanes in a dark jacket and white shirt" width="720" height="871" fetchPriority="high" /></div>
      </div>
      <FigureStrip plain />
    </Block>

    <div className="stories">
      <Story label="Evan’s background" id="habit-title" title="The habit I work by: change a copy first">
        <p>I study Information Technology at Asia Pacific College, and I learn web work by building practice sites that I can break and repair without touching a real business.</p>
        <p>On a practice site I copy the site, change the copy, and measure it before and after. My company practice site went from 71 to 81 on Lighthouse mobile performance with the speed fix alone.</p>
        <p>I follow the same order on your site: a copy first, the readings next, and nothing goes live until you approve it.</p>
      </Story>
      <Story label="Evan’s work" id="work-title" title="Evening web support for a Swiss agency">
        <p>{jobLine}. I work mostly in WordPress, Elementor and Wix, and I check every change on a copy before it touches a live page.</p>
        <p>When I look at your website, I read what any visitor can see, so there are no logins to share for the first check.</p>
      </Story>
      <Story label="Evan’s studies" id="studies-title" title="Education">
        <div>
          <LegacyBadge />
          <div className="school">
            <img className="school__logo" src={assetUrl('education/logo-mda.webp')} alt="" width="256" height="256" loading="lazy" />
            <div className="school__text">
              <h3><a href="https://www.facebook.com/Monlimar">Monlimar Development Academy</a></h3>
              <p>Senior High School, Information and Communications Technology (ICT) track</p>
              <p className="school__years">2023 to 2025</p>
            </div>
          </div>
        </div>
      </Story>
      <Story label="Evan’s first code" id="code-title" title="MotoPulse taught me data structures">
        <p>MotoPulse was a two-person first-year project. Its get_tasks_by_priority function orders overdue motorcycle maintenance with Python’s heapq priority queue.</p>
        <p><a href="https://github.com/evanexanes/motopulse">Read the MotoPulse code</a></p>
      </Story>
      <Story label="Evan’s process" id="ai-title" title="How I build with AI agents">
        <p>I use Claude, ChatGPT and Gemini to plan, write and test much of my code and to draft page text. I make the project decisions, including the design direction.</p>
        <p>My projects live in a vault of linked notes. An agent reads the project’s overview before it starts and leaves a handoff note when it stops, so nothing depends on what a chat remembers.</p>
        <p><Link to="/work/second-brain">See my second brain</Link></p>
        <p>Automated tests run before every deploy, so a broken change is stopped before it goes live. I also check the HTML and CSS with the W3C checker.</p>
        <p className="story__tools">Claude, ChatGPT, Gemini, Git, GitHub, Vercel</p>
      </Story>
      <section className="story" aria-labelledby="skills-title">
        <div className="wrap stack"><p className="kicker">Evan’s toolkit</p><h2 id="skills-title">Tools I use</h2><SkillList groups={skills} /></div>
      </section>
      <RepoPanel />
    </div>

    <Block labelledBy="glance-title"><div className="stack">
      <h2 id="glance-title">Evan at a glance</h2>
      <table className="glance">
        <caption className="sr-only">At a glance</caption>
        <tbody>
          {glance.map(([icon, label, value]) => <tr key={label}><th scope="row"><Icon name={icon} />{label}</th><td>{value}</td></tr>)}
        </tbody>
      </table>
    </div></Block>

    <Block id="certificates" labelledBy="certificates-title"><div className="stack">
      <div className="story__inner">
        <div><p className="kicker">Evan’s certificates</p><h2 id="certificates-title">Certificates and badges</h2></div>
        <p>I hold {certificates.length} course and training certificates, each with its PDF. {certificates.filter(certificate => certificate.verifyUrl).length} of them have a verification link, including the two Credly badges at the top.</p>
      </div>
      <CertificateList />
    </div></Block>

    <Block white labelledBy="habits-title">
      <div className="working">
        <div><p className="kicker">How Evan works with clients</p><h2 id="habits-title">What working with me looks like</h2></div>
        <ul className="working__grid">
          {habits.map(([icon, title, text]) => <li key={title}><Icon name={icon} /><div><h3>{title}</h3><p>{text}</p></div></li>)}
        </ul>
      </div>
    </Block>

    <FinalCta />
  </>
}
