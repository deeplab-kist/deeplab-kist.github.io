import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PRESS, PUBLICATIONS, researchLink, RESEARCH_AREAS, RESEARCH_TOPICS } from '../data'
import HeroPattern from '../components/HeroPattern'

// /news — press coverage of the lab's papers (PRESS in src/data/index.ts). Photos and events are on /gallery.

// Research pages that list the paper behind a press item
function areasFor(paperId: string) {
  return [...RESEARCH_AREAS, ...RESEARCH_TOPICS].filter((a) => a.publicationIds.includes(paperId)).flatMap((a) => researchLink(a.id))
}

function PressSection() {
  return (
    <section lang="ko" className="py-12 md:py-16" style={{ backgroundColor: '#F8F9FA' }}>
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 max-w-4xl">
          {PRESS.map((p) => {
            const paper = PUBLICATIONS.find((x) => x.id === p.paperId)
            const areas = areasFor(p.paperId)
            return (
              <article key={p.id} className="flex flex-col sm:flex-row gap-5 p-5 md:p-6 rounded-xl border border-gray-200 bg-white">
                {paper?.coverImage && (
                  <a href={paper.link} target="_blank" rel="noopener noreferrer" className="sm:w-56 flex-shrink-0 rounded-lg overflow-hidden bg-gray-50 border border-gray-100 self-start">
                    <img src={paper.coverImage} alt={`${paper.journal} 논문 그림`} className="w-full h-40 sm:h-44 object-contain" loading="lazy" />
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

export default function Press() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <section className="relative overflow-hidden py-12 md:py-20" style={{ background: 'linear-gradient(135deg, #001f5a 0%, #003087 100%)' }}>
        <HeroPattern />
        <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-10">
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-blue-300 mb-3">DEEP Laboratory</p>
          <h1 className="text-[28px] md:text-4xl font-bold text-white mb-4">
            News <span lang="ko" className="block md:inline text-[18px] md:text-2xl font-semibold text-blue-200 md:ml-2">언론 보도</span>
          </h1>
          <p className="text-blue-200 max-w-2xl leading-relaxed text-pretty">
            Research from the Digital Engineering for Electrode Processing Laboratory in the press: a short summary of each story, with the original articles and the related paper.
          </p>
        </div>
      </section>
      <PressSection />
    </>
  )
}
