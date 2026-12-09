/*
Program name : aboutCopy.js
Description  : Approved verbatim copy for every section of the About page.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-06

History
Date          Description                       Programmer name
2026-12-06    Initial Implementation            EPPE
2026-12-06    Use public repo lines 164-179     EPPE
2026-12-07    Squash for launch                 EPPE
2026-12-09    Wire About workspace visual       EPPE
2026-12-10    Footer moved to siteCopy          EPPE
2026-12-10    Redesign 2: rebuild About         EPPE
*/

/* Dedented lines 164 to 179 of MotoPulse_UX.py in the public motopulse repository (get_tasks_by_priority). */
const MOTOPULSE_SNIPPET = `def get_tasks_by_priority(self) -> List[Tuple[int, MaintenanceTask]]:
    """Return (urgency, task) pairs, most urgent first.

    Scores are negated so the min-heap pops the highest first. Ties go to the smaller task_id.
    """
    task_heap = []
    for task in self.pending_tasks:
        urgency = task.calculate_urgency(self.current_mileage)
        heapq.heappush(task_heap, (-urgency, task.task_id, task))

    urgent_tasks = []
    while task_heap:
        neg_urgency, _, task = heapq.heappop(task_heap)
        urgent_tasks.append((-neg_urgency, task))
    return urgent_tasks`;

/* Structured section copy drawn verbatim from src/site/06-about-deck.txt. */
export const aboutCopy = {
  meta: {
    title: 'About Evan Exanes | Web Developer and SEO Specialist',
    description:
      'Meet Evan Exanes, a web developer and SEO specialist in Metro Manila fixing WordPress, Wix and template sites on a working copy first.',
  },
  hero: {
    h1: 'I fix it on a copy first, and nothing goes live until you approve it',
    body: "I'm Evan Exanes, a web developer and SEO specialist in Metro Manila fixing slow, fragile WordPress, Wix and template websites for small service businesses in the US, UK, Australia and Europe. You deal with me directly from the free site check to handover, with written progress notes and every login kept in your name.",
    stripPrefix: 'Check the Website Fix scope on ',
    stripServicesLabel: 'Services',
    stripServicesHref: '/services.html',
    stripMid1: ', read the ',
    stripSampleLabel: 'Sample Fix',
    stripSampleHref: '/sample-fix.html',
    stripMid2: ', or browse ',
    stripWorkLabel: 'my work',
    stripWorkHref: '/work.html',
    stripSuffix: '.',
    portrait: {
      src: 'assets/evan-exanes-portrait-720.webp',
      alt: 'Portrait of Evan Exanes',
      width: 720,
      height: 900,
    },
  },
  story: {
    h2: 'Where I work from and how I learned',
    lead: 'Three parts explain who handles your website and how I learned to build and test safely.',
    ch1Title: 'Evening web support for Switzerland',
    ch1Body:
      'Evenings, I work in junior web and digital support for a company in Switzerland, mostly in WordPress, Elementor and Wix. Working across time zones taught me to keep written updates plain and verify changes on copies before anything touches a live page.',
    ch2Title: 'Formal study in Manila',
    ch2Body:
      'I study Bachelor of Science in Information Technology (BSIT) at Asia Pacific College in Metro Manila, graduating in 2029, after completing Senior High School on the ICT track at Monlimar Development Academy.',
    schools: [
      {
        slug: 'apc',
        name: 'Asia Pacific College',
        detail: 'Bachelor of Science in Information Technology (BSIT), graduating 2029.',
        logo: 'assets/logo-apc.webp',
        alt: 'Asia Pacific College logo',
      },
      {
        slug: 'mda',
        name: 'Monlimar Development Academy',
        detail: 'Senior High School, Information and Communications Technology (ICT) track.',
        logo: 'assets/logo-mda.webp',
        alt: 'Monlimar Development Academy logo',
      },
    ],
    ch3Title: 'First code before client sites',
    ch3Body:
      "Before building client pages, I learned data structures through MotoPulse, a two-person first-year project at Asia Pacific College. In MotoPulse_UX.py (lines 164 to 179), get_tasks_by_priority orders overdue motorcycle maintenance with Python's heapq priority queue.",
    codeLinkLabel: 'Read the MotoPulse case study',
    codeHref: '/09-case-study-motopulse.html',
    codeCaption: 'MotoPulse_UX.py, lines 164 to 179 (get_tasks_by_priority)',
    regionAriaLabel: 'First-year Python code excerpt',
    snippet: MOTOPULSE_SNIPPET,
  },
  glance: {
    h2: 'At a glance',
    rows: [
      {
        slug: 'location',
        label: 'Location',
        value: 'Metro Manila, Philippines',
        detail: 'Working with small service businesses in the US, UK, Australia and Europe.',
      },
      {
        slug: 'hours',
        label: 'Working hours',
        value: '07:00 to 09:00 and 16:00 to 19:00 Manila time',
        detail: 'Overlaps US evenings, Australian mornings, and UK and European mornings.',
      },
      {
        slug: 'role',
        label: 'Current role',
        value: 'Web developer and SEO specialist',
        detail: 'Evenings in junior web and digital support for a Swiss company.',
      },
      {
        slug: 'records',
        label: 'Education and records',
        value: 'BSIT at Asia Pacific College (2029)',
        detail: "33 certificates and this site's public code on GitHub.",
      },
    ],
    toolsHeading: 'Tools I use',
    tools: [
      { slug: 'build-daily', title: 'Build daily', text: 'WordPress, Elementor, ACF, JetEngine, HTML, CSS, Wix' },
      {
        slug: 'search',
        title: 'Search',
        text: 'On-page SEO, Technical SEO, JSON-LD schema, Redirects, Google Search Console, Google Analytics 4, PageSpeed Insights',
      },
      { slug: 'this-site', title: 'This site', text: 'Astro, React, Tailwind CSS, Git' },
      { slug: 'learning', title: 'Still learning', text: 'Python, Java, SQL' },
    ],
  },
  certificates: {
    h2: 'Education and 33 certificates',
    lead: 'Formal computing study alongside 33 downloadable certificate PDFs you can inspect whenever you want.',
    topicsAriaLabel: 'Certificates by subject',
    certsSummary: '33 certificates with downloadable PDFs',
  },
  working: {
    h2: 'How I work: backup first, measure, write it down',
    lead: 'Three habits keep your live site safe and let you verify the result yourself.',
    imageSrc: 'assets/shots/about-workspace.webp',
    imageAlt:
      'Tidy wooden desk workspace with an open laptop, denim-blue notebook, pen and ceramic mug in natural window light',
    imageWidth: 1200,
    imageHeight: 900,
    steps: [
      {
        slug: 'backup',
        num: '01',
        title: 'Backup and working copy first',
        body: 'Before touching anything live, I take a full backup and build every change on a separate working copy. You approve it before launch, and every login stays yours.',
      },
      {
        slug: 'measure',
        num: '02',
        title: 'Measure before and after',
        body: 'I log PageSpeed Insights and Rich Results readings before starting and again at handover, so you can re-run the checks yourself. Technical work only, with no link schemes.',
      },
      {
        slug: 'written',
        num: '03',
        title: 'Write it down in plain English',
        body: 'You receive written progress notes at each milestone and clear handover documentation during working hours (07:00 to 09:00 and 16:00 to 19:00 Manila time).',
      },
    ],
  },
  faq: {
    h2: 'Questions about working with me',
    items: [
      {
        slug: 'degree-role',
        q: 'Why do you show your degree year and evening role openly?',
        a: 'Because owners should know exactly who touches their website. Showing my degree timeline, Swiss evening support work and public site repository lets you inspect the facts rather than guess from vague claims.',
      },
      {
        slug: 'no-outsourcing',
        q: 'Do you pass any of the work to another developer or agency?',
        a: 'No. I do the work myself and pass none of it on. You message me directly, read my Day 7 written note and approve the working copy yourself.',
      },
      {
        slug: 'time-zones',
        q: 'How do replies work across time zones from Manila?',
        a: 'Work stays asynchronous in writing so nobody waits on schedules, paired with working hours from 07:00 to 09:00 and 16:00 to 19:00 Manila time. Free site check requests get emailed readings within 2 working days.',
      },
      {
        slug: 'no-lock-in',
        q: 'Am I tied into you after the Fix finishes?',
        a: 'No. There is no monthly retainer, and every domain login, hosting account, pre-work backup and edited file stays in your name from day 1.',
      },
    ],
  },
};
