/*
Program name : App.jsx
Description  : Route portfolio pages and synchronize browser metadata.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Connect router and page shell     EPPE
*/

import { lazy, Suspense, useContext, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ThemeContext, ThemeProvider } from './context/ThemeContext'
import { navLinks, titleForPath } from './data/navLinks'
import { routerBasename } from './utils/assetUrl'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import WorkPage from './pages/WorkPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

// Load the larger secondary routes on demand.
const pages = {
  '/': HomePage, '/work': WorkPage, '/about': AboutPage, '/contact': ContactPage,
  '/gallery': lazy(() => import('./pages/GalleryPage')),
  '/guestbook': lazy(() => import('./pages/GuestbookPage')),
  '/credits': lazy(() => import('./pages/CreditsPage')),
}

// Update the browser chrome and render the requested page.
export function PortfolioContent() {
  const { pathname } = useLocation()
  const { theme } = useContext(ThemeContext)
  useEffect(() => {
    document.title = titleForPath(pathname)
    window.scrollTo(0, 0)
  }, [pathname])
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#0F1520' : '#F3F5F8'
  }, [theme])
  return <><Header />
    <main id="main" tabIndex={-1} className="wrap section">
      <Suspense fallback={<p role="status">Loading page</p>}>
        <Routes>
          {navLinks.map(({ path }) => {
            const Page = pages[path]
            return <Route key={path} path={path} element={<Page />} />
          })}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </main>
    <Footer />
  </>
}

// Configure browser history for either deployment.
export default function App() {
  return <ThemeProvider><BrowserRouter basename={routerBasename()}><PortfolioContent /></BrowserRouter></ThemeProvider>
}
