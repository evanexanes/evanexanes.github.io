/*
Program name : useSeo.js
Description  : Keep page metadata and focus in step with the route.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Describe each blog note           EPPE
*/

import { useEffect, useRef } from 'react'
import { navLinks } from '../data/navLinks'
import { faqs } from '../data/faqs'
import { postForPath } from '../data/blogPosts'
import { links } from '../data/links'
import { assetUrl } from '../utils/assetUrl'

// Reuse one element per selector so tags are updated and never duplicated.
function headTag(selector, create) {
  let tag = document.head.querySelector(selector)
  if (!tag) {
    tag = create()
    document.head.append(tag)
  }
  return tag
}

// Build a meta or link element with its identifying attribute.
function element(name, attributes) {
  const tag = document.createElement(name)
  for (const [key, value] of Object.entries(attributes)) tag.setAttribute(key, value)
  return tag
}

// Write one JSON-LD block, or remove it when there is no data.
function jsonLd(id, data) {
  const selector = 'script#' + id
  if (!data) {
    document.head.querySelector(selector)?.remove()
    return
  }
  headTag(selector, () => element('script', { type: 'application/ld+json', id })).textContent = JSON.stringify(data)
}

// Move focus to the new heading, waiting for pages that load on demand.
function focusHeading() {
  const main = document.getElementById('main')
  if (!main) return undefined
  const focus = () => {
    const heading = main.querySelector('h1')
    if (!heading) return false
    heading.tabIndex = -1
    heading.focus({ preventScroll: true })
    return true
  }
  if (focus()) return undefined
  const observer = new MutationObserver(() => { if (focus()) observer.disconnect() })
  observer.observe(main, { childList: true, subtree: true })
  return () => observer.disconnect()
}

// Update description, canonical link, structured data and robots per route.
export function useSeo(pathname, hash) {
  const previous = useRef(pathname)
  useEffect(() => {
    const path = pathname.replace(/\/$/, '') || '/'
    const post = postForPath(path)
    const page = navLinks.find(link => link.path === path) ?? (post && { description: post.summary })
    const home = window.location.origin + assetUrl('')
    const description = page?.description ?? 'This address does not match a portfolio page.'
    headTag('meta[name="description"]', () => element('meta', { name: 'description' })).setAttribute('content', description)
    headTag('link[rel="canonical"]', () => element('link', { rel: 'canonical' })).setAttribute('href', window.location.origin + assetUrl(path))
    jsonLd('ld-site', { '@context': 'https://schema.org', '@graph': [
      { '@type': 'Person', name: 'Evan Exanes', jobTitle: 'Web developer and SEO specialist', url: home, sameAs: links.filter(link => link.href.startsWith('https:')).map(link => link.href) },
      { '@type': 'WebSite', name: 'Evan Exanes portfolio', url: home },
    ] })
    jsonLd('ld-faq', faqs[path] ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs[path].map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) } : null)
    if (page) document.head.querySelector('meta[name="robots"]')?.remove()
    else headTag('meta[name="robots"]', () => element('meta', { name: 'robots' })).setAttribute('content', 'noindex')
  }, [pathname])

  // The first load keeps the browser's own focus.
  useEffect(() => {
    if (previous.current === pathname) return undefined
    previous.current = pathname
    return hash ? undefined : focusHeading()
  }, [pathname, hash])
}
