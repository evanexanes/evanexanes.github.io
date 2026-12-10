/*
Program name : facts.js
Description  : Hold the figure strip and the frequently asked questions.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

// Each figure is counted from this site's own data or records.
export const figures = [
  { value: '5', label: 'websites built on my own', meaning: 'Practice and personal sites, each with its code on GitHub.', to: '/work' },
  { value: '4', label: 'school projects', meaning: 'Python, Java and web coursework, each linked to its code or live page.', to: '/work' },
  { value: '2029', label: 'BSIT graduation year', meaning: 'Bachelor of Science in Information Technology at Asia Pacific College.', to: '/about' },
]

// The work history line, used word for word on every page.
export const jobLine = 'Junior Web & Digital Support (remote) for a Swiss web agency, since April 2026'

// Three working habits, in the order they happen.
export const steps = [
  { title: 'Back up first', body: 'I build every change on a copy, never on the live page, so it can be undone.' },
  { title: 'Measure', body: 'I record speed and search readings before and after, with public tools anyone can re-run.' },
  { title: 'Write it down', body: 'Each change gets a short written note, so the next person knows what changed and why.' },
]

// Questions recruiters and peers ask first, answered from facts on this site.
export const homeFaq = [
  { q: 'Are you a student or working?', a: 'Both. I study BSIT at Asia Pacific College (class of 2029) and work evenings as ' + jobLine.charAt(0).toLowerCase() + jobLine.slice(1) + '.' },
  { q: 'What do you build with?', a: 'At work: WordPress, Elementor, ACF, JetEngine, HTML, CSS and Wix. This site: React, Vite, Tailwind CSS, Sass and CSS Modules.' },
  { q: 'Where can I read your code?', a: 'Every project card links to its code, and my public repositories are listed on GitHub under evanexanes.' },
  { q: 'Did you build the school projects alone?', a: 'MotoPulse and NCTN Bank were two-person projects with a classmate. Each card says so.' },
  { q: 'Which time zone are you in?', a: 'Manila time, UTC+8, with no daylight saving.' },
]
