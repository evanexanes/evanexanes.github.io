/*
Program name : routeMeta.test.js
Description  : Check titles, share images and structured data per route.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
2026-12-12    Find the project of a study       EPPE
2026-12-13    Describe services as data           EPPE
*/

import { describe, it, expect } from 'vitest'
import { posts } from './blogPosts'
import { caseStudies, projectSlugOf } from './caseStudies'
import { servicePages } from './servicePages'
import { projects } from './projects'
import { navLinks, titleForPath, notFoundTitle } from './navLinks'
import { liveSite } from './liveSite'
import { metaForPath, allRoutePaths } from './routeMeta'

describe('document titles', () => {
  it('names each blog article by its own title, not the not-found title', () => {
    for (const post of posts) expect(titleForPath('/blog/' + post.slug)).toBe(post.title + ' | Evan Exanes')
  })
  it('names each case study by its project', () => {
    for (const study of caseStudies) {
      const project = projects.find(item => item.slug === projectSlugOf(study))
      expect(titleForPath('/work/' + study.slug)).toBe(project.title + ': case study | Evan Exanes')
    }
  })
  it('keeps the not-found title for unknown article and case-study addresses', () => {
    expect(titleForPath('/blog/not-a-post')).toBe(notFoundTitle)
    expect(titleForPath('/work/not-a-project')).toBe(notFoundTitle)
    expect(titleForPath('/nowhere')).toBe(notFoundTitle)
  })
  it('accepts a trailing slash on a dynamic address', () => {
    expect(titleForPath('/blog/' + posts[0].slug + '/')).toBe(posts[0].title + ' | Evan Exanes')
  })
})

describe('route list', () => {
  it('lists the fixed pages, every article and every case study once', () => {
    const paths = allRoutePaths()
    expect(paths).toHaveLength(navLinks.length + posts.length + caseStudies.length + servicePages.length)
    expect(new Set(paths).size).toBe(paths.length)
  })
})

describe('route metadata', () => {
  it('gives every route a description and an absolute share image on the live site', () => {
    for (const path of allRoutePaths()) {
      const meta = metaForPath(path)
      expect(meta.description.length, path).toBeGreaterThan(40)
      expect(meta.image.startsWith(liveSite), path).toBe(true)
      expect(meta.image, path).toMatch(/\.(webp|jpe?g|png)$/)
    }
  })
  it('uses the article picture as that article\'s share image', () => {
    const post = posts[0]
    expect(metaForPath('/blog/' + post.slug).image).toBe(liveSite + post.image)
    expect(metaForPath('/blog/' + post.slug).type).toBe('article')
  })
  it('uses the case-study hero as that case study\'s share image', () => {
    const study = caseStudies[0]
    expect(metaForPath('/work/' + study.slug).image).toBe(liveSite + study.hero.src)
  })
  it('returns nothing for an unknown address', () => {
    expect(metaForPath('/blog/not-a-post')).toBeNull()
    expect(metaForPath('/nowhere')).toBeNull()
  })
})

describe('structured data', () => {
  it('describes each article as a BlogPosting with its date, author and picture', () => {
    const post = posts[1]
    const data = metaForPath('/blog/' + post.slug).jsonLd
    expect(data['@type']).toBe('BlogPosting')
    expect(data.headline).toBe(post.title)
    expect(data.datePublished).toBe(post.published)
    expect(data.author.name).toBe('Evan Exanes')
    expect(data.image).toBe(liveSite + post.image)
    expect(data.mainEntityOfPage).toBe(liveSite + 'blog/' + post.slug)
  })
  it('describes each case study as an Article', () => {
    const study = caseStudies[1]
    const data = metaForPath('/work/' + study.slug).jsonLd
    expect(data['@type']).toBe('Article')
    expect(data.headline).toBe(study.title)
    expect(data.author.name).toBe('Evan Exanes')
  })
  it('describes each service page as a Service offered by me', () => {
    for (const page of servicePages) {
      const data = metaForPath('/services/' + page.slug).jsonLd
      expect(data['@type']).toBe('Service')
      expect(data.name).toBe(page.name)
      expect(data.provider.name).toBe('Evan Exanes')
      expect(data.url).toBe(liveSite + 'services/' + page.slug)
    }
  })
  it('adds none to a fixed page', () => {
    expect(metaForPath('/about').jsonLd).toBeUndefined()
  })
})
