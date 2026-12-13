/*
Program name : spa-routes.mjs
Description  : Copy the SPA entry point to its static deployment routes.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Copy the blog note routes         EPPE
2026-12-12    Write each route's head tags      EPPE
2026-12-12    Write the sitemap                 EPPE
2026-12-13    Write each page into its file     EPPE
*/

import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { allRoutePaths, metaForPath } from '../src/data/routeMeta.js'
import { liveSite } from '../src/data/liveSite.js'

// Give each static route both URL forms and supply the site's error page.
export function writeRouteCopies(distDir, paths) {
  const targets = []
  for (const route of paths) {
    if (route === '/' || route.includes(':')) continue
    const name = route.slice(1)
    targets.push(name + '/index.html', name + '.html')
  }
  targets.push('404.html')
  for (const target of targets) {
    const destination = path.join(distDir, target)
    fs.mkdirSync(path.dirname(destination), { recursive: true })
    fs.copyFileSync(path.join(distDir, 'index.html'), destination)
  }
  return targets
}

// Make text safe inside an HTML attribute or element.
export function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

// Put one route's title, description, canonical, share tags and page data into the HTML head.
function withMeta(html, meta, route) {
  const url = liveSite + route.replace(/^\//, '')
  const tag = (attribute, name, content) => '<meta ' + attribute + '="' + name + '" content="' + escapeHtml(content) + '">'
  const tags = [
    '<link rel="canonical" href="' + escapeHtml(url) + '">',
    tag('property', 'og:title', meta.title), tag('property', 'og:description', meta.description), tag('property', 'og:image', meta.image),
    tag('property', 'og:url', url), tag('property', 'og:type', meta.type), tag('property', 'og:site_name', 'Evan Exanes'),
    tag('name', 'twitter:card', 'summary_large_image'),
  ]
  if (meta.jsonLd) tags.push('<script type="application/ld+json" id="ld-page">' + JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c') + '</script>')
  return html
    .replace(/<title>[\s\S]*?<\/title>/, () => '<title>' + escapeHtml(meta.title) + '</title>')
    .replace(/(<meta name="description" content=")[^"]*(">)/, (_, open, close) => open + escapeHtml(meta.description) + close)
    .replace('</head>', () => tags.join('') + '</head>')
}

// Rewrite the copies of every known route so crawlers and link previews see its own tags.
export function writeRouteMeta(distDir, paths) {
  const pristine = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8')
  const written = []
  for (const route of paths) {
    const meta = route.includes(':') ? null : metaForPath(route)
    if (!meta) continue
    const name = route.slice(1)
    for (const target of route === '/' ? ['index.html'] : [name + '/index.html', name + '.html']) {
      const destination = path.join(distDir, target)
      fs.mkdirSync(path.dirname(destination), { recursive: true })
      fs.writeFileSync(destination, withMeta(pristine, meta, route))
      written.push(target)
    }
  }
  return written
}

// Put each known route's rendered page inside its own files. The error page stays empty on purpose.
export async function writeRouteBody(distDir, paths, render) {
  const empty = '<div id="root"></div>'
  const written = []
  for (const route of paths) {
    if (route.includes(':')) continue
    const name = route.slice(1)
    const targets = route === '/' ? ['index.html'] : [name + '/index.html', name + '.html']
    const body = await render(route)
    for (const target of targets) {
      const destination = path.join(distDir, target)
      const html = fs.readFileSync(destination, 'utf8')
      if (!html.includes(empty)) throw new Error('no empty root in ' + target)
      fs.writeFileSync(destination, html.replace(empty, () => '<div id="root" data-route="' + escapeHtml(route) + '">' + body + '</div>'))
      written.push(target)
    }
  }
  return written
}

// List every real route once, as an absolute address, in the sitemap format search engines read.
export function sitemapXml(paths) {
  const urls = paths.filter(route => !route.includes(':')).map(route => '  <url><loc>' + escapeHtml(liveSite + route.replace(/^\//, '')) + '</loc></url>')
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>\n'
}

// Put sitemap.xml beside the built pages.
export function writeSitemap(distDir, paths) {
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml(paths))
}

// Generate route copies, their head tags and the sitemap after a Vite production build.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const routes = allRoutePaths()
  const copies = writeRouteCopies('dist', routes).length
  const tagged = writeRouteMeta('dist', routes).length
  writeSitemap('dist', routes)
  // Built by the second Vite run; loaded here so the tests of this file need no build.
  const { render } = await import(pathToFileURL(path.resolve('dist-server/entry-server.js')).href)
  const filled = (await writeRouteBody('dist', routes, render)).length
  console.log('route copies: ' + copies + ', head tags written: ' + tagged + ', pages filled: ' + filled + ', sitemap routes: ' + routes.length)
}
