/*
Program name : withLogger.test.jsx
Description  : Check view logging and forwarded component props.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { withLogger } from './withLogger'

// Rerender to ensure a prop update does not trigger a second mount log.
it('logs once and passes props', () => {
  const info = vi.spyOn(console, 'info').mockImplementation(() => {})
  const Logged = withLogger(({ title }) => <h1>{title}</h1>, 'Home')
  const view = render(<Logged title="Portfolio" />)
  view.rerender(<Logged title="My work" />)
  expect(screen.getByRole('heading')).toHaveTextContent('My work')
  expect(info).toHaveBeenCalledExactlyOnceWith('[view] Home')
})
