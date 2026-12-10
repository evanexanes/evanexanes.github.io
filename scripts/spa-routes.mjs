/*
Program name : spa-routes.mjs
Description  : Copy the SPA entry point to its static deployment routes.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Copy the blog note routes         EPPE
*/

import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { navLinks } from '../src/data/navLinks.js'
import { posts } from '../src/data/blogPosts.js'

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

// Generate route copies after a Vite production build.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log('route copies: ' + writeRouteCopies('dist', [...navLinks.map(link => link.path), ...posts.map(post => '/blog/' + post.slug)]).length)
}
