/*
Program name : entry-server.jsx
Description  : Render one route to HTML at build time.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-13

History
Date          Description                       Programmer name
2026-12-13    Initial Implementation            EPPE
*/

import { StrictMode } from 'react'
import { prerenderToNodeStream } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import { PortfolioContent } from './App'
import { ThemeProvider } from './context/ThemeContext'
import { routerBasename } from './utils/assetUrl'

// Wait for the lazy page to load, then return the finished markup of one address.
export async function render(route) {
  const base = routerBasename()
  const location = base === '/' ? route : base + route
  let failure = null
  // One very large chunk size keeps every section in place instead of moving it behind a script.
  const { prelude } = await prerenderToNodeStream(
    <StrictMode><ThemeProvider><StaticRouter basename={base} location={location}><PortfolioContent /></StaticRouter></ThemeProvider></StrictMode>,
    { progressiveChunkSize: Infinity, onError: error => { failure = error } },
  )
  let html = ''
  prelude.setEncoding('utf8')
  for await (const chunk of prelude) html += chunk
  if (failure) throw failure
  return html
}
