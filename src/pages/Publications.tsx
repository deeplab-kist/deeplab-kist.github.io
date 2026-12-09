import { useEffect, useState } from 'react'
import { useFadeIn } from '../hooks/useFadeIn'
import { PUBLICATIONS, type Publication } from '../data'
import Authors, { AuthorMarks } from '../components/Authors'
import HeroPattern from '../components/HeroPattern'

const YEARS = [...new Set(PUBLICATIONS.map((p) => p.year))].sort((a, b) => b - a)

const GOOGLE_SCHOLAR_URL =
  'https://scholar.google.com/citations?hl=ko&user=tZx98QoAAAAJ&view_op=list_works&sortby=pubdate'
const ORCID_URL = 'https://orcid.org/0000-0002-9693-649X'

// ── Page header ───────────────────────────────────────────────────────────

function PageHeader() {
  return (
    <section
      className="relative overflow-hidden py-12 md:py-20"
      style={{ background: 'linear-gradient(135deg, #001f5a 0%, #003087 100%)' }}
    >
      <HeroPattern />
      <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-10">
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-blue-300 mb-3">DEEP Laboratory</p>
        <h1 className="text-[28px] md:text-4xl font-bold text-white mb-4">Publications</h1>
        <p className="text-blue-200 max-w-2xl leading-relaxed">
          Selected papers from the DEEP Laboratory. The complete list is on Google Scholar and ORCID.
        </p>
        <div className="flex flex-wrap gap-3 mt-8">
          {[
            { label: 'Google Scholar', href: GOOGLE_SCHOLAR_URL },
            { label: 'ORCID', href: ORCID_URL },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-white/80 hover:text-white border border-white/25 hover:border-white/50 px-4 py-1.5 rounded transition-all duration-150"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Cover image placeholder ───────────────────────────────────────────────

function CoverPlaceholder({ imageSrc }: { imageSrc?: string }) {
  if (imageSrc) {
    return (
      <div
        className="w-14 flex-shrink-0 rounded-lg overflow-hidden border border-gray-100"
        style={{ height: '72px' }}
      >
        <img src={imageSrc} alt="Journal cover" className="w-full h-full object-cover" />
      </div>
    )
  }
  return (
    <div
      className="w-14 flex-shrink-0 rounded-lg overflow-hidden bg-gradient-to-br from-[#f0f4fb] to-[#dde6f5] flex items-center justify-center border border-gray-100"
      style={{ height: '72px' }}
    >
      <svg width="18" height="18" viewBox="0 0 32 32" fill="none" className="text-[#003087]/30">
        <rect x="4" y="3" width="18" height="24" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M9 9h8M9 13h8M9 17h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    </div>
  )
}

// ── Year section row ──────────────────────────────────────────────────────

function YearSection({ year, pubs }: { year: number; pubs: Publication[] }) {
  const { ref, visible } = useFadeIn()

  if (!pubs.length) return null

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      {/* Year header */}
      <div className="flex items-center gap-4 mb-5">
        <h3 className="text-xl font-bold text-[#003087] tabular-nums">{year}</h3>
        <div className="flex-1 h-[2px] rounded-full bg-[#003087]/15" />
        <span className="text-xs text-gray-400 font-medium">
          {pubs.length} paper{pubs.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="space-y-2.5">
        {pubs.map((pub) => (
          <a
            key={pub.id}
            href={pub.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 p-5 bg-white rounded-xl border border-gray-100 hover:border-[#003087]/20 hover:shadow-md transition-all duration-200 cursor-pointer"
          >
            {/* Small thumbnail (falls back to placeholder when no coverImage) */}
            <CoverPlaceholder imageSrc={pub.coverImage} />

            {/* Text */}
            <div className="flex-1 min-w-0">
              <h4 className="text-[15px] font-semibold text-gray-900 group-hover:text-[#003087] transition-colors duration-150 leading-snug mb-1.5 break-words [overflow-wrap:break-word] [word-break:normal]">
                {pub.title}
              </h4>
              <p className="text-sm text-gray-400 mb-1.5 leading-relaxed"><Authors text={pub.authors} /></p>
              <p className="text-[13px] text-gray-500">
                <span className="font-semibold italic text-[#003087]">{pub.journal}</span>
                {pub.volume && <> {pub.volume}</>} ({pub.year})
              </p>
            </div>

            {/* Arrow */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              className="flex-shrink-0 text-gray-200 group-hover:text-[#003087] transition-all duration-200 group-hover:translate-x-0.5"
            >
              <path d="M3 9h12M11 5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        ))}
      </div>
    </div>
  )
}

// ── Publications by year ──────────────────────────────────────────────────

function PublicationList() {
  const [filter, setFilter] = useState<number | 'all'>('all')
  const years = filter === 'all' ? YEARS : [filter as number]

  return (
    <section className="py-12 md:py-20" style={{ backgroundColor: '#F8F9FA' }}>
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8 md:mb-12">
          <h2 className="text-2xl font-bold text-gray-900">Selected Publications</h2>
          {/* Year filter pills */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-1.5 rounded text-sm font-medium transition-all duration-150 ${
                filter === 'all'
                  ? 'bg-[#003087] text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-[#003087]/30 hover:text-[#003087]'
              }`}
            >
              All
            </button>
            {YEARS.map((y) => (
              <button
                key={y}
                onClick={() => setFilter(y)}
                className={`px-4 py-1.5 rounded text-sm font-medium transition-all duration-150 ${
                  filter === y
                    ? 'bg-[#003087] text-white'
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-[#003087]/30 hover:text-[#003087]'
                }`}
              >
                {y}
              </button>
            ))}
          </div>
        </div>

        <AuthorMarks className="-mt-3 md:-mt-6 mb-8" />

        {/* Year sections */}
        <div className="space-y-12">
          {years.map((year) => (
            <YearSection key={year} year={year} pubs={PUBLICATIONS.filter((p) => p.year === year)} />
          ))}
        </div>

        {/* View All button */}
        <div className="mt-9 md:mt-14 flex justify-center">
          <a
            href={GOOGLE_SCHOLAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 bg-[#003087] text-white text-sm font-semibold rounded hover:bg-[#002070] transition-colors duration-200"
          >
            View All on Google Scholar
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 8h12M10 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────

export default function Publications() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <PageHeader />
      <PublicationList />
    </>
  )
}
