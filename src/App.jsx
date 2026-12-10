/*
Program name : App.jsx
Description  : Route portfolio pages and synchronize browser metadata.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Connect router and page shell     EPPE
2026-12-10    Connect Work state and filters    EPPE
2026-12-10    Open project details modal        EPPE
*/

import { lazy, Suspense, useState, useCallback, useMemo, useTransition, useContext, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ThemeContext, ThemeProvider } from './context/ThemeContext'
import { navLinks, titleForPath } from './data/navLinks'
import { routerBasename } from './utils/assetUrl'
import { projects } from './data/projects'
import { filterProjects } from './utils/filterProjects'
import { withLogger } from './hoc/withLogger'
import Header from './components/Header'
import Footer from './components/Footer'
import Modal from './components/Modal'
import ProjectDetails from './components/ProjectDetails'
import HomePage from './pages/HomePage'
import WorkPage from './pages/WorkPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

// Load the larger secondary routes on demand.
const components = {
  '/': HomePage, '/work': WorkPage, '/about': AboutPage, '/contact': ContactPage,
  '/gallery': lazy(() => import('./pages/GalleryPage')),
  '/guestbook': lazy(() => import('./pages/GuestbookPage')),
  '/credits': lazy(() => import('./pages/CreditsPage')),
}

// Wrap pages once to preserve component identity on state changes.
const pages = Object.fromEntries(navLinks.map(({ path, label }) => [path, withLogger(components[path], label)]))

// Update the browser chrome and render the requested page.
export function PortfolioContent() {
  const [filter, setFilter] = useState('all')
  const [openSlug, setOpenSlug] = useState(null)
  const [isPending, startTransition] = useTransition()
  const filtered = useMemo(() => filterProjects(projects, filter), [filter])
  const handleFilterChange = useCallback(next => startTransition(() => setFilter(next)), [])
  const handleOpenProject = useCallback(slug => setOpenSlug(slug), [])
  const handleCloseProject = useCallback(() => setOpenSlug(null), [])
  const pendingStyle = { opacity: isPending ? 0.6 : 1 }
  const openProject = useMemo(() => projects.find(project => project.slug === openSlug) ?? null, [openSlug])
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
            let element = <Page />
            if (path === '/work') element = <Page projects={filtered} totalCount={projects.length} filter={filter} onFilterChange={handleFilterChange} isPending={isPending} listStyle={pendingStyle} onOpenProject={handleOpenProject} />
            if (path === '/') element = <Page onOpenProject={handleOpenProject} />
            return <Route key={path} path={path} element={element} />
          })}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </main>
    <Footer />
    <Modal isOpen={openProject !== null} onClose={handleCloseProject} title={openProject ? openProject.title : ''}>
      {openProject ? <ProjectDetails project={openProject} /> : null}
    </Modal>
  </>
}

// Configure browser history for either deployment.
export default function App() {
  return <ThemeProvider><BrowserRouter basename={routerBasename()}><PortfolioContent /></BrowserRouter></ThemeProvider>
}
