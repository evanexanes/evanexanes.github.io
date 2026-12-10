/*
Program name : HomePage.jsx
Description  : Home: offer, problem, steps, proof, work, blog and FAQ.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add page sections                 EPPE
2026-12-10    Add the Work with me section      EPPE
2026-12-10    Follow the reference layout       EPPE
2026-12-10    Keep only pictures that prove it  EPPE
2026-12-10    Replace the FAQ with promises     EPPE
2026-12-10    Add pictures and icons            EPPE
*/

import { Link } from 'react-router-dom'
import Block from '../components/Block'
import Hero from '../components/Hero'
import Icon from '../components/Icon'
import FigureStrip from '../components/FigureStrip'
import ProjectCard from '../components/ProjectCard'
import PostCards from '../components/PostCards'
import SampleFixCard from '../components/SampleFixCard'
import FinalCta from '../components/FinalCta'
import { projects } from '../data/projects'
import { ladder, faults, outcomes, readings, audience } from '../data/site'
import { assetUrl } from '../utils/assetUrl'

// Featured cards open the same details dialog as the Work page.
const featured = projects.filter(project => project.featured)

// One icon per outcome and per audience card, in list order.
const outcomeIcons = ['gauge', 'phone', 'search', 'chart', 'shield']
const audienceIcons = ['work', 'page', 'person', 'cross']

// Offer first, then the problem, the steps, the proof and the questions.
export default function HomePage({ onOpenProject = () => {} }) {
  return <>
    <Hero />
    <div className="wrap"><FigureStrip /></div>

    <Block white labelledBy="faults-title">
      <div className="split">
        <div className="panel">
          <p className="kicker">Where small sites lose enquiries</p>
          <h2 id="faults-title">Three faults that can cost you enquiries</h2>
          <p>I found all three on a practice company site I built, and measured them before fixing it.</p>
          <p className="note">From the inside, all three look like a quiet inbox.</p>
          <img className="shot" src={assetUrl(faults[0].image)} alt={faults[0].alt} width="720" height="440" loading="lazy" />
        </div>
        <ul className="cards">
          {faults.map(fault => <li className="card" key={fault.title}>
            <div><h3>{fault.title}</h3><p>{fault.body}</p></div>
          </li>)}
        </ul>
      </div>
    </Block>

    <Block labelledBy="outcome-title">
      <div className="split">
        <div className="stack">
          <p className="kicker">What you get</p>
          <h2 id="outcome-title">What the Website Fix gets you</h2>
          <p>One fixed job on the site you already have. Every item is agreed in writing before you pay.</p>
          <div className="proof-pair">
            <figure>
              <img src={assetUrl('gallery/samplefix-before-phone.webp')} alt="Practice company home page on a phone before the fix, with no enquiry button" width="780" height="1688" loading="lazy" />
              <figcaption>Before: no way to enquire</figcaption>
            </figure>
            <figure>
              <img src={assetUrl('gallery/samplefix-after-phone.webp')} alt="The same page after the fix, with a Free Consultation button" width="780" height="1688" loading="lazy" />
              <figcaption>After: an enquiry button</figcaption>
            </figure>
          </div>
        </div>
        <div className="stack">
          <ul className="icon-rows">{outcomes.map((item, index) => <li key={item}><Icon name={outcomeIcons[index]} /><p>{item}</p></li>)}</ul>
          <p className="note">I do not promise rankings or a set number of leads.</p>
        </div>
      </div>
    </Block>

    <Block white labelledBy="steps-title">
      <div className="split">
        <div className="stack">
          <p className="kicker">How the work runs</p>
          <h2 id="steps-title">Each step priced, and you can stop after the free check</h2>
          <Link className="arrow-link" to="/services">See what each step includes</Link>
        </div>
        <div className="stack">
          <ol className="timeline">
            {ladder.map(step => <li key={step.title}><h3>{step.title}</h3><p className="price">{step.price}</p><small>{step.when}</small><p>{step.body}</p></li>)}
          </ol>
          <div className="actions"><Link className="button button--primary" to="/contact">Request a free site check</Link></div>
        </div>
      </div>
    </Block>

    <Block labelledBy="proof-title">
      <div className="split">
        <div className="stack">
          <p className="kicker">Proof you can check</p>
          <h2 id="proof-title">Before and after, measured the same day</h2>
          <p>Same practice site, same tests, 4 December 2026. Not everything improved, and the Sample Fix shows what did not.</p>
          <Link className="arrow-link" to="/sample-fix">Read the whole Sample Fix</Link>
        </div>
        <SampleFixCard />
      </div>
      <div className="reports">
        <figure>
          <img src={assetUrl('proof/report-before.webp')} alt="PageSpeed Insights mobile report before the fix: performance 78, main content after 5.3 seconds" width="955" height="607" loading="lazy" />
          <figcaption>Before: performance 78</figcaption>
        </figure>
        <figure>
          <img src={assetUrl('proof/report-after.webp')} alt="PageSpeed Insights mobile report after the fix: performance 85, main content after 4.0 seconds" width="955" height="607" loading="lazy" />
          <figcaption>After: performance 85</figcaption>
        </figure>
      </div>
      <ul className="readings">
        {readings.map(item => <li key={item.label}><strong>{item.before} → {item.after}</strong><span>{item.label}</span></li>)}
      </ul>
      <p className="note">PageSpeed Insights, one run each; single runs vary.</p>
    </Block>

    <Block white labelledBy="home-work-title">
      <div className="stack">
        <div className="band__head">
          <h2 id="home-work-title">Work you can check</h2>
          <Link className="arrow-link" to="/work">See all work</Link>
        </div>
        <div className="project-grid">
          {featured.map(project => <ProjectCard key={project.slug} {...project}>
            <button type="button" onClick={() => onOpenProject(project.slug)}>Details</button>
          </ProjectCard>)}
        </div>
      </div>
    </Block>

    <Block labelledBy="audience-title">
      <div className="stack">
        <p className="kicker">Who this is for</p>
        <h2 id="audience-title">Owners whose website brings visitors but few enquiries</h2>
        <ul className="cards cards--4">
          {audience.map((item, index) => <li className="card" key={item.title}><div><Icon name={audienceIcons[index]} /><h3>{item.title}</h3><p>{item.body}</p></div></li>)}
        </ul>
      </div>
    </Block>

    <Block white labelledBy="home-blog-title">
      <div className="stack">
        <div className="band__head">
          <h2 id="home-blog-title">Questions small businesses ask</h2>
          <Link className="arrow-link" to="/blog">See all articles</Link>
        </div>
        <PostCards />
      </div>
    </Block>

    <Block labelledBy="home-about-title">
      <div className="split">
        <div className="stack">
          <p className="kicker">About</p>
          <h2 id="home-about-title">I fix it on a copy first, not on your live site</h2>
          <p>I'm Evan Exanes, a web developer and SEO specialist in Metro Manila, studying IT at Asia Pacific College while working evenings in junior web support. You deal with me directly, and every login stays yours.</p>
          <Link className="arrow-link" to="/about">More about my background</Link>
        </div>
        <img className="portrait" src={assetUrl('portrait/evan-exanes-720.webp')} alt="Evan Exanes in a dark jacket and white shirt" width="720" height="900" loading="lazy" />
      </div>
    </Block>

    <Block white labelledBy="reassure-title">
      <div className="split">
        <div className="stack">
          <h2 id="reassure-title">Before you start</h2>
          <Link className="arrow-link" to="/services#faq-title">Read all the questions</Link>
        </div>
        <ul className="ticks">
          <li>Nothing is edited on your live site until you approve the copy.</li>
          <li>USD 300 when we agree the scope, USD 300 at handover.</li>
          <li>If something in the scope is not done by the agreed day, you do not pay the second half.</li>
        </ul>
      </div>
    </Block>
    <FinalCta />
  </>
}
