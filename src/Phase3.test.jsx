/*
Program name : Phase3.test.jsx
Description  : Check the article template, blog filter and case studies.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
2026-12-12    Test the loading placeholder      EPPE
2026-12-12    Test headings on every section    EPPE
2026-12-12    Test first picture priority       EPPE
2026-12-12    Test stripes, cursor, quotes      EPPE
2026-12-12    Test all nine case studies        EPPE
2026-12-12    Check every study outline         EPPE
2026-12-12    Test service pages and steps      EPPE
2026-12-13    Allow the blog pictures folder    EPPE
2026-12-13    Add second brain, group by type   EPPE
2026-12-13    Even article cards and byline     EPPE
*/

import fs from 'node:fs'
import { describe, it, expect } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { PortfolioContent } from './App'
import { ThemeProvider } from './context/ThemeContext'
import { posts, sectionId } from './data/blogPosts'
import { caseStudies, caseStudyPath } from './data/caseStudies'
import { projects } from './data/projects'
import { servicePages, servicePath } from './data/servicePages'
import { ladder } from './data/site'

let where
function Spy() { where = useLocation(); return null }

// Open the whole app at one address and wait for its heading.
async function at(path) {
  const view = render(<ThemeProvider><MemoryRouter initialEntries={[path]}><PortfolioContent /><Spy /></MemoryRouter></ThemeProvider>)
  await screen.findByRole('heading', { level: 1 }, { timeout: 4000 })
  return view
}
const main = () => document.getElementById('main')
const hrefs = () => [...main().querySelectorAll('a')].map(a => a.getAttribute('href'))

describe('blog index', () => {
  it('keeps the chosen topic in the address', async () => {
    await at('/blog')
    await userEvent.click(screen.getByRole('button', { name: 'Technical SEO' }))
    await waitFor(() => expect(where.search).toBe('?topic=technical-seo'))
    expect(screen.getAllByRole('link', { name: 'Read the article' })).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Technical SEO' })).toHaveAttribute('aria-pressed', 'true')
  })
  it('opens already filtered from a shared address', async () => {
    await at('/blog?topic=site-fixes')
    expect(screen.getAllByRole('link', { name: 'Read the article' })).toHaveLength(1)
    expect(main().textContent).toContain(posts.find(post => post.topic === 'Site Fixes').title)
  })
  it('shows every article for an unknown topic', async () => {
    await at('/blog?topic=nope')
    expect(screen.getAllByRole('link', { name: 'Read the article' })).toHaveLength(posts.length)
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'true')
  })
  it('gives every card a picture, a topic and a date, all in the same layout', async () => {
    await at('/blog')
    const cards = [...main().querySelectorAll('li.card')]
    expect(cards).toHaveLength(posts.length)
    expect(new Set(cards.map(card => card.className)).size).toBe(1)
    for (const [index, card] of cards.entries()) {
      expect(within(card).getByRole('img')).toHaveAccessibleName()
      expect(card.textContent).toContain(posts[index].topic)
      expect(card.querySelector('time')).toHaveAttribute('datetime', posts[index].published)
    }
  })
})

describe('article page', () => {
  const post = posts[1]
  it('opens with the back link, topic, question title, dek, author and date', async () => {
    await at('/blog/' + post.slug)
    expect(screen.getByRole('link', { name: 'All articles' })).toHaveAttribute('href', '/blog')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(post.title)
    expect(main().textContent).toContain(post.summary)
    expect(main().textContent).toContain(post.topic)
    expect(main().textContent).toContain('Evan Exanes')
    expect(main().textContent).toContain('Web developer and SEO specialist')
    expect(main().textContent).toContain(post.minutes + ' min read')
    expect(main().querySelector('time')).toHaveAttribute('datetime', post.published)
    expect(main().textContent).toContain('10 December 2026')
  })
  it('shows the featured picture with its alt text', async () => {
    await at('/blog/' + post.slug)
    expect(screen.getByRole('img', { name: post.alt })).toBeInTheDocument()
  })
  it('lists the sections in a contents nav that links to each heading', async () => {
    await at('/blog/' + post.slug)
    const nav = screen.getByRole('navigation', { name: 'On this page' })
    for (const [heading] of post.sections) {
      expect(within(nav).getByRole('link', { name: heading })).toHaveAttribute('href', '#' + sectionId(heading))
      expect(document.getElementById(sectionId(heading))).toHaveTextContent(heading)
    }
  })
  it('points to the service, the author and the other articles', async () => {
    await at('/blog/' + post.slug)
    expect(screen.getByRole('heading', { name: 'How I help with this' })).toBeInTheDocument()
    expect(hrefs()).toContain('/services')
    expect(screen.getByRole('heading', { name: 'About the author' })).toBeInTheDocument()
    expect(hrefs()).toContain('/about')
    const related = screen.getByRole('region', { name: 'Related articles' })
    expect(within(related).getAllByRole('link', { name: 'Read the article' })).toHaveLength(posts.length - 1)
    expect(related.textContent).not.toContain(post.title)
  })
  it('sets the document title, share image and BlogPosting data for this article', async () => {
    await at('/blog/' + post.slug)
    await waitFor(() => expect(document.title).toBe(post.title + ' | Evan Exanes'))
    await waitFor(() => expect(document.querySelector('meta[property="og:image"]')?.getAttribute('content')).toMatch(/^https:\/\/evanexanes\.github\.io\/blog\/.+\.webp$/))
    expect(document.querySelector('meta[property="og:title"]').getAttribute('content')).toBe(post.title + ' | Evan Exanes')
    expect(document.querySelector('meta[name="twitter:card"]').getAttribute('content')).toBe('summary_large_image')
    const data = JSON.parse(document.querySelector('script#ld-page').textContent)
    expect(data['@type']).toBe('BlogPosting')
    expect(data.datePublished).toBe(post.published)
  })
  it('removes the article data again on a fixed page', async () => {
    await at('/about')
    expect(document.querySelector('script#ld-page')).toBeNull()
    expect(document.querySelector('meta[property="og:type"]').getAttribute('content')).toBe('website')
  })
  it('shows the not-found page for an unknown article', async () => {
    await at('/blog/not-a-post')
    expect(main().textContent).toMatch(/not found/i)
  })
})

describe('case study pages', () => {
  const study = caseStudies[1]
  it('opens with the back link, kicker, outcome title and skill chips', async () => {
    await at('/work/' + study.slug)
    expect(screen.getByRole('link', { name: 'All work' })).toHaveAttribute('href', '/work')
    expect(main().textContent).toContain('Case study: ' + study.category)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(study.title)
    for (const skill of study.skills) expect(main().textContent).toContain(skill)
  })
  it('shows the fact panel', async () => {
    await at('/work/' + study.slug)
    const facts = main().querySelector('dl.facts')
    for (const label of ['Category', 'Opened', 'My role', 'Kind of work', 'Tools']) expect(within(facts).getByText(label)).toBeInTheDocument()
    expect(facts.textContent).toContain(study.role)
    for (const tool of study.tools) expect(facts.textContent).toContain(tool)
  })
  it('has the five body sections in order', async () => {
    await at('/work/' + study.slug)
    const headings = [...main().querySelectorAll('article h2')].map(h => h.textContent)
    expect(headings).toEqual(['In summary', 'The problem', study.diagnosis.heading, 'What I did', 'What came after'])
  })
  it('shows each result with its source and no invented figures', async () => {
    await at('/work/' + study.slug)
    for (const [label] of study.results) expect(main().textContent).toContain(label)
    expect(main().textContent).toContain(study.source)
  })
  it('captions every picture from the project files', async () => {
    await at('/work/' + study.slug)
    const figures = [...main().querySelectorAll('figure')]
    expect(figures.length).toBeGreaterThanOrEqual(study.gallery.length)
    for (const item of study.gallery) expect(main().textContent).toContain(item.caption)
    for (const img of main().querySelectorAll('img')) expect(img).toHaveAccessibleName()
  })
  it('lists the other case studies as related work and links the code', async () => {
    await at('/work/' + study.slug)
    const related = screen.getByRole('region', { name: 'Related work' })
    expect(within(related).getAllByRole('link', { name: 'Read the case study' })).toHaveLength(3)
    expect(hrefs()).toContain(study.links.code)
  })
  it('sets the document title and Article data', async () => {
    await at('/work/' + study.slug)
    await waitFor(() => expect(document.title).toBe('MotoPulse: case study | Evan Exanes'))
    expect(JSON.parse(document.querySelector('script#ld-page').textContent)['@type']).toBe('Article')
  })
  it('shows the not-found page for an unknown case study', async () => {
    await at('/work/not-a-project')
    expect(main().textContent).toMatch(/not found/i)
  })
  it('leaves the browser frame off projects with no live address', async () => {
    await at('/work/' + study.slug)
    expect(main().querySelector('.frame__bar')).toBeNull()
  })
  it('shows the browser frame with the address for the website project', async () => {
    await at('/work/corporate-website')
    expect(main().querySelector('.frame__bar').textContent).toContain('evanexanes.github.io/corporate-website')
  })
})

describe('links to the case studies', () => {
  it('Home sends each featured project to its case study', async () => {
    await at('/')
    const featured = projects.filter(project => project.featured)
    expect(featured.length).toBeGreaterThan(0)
    for (const project of featured) expect(hrefs()).toContain(caseStudyPath(project.slug))
    expect(screen.getAllByRole('link', { name: 'Read the case study' })).toHaveLength(featured.length)
  })
  it('Work links every project to its own case study and needs no details dialog', async () => {
    await at('/work')
    for (const project of projects) expect(hrefs()).toContain(caseStudyPath(project.slug))
    expect(screen.getAllByRole('link', { name: 'Read the case study' })).toHaveLength(projects.length)
    expect(screen.queryAllByRole('button', { name: 'Details' })).toHaveLength(0)
  })
  it('Work keeps the details dialog for a project that has no case study yet', async () => {
    const calls = []
    const stub = { slug: 'future-project', title: 'A future project', course: 'Independent project', kind: 'own-site', label: 'Practice site', featured: false, year: 2026, status: 'completed', summary: 'Not written up yet.', tech: ['HTML'], links: { live: null, code: null } }
    const { default: WorkPage } = await import('./pages/WorkPage')
    render(<MemoryRouter><WorkPage projects={[stub]} totalCount={1} filter="all" onFilterChange={() => {}} isPending={false} listStyle={{}} onOpenProject={slug => calls.push(slug)} /></MemoryRouter>)
    await userEvent.click(screen.getByRole('button', { name: 'Details' }))
    expect(calls).toEqual(['future-project'])
  })
})

describe('loading placeholder', () => {
  it('reserves a full screen while a page loads, so the footer cannot jump into view', async () => {
    render(<ThemeProvider><MemoryRouter initialEntries={['/services']}><PortfolioContent /></MemoryRouter></ThemeProvider>)
    const placeholder = document.querySelector('.page-loading')
    expect(placeholder).not.toBeNull()
    expect(placeholder).toHaveAttribute('role', 'status')
    await screen.findByRole('heading', { level: 1 }, { timeout: 4000 })
    expect(document.querySelector('.page-loading')).toBeNull()
  })
  it('styles the placeholder at least one screen tall', () => {
    const css = fs.readFileSync('src/styles/global.css', 'utf8')
    expect(css).toMatch(/\.page-loading\s*\{[^}]*min-height:\s*100(?:s|d|l)?vh/)
  })
})

describe('document outline', () => {
  const routes = ['/', '/services', '/contact', '/sample-fix', '/blog', '/blog/' + posts[0].slug, ...caseStudies.map(study => '/work/' + study.slug)]
  it.each(routes)('%s has a heading in every section and article', async route => {
    await at(route)
    const outline = [...main().querySelectorAll('section, article')]
    for (const node of outline) {
      // The checker counts only a heading whose nearest sectioning parent is this node.
      const named = [...node.querySelectorAll('h1, h2, h3, h4, h5, h6')].some(heading => heading.closest('section, article, aside, nav') === node)
      expect(named, node.tagName + '.' + node.className).toBe(true)
    }
    // A section named by aria-labelledby must point at a real heading.
    for (const node of main().querySelectorAll('[aria-labelledby]')) expect(document.getElementById(node.getAttribute('aria-labelledby')), node.className).not.toBeNull()
  })
})

describe('first picture priority', () => {
  const firstPicture = selector => main().querySelector(selector + ' img')
  it('loads the first article card at once with high priority', async () => {
    await at('/blog')
    const picture = firstPicture('li.card:first-child')
    expect(picture).toHaveAttribute('fetchpriority', 'high')
    expect(picture).not.toHaveAttribute('loading', 'lazy')
  })
  it('keeps the other article cards lazy', async () => {
    await at('/blog')
    const others = [...main().querySelectorAll('li.card:not(:first-child) img')]
    expect(others.length).toBeGreaterThan(0)
    for (const picture of others) expect(picture).toHaveAttribute('loading', 'lazy')
  })
  it('loads the first project card on Work at once with high priority, the rest lazy', async () => {
    await at('/work')
    const pictures = [...main().querySelectorAll('.project-card img')]
    expect(pictures[0]).toHaveAttribute('fetchpriority', 'high')
    expect(pictures[0]).not.toHaveAttribute('loading', 'lazy')
    for (const picture of pictures.slice(1)) expect(picture).toHaveAttribute('loading', 'lazy')
  })
  it('gives the Services report picture high priority', async () => {
    await at('/services')
    expect(main().querySelector('img.shot')).toHaveAttribute('fetchpriority', 'high')
  })
  it.each(['/blog', '/work', '/services', '/about'])('%s marks only one picture as high priority', async route => {
    await at(route)
    expect(main().querySelectorAll('img[fetchpriority="high"]').length).toBe(1)
  })
})

describe('finish details', () => {
  const css = fs.readFileSync('src/styles/global.css', 'utf8')
  it('uses no thick accent stripe on any box edge', () => {
    expect(css).not.toMatch(/border-(?:left|top|right|bottom):\s*[3-9]px\s+solid\s+var\(--accent\)/)
  })
  it('shows a pointer on links, summaries, labels and selects, set once in the base layer', () => {
    expect(css).toMatch(/a\[href\][^{]*\{[^}]*cursor:\s*pointer/)
    expect(css).toMatch(/summary[^{]*\{[^}]*cursor:\s*pointer/)
    expect(css).toMatch(/label\[for\][^{]*\{[^}]*cursor:\s*pointer/)
  })
  const prose = ['/', '/services', '/work', '/blog', '/sample-fix', '/about', '/contact', '/credits', '/privacy', '/blog/' + posts[0].slug, '/work/' + caseStudies[0].slug]
  it.each(prose)('%s prints apostrophes as typographic marks', async route => {
    await at(route)
    const straight = (main().textContent.match(/\w'\w/g) || [])
    expect(straight, route).toEqual([])
  })
})

describe('related work', () => {
  it.each(caseStudies.map(study => study.slug))('/work/%s shows three other studies and never itself', async slug => {
    await at('/work/' + slug)
    const related = screen.getByRole('region', { name: 'Related work' })
    const hrefList = within(related).getAllByRole('link', { name: 'Read the case study' }).map(link => link.getAttribute('href'))
    expect(hrefList).toHaveLength(3)
    expect(hrefList).not.toContain('/work/' + slug)
    expect(new Set(hrefList).size).toBe(3)
  })
  it('puts studies from the same category first', async () => {
    await at('/work/motopulse')
    const related = screen.getByRole('region', { name: 'Related work' })
    const first = within(related).getAllByRole('link', { name: 'Read the case study' })[0].getAttribute('href').replace('/work/', '')
    expect(caseStudies.find(study => study.slug === first).category).toBe('Apps and programs')
  })
})

describe('service pages', () => {
  it.each(servicePages.map(page => [page.slug, page]))('/services/%s opens with a back link, kicker, heading and the primary action', async (slug, page) => {
    await at(servicePath(slug))
    expect(screen.getByRole('link', { name: 'All services' })).toHaveAttribute('href', '/services')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(page.heading)
    expect(main().textContent).toContain(page.kicker)
    expect(screen.getAllByRole('link', { name: 'Request a free site check' }).some(link => link.getAttribute('href') === '/contact')).toBe(true)
  })
  it.each(servicePages.map(page => [page.slug, page]))('/services/%s shows every section heading and a contents list', async (slug, page) => {
    await at(servicePath(slug))
    for (const section of page.sections) expect(screen.getByRole('heading', { level: 2, name: section.heading })).toBeInTheDocument()
    const contents = screen.getByRole('navigation', { name: 'On this page' })
    for (const section of page.sections) expect(within(contents).getByRole('link', { name: section.heading })).toHaveAttribute('href', '#' + section.id)
  })
  it.each(servicePages.map(page => [page.slug, page]))('/services/%s lists its questions', async (slug, page) => {
    await at(servicePath(slug))
    for (const question of page.questions) expect(screen.getByText(question)).toBeInTheDocument()
  })
  it('titles each page and describes it for search and sharing', async () => {
    for (const page of servicePages) {
      const view = await at(servicePath(page.slug))
      await waitFor(() => expect(document.title).toBe(page.name + ' | Evan Exanes'))
      expect(document.querySelector('meta[name="description"]').content).toBe(page.description)
      expect(new URL(document.querySelector('link[rel="canonical"]').href).pathname).toBe('/services/' + page.slug)
      view.unmount()
    }
  })
  it('ends with the free-check closing from the Services page', async () => {
    await at('/services/website-fix')
    expect(screen.getByRole('heading', { level: 2, name: 'Not sure the Website Fix fits your site?' })).toBeInTheDocument()
  })
  it('shows the not-found page for an unknown service', async () => {
    await at('/services/not-a-service')
    expect(main().textContent).toMatch(/not found/i)
  })
  it('keeps the browser history working between the pages', async () => {
    await at('/services/website-fix')
    await userEvent.click(screen.getByRole('link', { name: 'All services' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('The Website Fix: USD 600')
  })
})

describe('services steps', () => {
  it('gives each of the three steps a picture', async () => {
    await at('/services')
    expect(main().querySelectorAll('.timeline > li .rung-shot')).toHaveLength(ladder.length)
  })
  it('links each step to the page or work that shows it', async () => {
    await at('/services')
    expect(hrefs()).toContain('/services/free-site-check')
    expect(hrefs()).toContain('/services/website-fix')
    expect(hrefs()).toContain('/sample-fix')
    expect(hrefs()).toContain('/work/corporate-website')
    expect(hrefs()).toContain('/work/blog-website')
    expect(hrefs()).toContain('/work/ecommerce-website')
  })
  it('keeps the Home steps free of the extra links', async () => {
    await at('/')
    expect(hrefs()).not.toContain('/services/website-fix')
  })
  it('puts the new pages in the sitemap list of routes', async () => {
    const { allRoutePaths } = await import('./data/routeMeta')
    for (const page of servicePages) expect(allRoutePaths()).toContain(servicePath(page.slug))
  })
})
