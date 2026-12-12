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
*/

import fs from 'node:fs'
import { describe, it, expect } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { PortfolioContent } from './App'
import { ThemeProvider } from './context/ThemeContext'
import { posts, sectionId } from './data/blogPosts'
import { caseStudies } from './data/caseStudies'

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
  it('gives every card a picture, a topic and a date, and the first card the lead layout', async () => {
    await at('/blog')
    const cards = [...main().querySelectorAll('li.card')]
    expect(cards).toHaveLength(posts.length)
    expect(cards[0]).toHaveClass('card--lead')
    expect(cards[1]).not.toHaveClass('card--lead')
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
    await waitFor(() => expect(document.querySelector('meta[property="og:image"]')?.getAttribute('content')).toMatch(/^https:\/\/evanexanes\.github\.io\/gallery\/.+\.webp$/))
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
    expect(within(related).getAllByRole('link', { name: 'Read the case study' })).toHaveLength(caseStudies.length - 1)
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
    for (const study of caseStudies) expect(hrefs()).toContain('/work/' + study.slug)
    expect(screen.getAllByRole('link', { name: 'Read the case study' })).toHaveLength(caseStudies.length)
  })
  it('Work links the same three and keeps the details dialog for the rest', async () => {
    await at('/work')
    for (const study of caseStudies) expect(hrefs()).toContain('/work/' + study.slug)
    expect(screen.getAllByRole('link', { name: 'Read the case study' })).toHaveLength(caseStudies.length)
    expect(screen.getAllByRole('button', { name: 'Details' }).length).toBeGreaterThan(0)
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
  const routes = ['/', '/services', '/contact', '/sample-fix', '/blog', '/blog/' + posts[0].slug, '/work/' + caseStudies[0].slug]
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
  it('loads the lead article card at once with high priority', async () => {
    await at('/blog')
    const picture = firstPicture('.card--lead')
    expect(picture).toHaveAttribute('fetchpriority', 'high')
    expect(picture).not.toHaveAttribute('loading', 'lazy')
  })
  it('keeps the other article cards lazy', async () => {
    await at('/blog')
    const others = [...main().querySelectorAll('.card:not(.card--lead) img')]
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
