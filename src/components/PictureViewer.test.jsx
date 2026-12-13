/*
Program name : PictureViewer.test.jsx
Description  : Check the full-size picture viewer.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-12

History
Date          Description                       Programmer name
2026-12-12    Initial Implementation            EPPE
2026-12-13    Count six Sample Fix pictures     EPPE
*/

import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { expect, test } from 'vitest'
import CaseStudyPage from '../pages/CaseStudyPage'
import SampleFixPage from '../pages/SampleFixPage'
import BlogPostPage from '../pages/BlogPostPage'
import { caseStudyForSlug } from '../data/caseStudies'
import { posts } from '../data/blogPosts'

// Render one page at its own address.
function show(path, pattern, element) {
  render(<MemoryRouter initialEntries={[path]}><Routes><Route path={pattern} element={element} /></Routes></MemoryRouter>)
}
const openers = () => screen.getAllByRole('button', { name: /^Open full size: / })

test('steps through a case study, wraps around and returns focus', async () => {
  const study = caseStudyForSlug('motopulse')
  show('/work/motopulse', '/work/:slug', <CaseStudyPage />)
  const total = study.gallery.length + 1
  expect(openers()).toHaveLength(total)
  const opener = openers()[1]
  await userEvent.click(opener)
  const dialog = screen.getByRole('dialog')
  expect(within(dialog).getByRole('img')).toHaveAttribute('alt', study.gallery[0].alt)
  expect(within(dialog).getByRole('status')).toHaveTextContent('2 of ' + total)
  await userEvent.click(within(dialog).getByRole('button', { name: 'Previous' }))
  await userEvent.click(within(dialog).getByRole('button', { name: 'Previous' }))
  expect(within(dialog).getByRole('status')).toHaveTextContent(total + ' of ' + total)
  await userEvent.keyboard('{ArrowRight}')
  expect(within(dialog).getByRole('status')).toHaveTextContent('1 of ' + total)
  await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }))
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(document.activeElement).toBe(opener)
})

test('lets every Sample Fix screenshot open full size', async () => {
  show('/sample-fix', '/sample-fix', <SampleFixPage />)
  expect(openers()).toHaveLength(6)
  await userEvent.click(openers()[5])
  expect(within(screen.getByRole('dialog')).getByRole('status')).toHaveTextContent('6 of 6')
})

test('shows one article picture without Previous and Next', async () => {
  show('/blog/' + posts[0].slug, '/blog/:slug', <BlogPostPage />)
  await userEvent.click(openers()[0])
  const dialog = screen.getByRole('dialog')
  expect(within(dialog).queryByRole('button', { name: 'Next' })).toBeNull()
  expect(within(dialog).getByRole('link', { name: 'Open the image file' })).toBeInTheDocument()
})
