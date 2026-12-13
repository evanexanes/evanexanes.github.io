/*
Program name : spa-routes.test.mjs
Description  : Verify generated route copies and document titles.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-12    Test per-route head metadata      EPPE
2026-12-12    Test sitemap and robots.txt       EPPE
2026-12-13    Test the written page bodies      EPPE
*/

import { afterEach, beforeEach, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { writeRouteCopies, writeRouteMeta, writeRouteBody, escapeHtml, sitemapXml, writeSitemap } from './spa-routes.mjs'
import { navLinks, titleForPath, notFoundTitle } from '../src/data/navLinks.js'
import { posts } from '../src/data/blogPosts.js'
import { caseStudies } from '../src/data/caseStudies.js'
import { allRoutePaths } from '../src/data/routeMeta.js'
import { liveSite } from '../src/data/liveSite.js'

// Build each test site in a fresh temporary directory.
let dir
beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'routes-'))
  fs.writeFileSync(path.join(dir, 'index.html'), '<html lang="en"></html>')
})
afterEach(() => fs.rmSync(dir, { recursive: true, force: true }))

// Test file contents as well as output paths.
it('writes folder and .html copies per route plus 404.html', () => {
  const copies = writeRouteCopies(dir, ['/', '/work', '/gallery'])
  expect(copies).toEqual(['work/index.html', 'work.html', 'gallery/index.html', 'gallery.html', '404.html'])
  for (const name of copies) expect(fs.readFileSync(path.join(dir, name), 'utf8')).toBe('<html lang="en"></html>')
})
it('skips parameter routes such as /work/:slug', () => expect(writeRouteCopies(dir, ['/work/:slug'])).toEqual(['404.html']))
it('titleForPath matches the root path /', () => expect(titleForPath('/')).toBe(navLinks[0].title))
it('titleForPath matches with or without a trailing slash', () => expect(titleForPath('/work/')).toBe(titleForPath('/work')))
it('titleForPath falls back to the 404 title', () => expect(titleForPath('/nope')).toBe(notFoundTitle))

// A realistic page head, as the Vite build leaves it.
const shell = '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Old title</title><meta name="description" content="Old description"></head><body><div id="root"></div></body></html>'
const read = name => fs.readFileSync(path.join(dir, name), 'utf8')

it('escapes the characters that break an attribute', () => expect(escapeHtml('a&b "c" <d>')).toBe('a&amp;b &quot;c&quot; &lt;d&gt;'))
it('writes an article its own title, description, canonical and share tags', () => {
  fs.writeFileSync(path.join(dir, 'index.html'), shell)
  const post = posts[0]
  writeRouteMeta(dir, ['/', '/blog/' + post.slug])
  for (const name of ['blog/' + post.slug + '/index.html', 'blog/' + post.slug + '.html']) {
    const html = read(name)
    expect(html.match(/<title>/g)).toHaveLength(1)
    expect(html).toContain('<title>' + escapeHtml(post.title) + ' | Evan Exanes</title>')
    expect(html).toContain('content="' + escapeHtml(post.summary) + '"')
    expect(html).toContain('<link rel="canonical" href="' + liveSite + 'blog/' + post.slug + '">')
    expect(html).toContain('<meta property="og:image" content="' + liveSite + post.image + '">')
    expect(html).toContain('<meta property="og:type" content="article">')
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image">')
    expect(html).not.toContain('Old title')
    expect(html).not.toContain('Old description')
    const data = JSON.parse(html.match(/<script type="application\/ld\+json" id="ld-page">([\s\S]*?)<\/script>/)[1])
    expect(data['@type']).toBe('BlogPosting')
  }
})
it('writes a case study its own tags', () => {
  fs.writeFileSync(path.join(dir, 'index.html'), shell)
  writeRouteMeta(dir, ['/work/' + caseStudies[1].slug])
  const html = read('work/' + caseStudies[1].slug + '.html')
  expect(html).toContain('<title>MotoPulse: case study | Evan Exanes</title>')
  expect(html).toContain('"@type":"Article"')
})
it('gives the home page share tags in index.html and no page data', () => {
  fs.writeFileSync(path.join(dir, 'index.html'), shell)
  writeRouteMeta(dir, ['/'])
  const html = read('index.html')
  expect(html).toContain('<title>' + navLinks[0].title + '</title>')
  expect(html).toContain('<link rel="canonical" href="' + liveSite + '">')
  expect(html).toContain('<meta property="og:type" content="website">')
  expect(html).not.toContain('ld-page')
})
it('leaves parameter routes and unknown routes alone', () => {
  fs.writeFileSync(path.join(dir, 'index.html'), shell)
  expect(writeRouteMeta(dir, ['/blog/:slug', '/nowhere'])).toEqual([])
  expect(read('index.html')).toBe(shell)
})
it('covers every route the site answers', () => {
  fs.writeFileSync(path.join(dir, 'index.html'), shell)
  const written = writeRouteMeta(dir, allRoutePaths())
  expect(written).toHaveLength(1 + 2 * (allRoutePaths().length - 1))
  for (const name of written) expect(read(name)).toMatch(/<meta property="og:image" content="https:\/\/evanexanes\.github\.io\//)
})

it('lists every route once in the sitemap, as absolute addresses with the home page first', () => {
  const xml = sitemapXml(allRoutePaths())
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
  expect(locs).toHaveLength(allRoutePaths().length)
  expect(new Set(locs).size).toBe(locs.length)
  expect(locs[0]).toBe(liveSite)
  expect(locs).toContain(liveSite + 'blog/' + posts[0].slug)
  expect(locs).toContain(liveSite + 'work/' + caseStudies[0].slug)
  for (const loc of locs) expect(loc.startsWith('https://')).toBe(true)
  expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true)
  expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')
})
it('leaves parameter routes out of the sitemap and states no invented dates', () => {
  const xml = sitemapXml(['/', '/blog/:slug'])
  expect(xml).not.toContain(':slug')
  expect(xml).not.toContain('lastmod')
})
it('writes sitemap.xml into the build folder', () => {
  writeSitemap(dir, ['/', '/about'])
  expect(read('sitemap.xml')).toContain('<loc>' + liveSite + 'about</loc>')
})
it('ships a robots.txt that allows crawling and names the sitemap', () => {
  const robots = fs.readFileSync(path.join(import.meta.dirname, '..', 'public', 'robots.txt'), 'utf8')
  expect(robots).toMatch(/^User-agent: \*$/m)
  expect(robots).toMatch(/^Allow: \/$/m)
  expect(robots).toContain('Sitemap: ' + liveSite + 'sitemap.xml')
})

it('writes each route its own body and leaves the error page empty', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'body-'))
  fs.writeFileSync(path.join(dir, 'index.html'), '<head></head><body><div id="root"></div></body>')
  writeRouteCopies(dir, ['/', '/about'])
  const written = await writeRouteBody(dir, ['/', '/about', '/blog/:slug'], async route => '<h1>$& ' + route + '</h1>')
  expect(written).toEqual(['index.html', 'about/index.html', 'about.html'])
  const read = file => fs.readFileSync(path.join(dir, file), 'utf8')
  expect(read('index.html')).toContain('<div id="root" data-route="/"><h1>$& /</h1></div>')
  expect(read('about.html')).toContain('<div id="root" data-route="/about"><h1>$& /about</h1></div>')
  expect(read('404.html')).toContain('<div id="root"></div>')
  fs.rmSync(dir, { recursive: true, force: true })
})

it('refuses a page with no empty root to fill', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'body-'))
  fs.writeFileSync(path.join(dir, 'index.html'), '<body></body>')
  await expect(writeRouteBody(dir, ['/'], async () => '<h1>x</h1>')).rejects.toThrow(/root/)
  fs.rmSync(dir, { recursive: true, force: true })
})
