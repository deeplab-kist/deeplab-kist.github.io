import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom'
import { Suspense, useEffect } from 'react'
import NotFound from './pages/NotFound'
import Nav from './components/Nav'
import Footer from './components/Footer'
import { Contact, Home, Join, News, NewsDetail, Press, Publications, Research, ResearchAreaDetail, ResearchOverview, Team, PI } from './routes'
import { metaFor } from './seo'
import { RESEARCH_PILLARS } from './data/researchPillars'

function PageTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    const { title, lang } = metaFor(pathname)
    document.title = title
    document.documentElement.lang = lang ?? 'ko'
  }, [pathname])
  return null
}

// Gallery entries used to live at /news/<slug>; old links keep working. /news itself is now the press page.
function GalleryRedirect() {
  const { slug } = useParams()
  return <Navigate to={`/gallery/${slug}`} replace />
}

// The four fields used to have pages at /research/<slug>; old links open their overview card.
function FieldRedirect() {
  const { slug } = useParams()
  return RESEARCH_PILLARS.some((p) => p.slug === slug) ? <Navigate to={`/research?field=${slug}`} replace /> : <NotFound />
}

export default function App() {
  return (
    <>
      <PageTitle />
      <div className="min-h-screen bg-white flex flex-col">
        <Nav />
        <main className="flex-1">
          <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/research" element={<ResearchOverview />} />
            <Route path="/research/areas" element={<Research />} />
            <Route path="/research/areas/:id" element={<ResearchAreaDetail />} />
            <Route path="/research/:slug" element={<FieldRedirect />} />
            <Route path="/team" element={<Team />} />
            <Route path="/pi" element={<PI />} />
            <Route path="/publications" element={<Publications />} />
            <Route path="/gallery" element={<News />} />
            <Route path="/gallery/:slug" element={<NewsDetail />} />
            <Route path="/news" element={<Press />} />
            <Route path="/news/:slug" element={<GalleryRedirect />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/join" element={<Join />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </>
  )
}
