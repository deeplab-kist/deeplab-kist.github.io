import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { PUBLICATIONS, PRESS } from '../data'
import HeroPattern from './HeroPattern'
import Authors, { AuthorMarks } from './Authors'

// Shared template for every research detail page (the research areas and topics
// at /research/areas/:id):
// key summary → representative figure(s) → description → related publications.

export interface DetailFigure {
  src: string
  title?: string
  caption: string
}

interface Nav {
  to: string
  label: string
}

export interface DetailLayoutProps {
  back: Nav
  eyebrow: string
  title: string
  highlights: string[]
  lead: string
  ko?: { title: string; text: string }
  summary: (string | { value: string; text: string })[]
  figures: DetailFigure[]
  description: { heading?: string; text: string }[]
  publicationIds: string[]
  prev: Nav
  next: Nav
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 mb-5 md:mb-6 text-[20px] md:text-[24px] font-bold tracking-[-0.01em] text-gray-900">
      <span className="w-1 h-5 md:h-6 rounded-full bg-gradient-to-b from-[#003087] to-[#06b6d4]" aria-hidden="true" />
      {children}
    </h2>
  )
}

export default function DetailLayout(p: DetailLayoutProps) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [p.title])

  const pubs = p.publicationIds
    .map((id) => PUBLICATIONS.find((x) => x.id === id))
    .filter((x): x is (typeof PUBLICATIONS)[number] => Boolean(x))

  const tiles = p.summary.filter((s) => typeof s !== 'string')
  const points = p.summary.filter((s) => typeof s === 'string')

  return (
    <>
      {/* Header — same column as the text below */}
      <section
        className="relative overflow-hidden py-10 md:py-16"
        style={{ background: 'linear-gradient(135deg, #001f5a 0%, #003087 100%)' }}
      >
        <HeroPattern />
        <div className="relative z-10 max-w-screen-lg mx-auto px-6 lg:px-10">
          <Link to={p.back.to} className="inline-block text-[13px] font-medium text-blue-200 hover:text-white mb-6 md:mb-8">
            ← {p.back.label}
          </Link>
          <p className="text-[12px] md:text-[13px] font-bold tracking-[0.14em] uppercase text-[#67e8f9] mb-3">{p.eyebrow}</p>
          <h1 className="text-[28px] md:text-[42px] font-bold text-white leading-[1.2] tracking-[-0.02em] text-balance">{p.title}{p.ko && <span lang="ko" className="block mt-2 text-[17px] md:text-[22px] font-semibold text-blue-200 tracking-normal">{p.ko.title}</span>}</h1>
          <ul className="mt-6 md:mt-8 flex flex-col md:flex-row md:flex-wrap gap-2.5 md:gap-2">
            {p.highlights.map((h) => (
              <li key={h} className="md:rounded-full md:border md:border-white/20 md:bg-white/[0.08] md:px-3.5 md:py-2 flex items-center gap-2 text-[14px] md:text-[13px] text-blue-50 leading-snug">
                <span className="w-1.5 h-1.5 rounded-full bg-[#67e8f9] flex-shrink-0" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-screen-lg mx-auto px-6 lg:px-10 space-y-14 md:space-y-20">
          {/* 1. Key summary */}
          <div>
            <SectionTitle>Key Summary</SectionTitle>
            <div className="rounded-2xl bg-[#f0f4fb] p-5 md:p-8">
              <p className="text-[17px] md:text-[20px] font-semibold text-gray-900 leading-snug text-pretty">{p.lead}</p>
              {tiles.length > 0 && (
                <dl className="mt-5 md:mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  {tiles.map((s) => (
                    <div key={s.value} className="rounded-xl bg-white p-4 md:p-5">
                      <dt className="text-[20px] md:text-[24px] font-bold tracking-[-0.01em] text-[#003087]">{s.value}</dt>
                      <dd className="mt-1 text-[14px] md:text-[15px] text-gray-700 leading-relaxed text-pretty">{s.text}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {points.length > 0 && (
                <ul className="mt-4 md:mt-5 space-y-3">
                  {points.map((s) => (
                    <li key={s} className="flex items-start gap-3 text-[15px] md:text-[16px] text-gray-700 leading-relaxed">
                      <span className="mt-[9px] md:mt-[10px] w-1.5 h-1.5 rounded-full bg-[#003087] flex-shrink-0" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              )}
              {p.ko && (
                <div lang="ko" className="mt-5 md:mt-6 pt-4 md:pt-5 border-t border-[#003087]/10">
                  <h2 className="text-[12px] font-bold tracking-[0.08em] text-[#003087] mb-1.5">국문 요약 · {p.ko.title}</h2>
                  <p className="text-[14.5px] md:text-[15px] text-gray-600 leading-relaxed break-keep">{p.ko.text}</p>
                </div>
              )}
            </div>
          </div>

          {/* 2. Research figure(s) — full width, original proportions */}
          {p.figures.length > 0 && (
            <div>
              <SectionTitle>{p.figures.length > 1 ? 'Representative Figures' : 'Representative Figure'}</SectionTitle>
              <div className="space-y-6 md:space-y-8">
                {p.figures.map((f, i) => (
                  <figure key={f.src} className="rounded-2xl border border-gray-200 overflow-hidden bg-white">
                    <div className="p-4 md:p-7">
                      {f.title && <h3 className="mb-4 md:mb-5 text-[16px] md:text-[18px] font-bold text-gray-900">{f.title}</h3>}
                      {/* Opens the full-size image — the data figures are dense. (Small SVGs are inlined as data: URLs, which browsers won't open.) */}
                      <a href={f.src.startsWith('data:') ? undefined : f.src} target="_blank" rel="noopener noreferrer" className="block [&[href]]:cursor-zoom-in" aria-label={`Open full-size figure: ${f.title ?? f.caption}`}>
                        <img src={f.src} alt={f.caption || f.title} className="block mx-auto w-auto h-auto max-w-full max-h-[760px]" loading="lazy" />
                      </a>
                    </div>
                    <figcaption className="px-4 md:px-7 py-4 bg-[#f8fafc] border-t border-gray-200 text-[13.5px] md:text-[14.5px] text-gray-600 leading-relaxed text-pretty">
                      <span className="font-bold text-[#003087]">Figure {i + 1}. </span>
                      {f.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          {/* 3. In detail — headings on the left, text on the right */}
          <div>
            <SectionTitle>In Detail</SectionTitle>
            <div className={p.description.some((d) => d.heading) ? 'divide-y divide-gray-200 border-y border-gray-200' : 'space-y-5'}>
              {p.description.map((d, i) =>
                d.heading ? (
                  <div key={i} className="py-6 md:py-7 md:grid md:grid-cols-[160px_1fr] md:gap-8">
                    <h3 className="mb-2 md:mb-0 text-[16px] md:text-[17px] font-bold text-[#003087] md:leading-[1.8]">{d.heading}</h3>
                    <p className="text-[16px] md:text-[17px] text-gray-700 leading-[1.75] md:leading-[1.8] text-pretty">{d.text}</p>
                  </div>
                ) : (
                  <p key={i} className="text-[16px] md:text-[17px] text-gray-700 leading-[1.75] md:leading-[1.8] text-pretty">{d.text}</p>
                ),
              )}
            </div>
          </div>

          {/* 4. Related publications */}
          <div>
            <SectionTitle>Related Publications</SectionTitle>
            {pubs.length ? (
              <div className="space-y-3 md:space-y-4">
                {pubs.map((pub) => (
                  <div key={pub.id}>
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block p-5 md:p-6 bg-white rounded-xl border border-gray-200 hover:border-[#003087]/30 hover:shadow-md transition-all duration-200"
                  >
                    <p className="mb-1.5 text-[13px] text-gray-500">
                      <span className="font-semibold italic text-[#003087]">{pub.journal}</span>
                      {pub.volume && <> {pub.volume}</>} ({pub.year})
                    </p>
                    <h3 className="text-[15px] md:text-[17px] font-semibold text-gray-900 group-hover:text-[#003087] leading-snug text-pretty mb-2">{pub.title}</h3>
                    <p className="text-[13px] text-gray-500 leading-relaxed"><Authors text={pub.authors} /></p>
                  </a>
                  {PRESS.filter((x) => x.paperId === pub.id).map((x) => (
                    <p key={x.id} lang="ko" className="mt-2 px-1 text-[13px] text-gray-500 break-keep">
                      <span className="font-semibold text-gray-600">언론 보도</span>{' '}
                      {x.articles.map((a, i) => (
                        <span key={a.href}>
                          {i > 0 && <span className="mx-1.5 text-gray-300">·</span>}
                          <a href={a.href} target="_blank" rel="noopener noreferrer" className="text-[#003087] hover:underline">{a.outlet} ↗</a>
                        </span>
                      ))}
                      <span className="mx-1.5 text-gray-300">·</span>
                      <Link to="/gallery/" className="text-[#003087] hover:underline">요약 보기</Link>
                    </p>
                  ))}
                  </div>
                ))}
                <AuthorMarks />
              </div>
            ) : (
              <p className="text-[15px] text-gray-500">Publications from this topic will be listed here as they appear.</p>
            )}
          </div>

          {/* Prev / next */}
          <div className="grid grid-cols-2 gap-4 pt-7 border-t border-gray-200">
            <Link to={p.prev.to} className="text-[14px] md:text-[15px] font-semibold text-gray-800 hover:text-[#003087]">
              <span className="block mb-1 text-[12px] font-medium text-gray-500">← Previous</span>
              {p.prev.label}
            </Link>
            <Link to={p.next.to} className="text-right text-[14px] md:text-[15px] font-semibold text-gray-800 hover:text-[#003087]">
              <span className="block mb-1 text-[12px] font-medium text-gray-500">Next →</span>
              {p.next.label}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
