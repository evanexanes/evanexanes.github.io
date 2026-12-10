/*
Program name : HomePage.jsx
Description  : Home: hero, figures, selected work, habits, FAQ and closing.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Add page sections                 EPPE
2026-12-10    Add the Work with me section      EPPE
*/

import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import FigureStrip from '../components/FigureStrip'
import ProjectCard from '../components/ProjectCard'
import Faq from '../components/Faq'
import FinalCta from '../components/FinalCta'
import WorkWithMe from '../components/WorkWithMe'
import { projects } from '../data/projects'
import { steps, jobLine } from '../data/facts'
import { faqs } from '../data/faqs'

// Featured cards open the same details dialog as the Work page.
const featured = projects.filter(project => project.featured)

// Proof first for a reader who already knows my name.
export default function HomePage({ onOpenProject = () => {} }) {
  return <>
    <Hero />
    <FigureStrip />

    <section className="band" aria-labelledby="home-work-title">
      <div className="band__head">
        <h2 id="home-work-title">Work you can check</h2>
        <Link to="/work">See all work</Link>
      </div>
      <div className="project-grid">
        {featured.map(project => <ProjectCard key={project.slug} {...project}>
          <button type="button" onClick={() => onOpenProject(project.slug)}>Details</button>
        </ProjectCard>)}
      </div>
    </section>

    <section className="band" aria-labelledby="home-steps-title">
      <h2 id="home-steps-title">How I work</h2>
      <ol className="steps">
        {steps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.body}</p></li>)}
      </ol>
      <div className="cta-band"><Link className="button button--primary" to="/contact">Contact me</Link></div>
    </section>

    <section className="band" aria-labelledby="home-about-title">
      <h2 id="home-about-title">About me</h2>
      <p>I study BSIT at Asia Pacific College in Manila. Work: {jobLine}.</p>
      <p><Link to="/about">More about me</Link></p>
    </section>

    <WorkWithMe />

    <Faq items={faqs['/']} />
    <FinalCta />
  </>
}
