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
2026-12-11    Show faults as picture cards      EPPE
2026-12-11    Show outcomes as a scope sheet    EPPE
2026-12-11    Drop the repeated report images   EPPE
2026-12-11    Add a picture to each step        EPPE
2026-12-11    Show proof as a two-tool sheet    EPPE
2026-12-11    Show proof as report pages        EPPE
2026-12-11    Shorten the figure strip          EPPE
2026-12-11    Redesign work and audience        EPPE
2026-12-12    Match About to the reference      EPPE
2026-12-12    Link cards to case studies        EPPE
2026-12-12    Use the cut-out portrait card     EPPE
2026-12-12    Use typographic apostrophes       EPPE
2026-12-12    Link by study address             EPPE
2026-12-12    Add two request bands             EPPE
2026-12-13    Move request into its section     EPPE
*/

import { Link } from 'react-router-dom'
import Block from '../components/Block'
import CtaStrip from '../components/CtaStrip'
import Hero from '../components/Hero'
import Faults from '../components/Faults'
import Outcomes from '../components/Outcomes'
import Steps from '../components/Steps'
import Proof from '../components/Proof'
import FigureStrip from '../components/FigureStrip'
import ProjectCard from '../components/ProjectCard'
import Audience from '../components/Audience'
import PostCards from '../components/PostCards'
import FinalCta from '../components/FinalCta'
import { projects } from '../data/projects'
import { caseStudyPath } from '../data/caseStudies'
import { assetUrl } from '../utils/assetUrl'

// Featured cards link to their case study pages.
const featured = projects.filter(project => project.featured)

// Offer first, then the problem, the steps, the proof and the questions.
export default function HomePage() {
  return <>
    <Hero />
    <div className="wrap"><FigureStrip linked /></div>

    <Block white labelledBy="faults-title">
      <Faults />
    </Block>

    <Block labelledBy="outcome-title">
      <Outcomes />
    </Block>

    <Block white labelledBy="steps-title">
      <Steps />
      <CtaStrip />
    </Block>

    <Block labelledBy="proof-title">
      <Proof />
      <CtaStrip />
    </Block>

    <Block white labelledBy="home-work-title">
      <div className="home-work">
        <h2 id="home-work-title">Work you can check</h2>
        <div className="project-grid">
          {featured.map(project => <ProjectCard key={project.slug} {...project} story={project.card}>
            <Link className="link-button" aria-describedby={'story-' + project.slug} to={caseStudyPath(project.slug)}>Read the case study</Link>
          </ProjectCard>)}
        </div>
        <Link className="arrow-link home-work__all" to="/work">See all work</Link>
      </div>
    </Block>

    <Block labelledBy="audience-title">
      <Audience />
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
      <div className="split home-about">
        <div className="stack">
          <p className="kicker">About</p>
          <h2 id="home-about-title">I fix it on a copy first, not on your live site</h2>
          <p>I’m Evan Exanes, a web developer and SEO specialist in Metro Manila, studying IT at Asia Pacific College while working evenings in junior web support. You deal with me directly, and every login stays yours.</p>
          <Link className="arrow-link" to="/about">More about my background</Link>
        </div>
        <div className="portrait-card"><img src={assetUrl('portrait/evan-exanes-cutout.webp')} alt="Evan Exanes in a dark jacket and white shirt" width="720" height="900" loading="lazy" /></div>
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
