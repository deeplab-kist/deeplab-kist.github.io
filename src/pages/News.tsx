import { useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useFadeIn } from '../hooks/useFadeIn'
import { NEWS, newsBadge } from '../data'
import HeroPattern from '../components/HeroPattern'

const CATEGORIES = ['All', 'Research', 'Awards', 'Lab life']
const PAGE_SIZE = 12

function PageHeader() {
  return (
    <section
      className="relative overflow-hidden py-12 md:py-20"
      style={{ background: 'linear-gradient(135deg, #001f5a 0%, #003087 100%)' }}
    >
      <HeroPattern />
      <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-10">
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-blue-300 mb-3">DEEP Laboratory</p>
        <h1 className="text-[28px] md:text-4xl font-bold text-white mb-4">Gallery <span lang="ko" className="block md:inline text-[18px] md:text-2xl font-semibold text-blue-200 md:ml-2">갤러리</span></h1>
        <p className="text-blue-200 max-w-2xl leading-relaxed text-pretty">
          Moments from the Digital Engineering for Electrode Processing Laboratory: conferences, awards, team milestones, and lab life.
        </p>
        <Link to="/news/" className="inline-block mt-4 text-[14px] font-semibold text-white hover:text-blue-100">
          Press coverage · <span lang="ko">언론 보도</span> →
        </Link>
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

function Pagination({ page, pageCount, onChange }: { page: number; pageCount: number; onChange: (page: number) => void }) {
  if (pageCount <= 1) return null
  const arrow =
    'w-9 h-9 rounded border border-gray-200 bg-white text-gray-600 hover:border-[#003087]/30 hover:text-[#003087] disabled:opacity-40 disabled:pointer-events-none transition-colors duration-150'
  return (
    <nav aria-label="Gallery pages" className="mt-10 md:mt-14 flex items-center justify-center gap-2 flex-wrap">
      <button onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="Previous page" className={arrow}>
        ‹
      </button>
      {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          onClick={() => onChange(n)}
          aria-label={`Page ${n}`}
          aria-current={n === page ? 'page' : undefined}
          className={`w-9 h-9 rounded text-sm font-medium transition-colors duration-150 ${
            n === page
              ? 'bg-[#003087] text-white shadow-sm'
              : 'bg-white border border-gray-200 text-gray-600 hover:border-[#003087]/30 hover:text-[#003087]'
          }`}
        >
          {n}
        </button>
      ))}
      <button onClick={() => onChange(page + 1)} disabled={page === pageCount} aria-label="Next page" className={arrow}>
        ›
      </button>
    </nav>
  )
}

export default function News() {
  // Category and page live in the address (/gallery?category=Awards&page=2), so the
  // browser's Back button returns to the same page after opening a card.
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryParam = searchParams.get('category') ?? 'All'
  const activeCategory = CATEGORIES.includes(categoryParam) ? categoryParam : 'All'
  const listRef = useRef<HTMLDivElement>(null)

  const filtered = activeCategory === 'All' ? NEWS : NEWS.filter((n) => n.category === activeCategory)
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const page = Math.min(pageCount, Math.max(1, Math.floor(Number(searchParams.get('page'))) || 1))
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const show = (category: string, nextPage: number) => {
    const params: Record<string, string> = {}
    if (category !== 'All') params.category = category
    if (nextPage > 1) params.page = String(nextPage)
    setSearchParams(params)
  }
  const goToPage = (n: number) => {
    show(activeCategory, n)
    listRef.current?.scrollIntoView({ block: 'start' })
  }

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <PageHeader />
      <section className="py-12 md:py-20" style={{ backgroundColor: '#F8F9FA' }}>
        <div ref={listRef} className="max-w-screen-xl mx-auto px-6 lg:px-10 scroll-mt-28">
          {/* Category filter */}
          <div className="flex items-center justify-between mb-7 md:mb-10 flex-wrap gap-4">
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-gray-400">
              {filtered.length} item{filtered.length !== 1 ? 's' : ''}
            </p>
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => show(cat, 1)}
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
            <>
              <NewsGrid key={`${activeCategory}-${page}`} items={pageItems} />
              <Pagination page={page} pageCount={pageCount} onChange={goToPage} />
            </>
          ) : (
            <div className="text-center py-12 md:py-20 text-gray-400 text-sm">Nothing in this category yet.</div>
          )}
        </div>
      </section>
    </>
  )
}
