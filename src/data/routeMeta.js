/*
Program name : routeMeta.js
Description  : Describe each route's share image and structured data.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
2026-12-12    Find the project of a study       EPPE
2026-12-12    Describe the service pages        EPPE
2026-12-13    Describe services as data         EPPE
*/

import { navLinks } from './navLinks.js'
import { posts } from './blogPosts.js'
import { caseStudies, projectSlugOf } from './caseStudies.js'
import { servicePages } from './servicePages.js'
import { projects } from './projects.js'
import { liveSite } from './liveSite.js'

// The picture used when a fixed page has none of its own.
const defaultImage = 'hero/before-after-poster.jpeg'
const author = { '@type': 'Person', name: 'Evan Exanes', url: liveSite + 'about' }

// Every address the site answers: fixed pages, articles, case studies and service pages.
export function allRoutePaths() {
  return [...navLinks.map(link => link.path), ...posts.map(post => '/blog/' + post.slug), ...caseStudies.map(study => '/work/' + study.slug), ...servicePages.map(page => '/services/' + page.slug)]
}

// Title, description, share image, type and structured data for one address, or null.
export function metaForPath(pathname) {
  const path = pathname.replace(/\/$/, '') || '/'
  const page = navLinks.find(link => link.path === path)
  if (page) return { title: page.title, description: page.description, image: liveSite + defaultImage, type: 'website' }

  const service = servicePages.find(item => path === '/services/' + item.slug)
  if (service) {
    return {
      title: service.name + ' | Evan Exanes', description: service.description, image: liveSite + defaultImage, type: 'website',
      jsonLd: { '@context': 'https://schema.org', '@type': 'Service', name: service.name, description: service.description, provider: author, url: liveSite + 'services/' + service.slug },
    }
  }

  const post = posts.find(item => path === '/blog/' + item.slug)
  if (post) {
    return {
      title: post.title + ' | Evan Exanes', description: post.summary, image: liveSite + post.image, type: 'article',
      jsonLd: { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.summary, image: liveSite + post.image, datePublished: post.published, author, mainEntityOfPage: liveSite + 'blog/' + post.slug },
    }
  }

  const study = caseStudies.find(item => path === '/work/' + item.slug)
  if (study) {
    const project = projects.find(item => item.slug === projectSlugOf(study))
    return {
      title: project.title + ': case study | Evan Exanes', description: study.summary, image: liveSite + study.hero.src, type: 'article',
      jsonLd: { '@context': 'https://schema.org', '@type': 'Article', headline: study.title, description: study.summary, image: liveSite + study.hero.src, author, mainEntityOfPage: liveSite + 'work/' + study.slug },
    }
  }
  return null
}
