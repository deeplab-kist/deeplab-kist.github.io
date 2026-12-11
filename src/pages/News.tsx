import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useFadeIn } from '../hooks/useFadeIn'
import { NEWS, PRESS, PUBLICATIONS, newsBadge, researchLink, RESEARCH_AREAS, RESEARCH_TOPICS } from '../data'
import HeroPattern from '../components/HeroPattern'

const CATEGORIES = ['All', 'Research', 'Awards', 'Lab life']

function PageHeader() {
  return (
    <section
      className="relative overflow-hidden py-12 md:py-20"
      style={{ background: 'linear-gradient(135deg, #001f5a 0%, #003087 100%)' }}
    >
      <HeroPattern />
      <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-10">
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-blue-300 mb-3">DEEP Laboratory</p>
        <h1 className="text-[28px] md:text-4xl font-bold text-white mb-4">Gallery &amp; News <span lang="ko" className="block md:inline text-[18px] md:text-2xl font-semibold text-blue-200 md:ml-2">갤러리·언론 보도</span></h1>
        <p className="text-blue-200 max-w-2xl leading-relaxed">
          Moments from the Digital Engineering for Electrode Processing Laboratory — press coverage, publications,
          awards, team milestones, and lab life.
        </p>
      </div>
    </section>
  )
}

function NewsGrid({ items }: { items: typeof NEWS }) {
  const { ref, visible } = useFadeIn()

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {items.map((item) => {
        const { color, label } = newsBadge(item.category)
        return (
          <Link
            key={item.id}
            to={`/gallery/${item.slug}`}
            className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
          >
            {/* Photo */}
            <div className="relative h-48 bg-gray-100 overflow-hidden">
              {item.photos[0] ? (
                <img
                  src={item.photos[0].src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-[11px] font-medium text-gray-400 tracking-wide uppercase">Photo coming soon</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute top-3 left-3">
                <span
                  className="text-[10px] font-bold px-2.5 py-1 rounded-full text-white"
                  style={{ backgroundColor: color }}
                >
                  {label}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-1">
              <p className="text-[11px] text-gray-400 font-medium mb-2">{item.date}</p>
              <h3
                className="text-sm font-semibold text-gray-900 leading-snug mb-3 flex-1 transition-colors duration-150"
                style={{ color: undefined }}
              >
                <span className="group-hover:text-[#003087] transition-colors duration-150">{item.title}</span>
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{item.excerpt}</p>
              <div className="mt-4 flex items-center gap-1 text-xs font-medium text-[#003087] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                Read more
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </Link>
        )
      })}
    </div>
  )
}

// Research pages that list the paper behind a press item
function areasFor(paperId: string) {
  return [...RESEARCH_AREAS, ...RESEARCH_TOPICS].filter((a) => a.publicationIds.includes(paperId)).flatMap((a) => researchLink(a.id))
}

function PressSection() {
  return (
    <section lang="ko" className="py-12 md:py-16 bg-white">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#003087] mb-2">In the News</p>
        <h2 className="text-2xl md:text-[28px] font-bold text-gray-900 mb-8">언론 보도</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PRESS.map((p) => {
            const paper = PUBLICATIONS.find((x) => x.id === p.paperId)
            const areas = areasFor(p.paperId)
            return (
              <article key={p.id} className="flex flex-col sm:flex-row gap-5 p-5 md:p-6 rounded-xl border border-gray-200 bg-white">
                {paper?.coverImage && (
                  <a href={paper.link} target="_blank" rel="noopener noreferrer" className="sm:w-40 flex-shrink-0 rounded-lg overflow-hidden bg-gray-50 border border-gray-100 self-start">
                    <img src={paper.coverImage} alt={`${paper.journal} 논문 그림`} className="w-full h-36 sm:h-32 object-contain" loading="lazy" />
                  </a>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] text-gray-400 font-medium tabular-nums mb-1.5">{p.date.replace(/-/g, '.')}</p>
                  <h3 className="text-[16px] md:text-[17px] font-bold text-gray-900 leading-snug break-keep mb-2">{p.title}</h3>
                  <p className="text-[14px] text-gray-600 leading-relaxed break-keep mb-3">{p.summary}</p>
                  <ul className="space-y-1.5 mb-3">
                    {p.articles.map((a) => (
                      <li key={a.href} className="text-[13px] leading-snug">
                        <a href={a.href} target="_blank" rel="noopener noreferrer" className="text-[#003087] hover:underline">
                          <span className="font-semibold">{a.outlet}</span> · {a.title} ↗
                        </a>
                      </li>
                    ))}
                  </ul>
                  {(paper || areas.length > 0) && (
                    <p className="text-[13px] text-gray-500 break-keep">
                      {paper && (
                        <a href={paper.link} target="_blank" rel="noopener noreferrer" className="hover:text-[#003087] hover:underline">
                          논문: <span className="italic">{paper.journal}</span> ({paper.year})
                        </a>
                      )}
                      {areas.map((l) => (
                        <span key={l.to}>
                          <span className="mx-2 text-gray-300">|</span>
                          <Link to={`${l.to}/`} className="hover:text-[#003087] hover:underline">관련 연구: {l.label}</Link>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default function News() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All' ? NEWS : NEWS.filter((n) => n.category === activeCategory)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <PageHeader />
      <PressSection />
      <section className="py-12 md:py-20" style={{ backgroundColor: '#F8F9FA' }}>
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          {/* Category filter */}
          <div className="flex items-center justify-between mb-7 md:mb-10 flex-wrap gap-4">
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-gray-400">
              {filtered.length} item{filtered.length !== 1 ? 's' : ''}
            </p>
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded text-sm font-medium transition-all duration-150 ${
                    activeCategory === cat
                      ? 'bg-[#003087] text-white shadow-sm'
                      : 'bg-white border border-gray-200 text-gray-600 hover:border-[#003087]/30 hover:text-[#003087]'
                  }`}
                >
                  {cat === 'All' ? cat : newsBadge(cat).label}
                </button>
              ))}
            </div>
          </div>

          {filtered.length > 0 ? (
            <NewsGrid items={filtered} />
          ) : (
            <div className="text-center py-12 md:py-20 text-gray-400 text-sm">Nothing in this category yet.</div>
          )}
        </div>
      </section>
    </>
  )
}
