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
2026-12-10    Link filter, privacy and SEO      EPPE
2026-12-10    Add offer and blog routes         EPPE
2026-12-10    Let Privacy use full-width bands  EPPE
2026-12-10    Give Privacy the plain layout     EPPE
2026-12-11    Remove gallery and guestbook      EPPE
2026-12-12    Add the case study route          EPPE
2026-12-12    Reserve a screen while loading    EPPE
2026-12-12    Add the service page route       EPPE
2026-12-13    Group the work by type            EPPE
2026-12-13    Add back to top, fix bar colour   EPPE
2026-12-13    Let Work run full width           EPPE
*/

import { lazy, Suspense, useState, useCallback, useMemo, useTransition, useContext, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useSearchParams } from 'react-router-dom'
import { ThemeContext, ThemeProvider } from './context/ThemeContext'
import { navLinks, titleForPath } from './data/navLinks'
import { routerBasename } from './utils/assetUrl'
import { projects } from './data/projects'
import { filterProjects, categories, kinds } from './utils/filterProjects'
import { withLogger } from './hoc/withLogger'
import { useSeo } from './hooks/useSeo'
import Header from './components/Header'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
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
  '/services': lazy(() => import('./pages/ServicesPage')),
  '/blog': lazy(() => import('./pages/BlogPage')),
  '/sample-fix': lazy(() => import('./pages/SampleFixPage')),
  '/credits': lazy(() => import('./pages/CreditsPage')),
  '/privacy': lazy(() => import('./pages/PrivacyPage')),
}

// Wrap pages once to preserve component identity on state changes.
const pages = Object.fromEntries(navLinks.map(({ path, label }) => [path, withLogger(components[path], label)]))

const BlogPostPage = lazy(() => import('./pages/BlogPostPage'))
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'))
const ServicePage = lazy(() => import('./pages/ServicePage'))
// These pages draw their own full-width bands.
const widePages = ['/', '/work', '/services', '/blog', '/sample-fix', '/about', '/contact']

// Update the browser chrome and render the requested page.
export function PortfolioContent() {
  // The Work filter lives in the address, so a filtered list can be linked.
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category')
  const known = Object.hasOwn(kinds, category ?? '') || categories.some(([value]) => value === category)
  const filter = known ? category : 'all'
  const [openSlug, setOpenSlug] = useState(null)
  const [isPending, startTransition] = useTransition()
  const filtered = useMemo(() => filterProjects(projects, filter), [filter])
  const handleFilterChange = useCallback(next => startTransition(() => setSearchParams(next === 'all' ? {} : { category: next }, { replace: true })), [setSearchParams])
  const handleOpenProject = useCallback(slug => setOpenSlug(slug), [])
  const handleCloseProject = useCallback(() => setOpenSlug(null), [])
  const pendingStyle = { opacity: isPending ? 0.6 : 1 }
  const openProject = useMemo(() => projects.find(project => project.slug === openSlug) ?? null, [openSlug])
  const { pathname, hash } = useLocation()
  const { theme } = useContext(ThemeContext)
  useEffect(() => {
    document.title = titleForPath(pathname)
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView?.()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  useSeo(pathname, hash)
  const path = pathname.replace(/\/$/, '') || '/'
  const isWide = widePages.includes(path) || path.startsWith('/blog/') || path.startsWith('/work/') || path.startsWith('/services/')
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#0B1322' : '#F7F5F2'
  }, [theme])
  return <><Header />
    <main id="main" tabIndex={-1} className={isWide ? 'wide' : 'wrap section'}>
      <Suspense fallback={<div className="page-loading" role="status">Loading page</div>}>
        <Routes>
          {navLinks.map(({ path }) => {
            const Page = pages[path]
            let element = <Page />
            if (path === '/work') element = <Page projects={filtered} totalCount={projects.length} filter={filter} onFilterChange={handleFilterChange} isPending={isPending} listStyle={pendingStyle} onOpenProject={handleOpenProject} />
            return <Route key={path} path={path} element={element} />
          })}
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </main>
    <Footer />
    <BackToTop />
    <Modal isOpen={openProject !== null} onClose={handleCloseProject} title={openProject ? openProject.title : ''}>
      {openProject ? <ProjectDetails project={openProject} /> : null}
    </Modal>
  </>
}

// Configure browser history for either deployment.
export default function App() {
  return <ThemeProvider><BrowserRouter basename={routerBasename()}><PortfolioContent /></BrowserRouter></ThemeProvider>
}
