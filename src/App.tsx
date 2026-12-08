import { HashRouter, Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import NotFound from './pages/NotFound'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Research from './pages/Research'
import ResearchOverview from './pages/ResearchOverview'
import ResearchAreaDetail from './pages/ResearchAreaDetail'
import Team from './pages/Team'
import Publications from './pages/Publications'
import News from './pages/News'
import NewsDetail from './pages/NewsDetail'
import Contact from './pages/Contact'
import Join from './pages/Join'
import { RESEARCH_PILLARS } from './data/researchPillars'

const TITLES: [RegExp, string][] = [
  [/^\/research\/areas/, 'Research Areas'],
  [/^\/research/, 'Research Overview'],
  [/^\/team/, 'Our Team'],
  [/^\/publications/, 'Publications'],
  [/^\/gallery/, 'Gallery'],
  [/^\/contact/, 'Contact'],
  [/^\/join/, 'Join Us'],
]

function PageTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    const hit = TITLES.find(([re]) => re.test(pathname))
    document.title = hit ? `${hit[1]} | DEEP Laboratory, KIST` : 'DEEP Laboratory | KIST'
  }, [pathname])
  return null
}

// The Gallery used to live at /news; old links keep working.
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
    <HashRouter>
      <PageTitle />
      <div className="min-h-screen bg-white flex flex-col">
        <Nav />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/research" element={<ResearchOverview />} />
            <Route path="/research/areas" element={<Research />} />
            <Route path="/research/areas/:id" element={<ResearchAreaDetail />} />
            <Route path="/research/:slug" element={<FieldRedirect />} />
            <Route path="/team" element={<Team />} />
            <Route path="/publications" element={<Publications />} />
            <Route path="/gallery" element={<News />} />
            <Route path="/gallery/:slug" element={<NewsDetail />} />
            <Route path="/news" element={<Navigate to="/gallery" replace />} />
            <Route path="/news/:slug" element={<GalleryRedirect />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/join" element={<Join />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  )
}
