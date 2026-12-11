import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import HeroPattern from '../components/HeroPattern'
import { PI_DATA, PI_KO } from '../data/pi'
import { PISection } from './Team'

// /pi — Dr. Jung-Keun Yoo's own page. Korean name in the heading so that searches for "유정근" land here;
// then the English profile (same block as on /team), then a short Korean introduction.

export default function PI() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <section className="relative overflow-hidden py-12 md:py-16" style={{ background: 'linear-gradient(135deg, #001f5a 0%, #003087 100%)' }}>
        <HeroPattern />
        {/* The photo is in the profile just below */}
        <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#67e8f9] mb-2">Principal Investigator</p>
            <h1 className="text-[28px] md:text-[40px] font-bold text-white leading-tight">
              {PI_DATA.nameKo} 박사
              <span className="block text-[17px] md:text-[22px] font-semibold text-blue-200 mt-1">Jung-Keun Yoo, Ph.D.</span>
            </h1>
            <p className="mt-3 text-blue-100 text-[14px] md:text-[16px] break-keep">KIST 에너지저장연구센터 책임연구원 · DEEP Lab 연구책임자</p>
          </div>
        </div>
      </section>

      <PISection onProfilePage />

      <section lang="ko" className="py-12 md:py-16 bg-[#f7f9fc] border-t border-gray-100">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-3 mb-6 md:mb-8">
            <h2 className="text-2xl font-bold text-gray-900">소개</h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          {/* Lead */}
          <p className="text-[19px] md:text-[23px] font-bold text-gray-900 leading-snug break-keep">{PI_KO.lead}</p>
          <p className="mt-4 text-[16px] md:text-[17px] text-gray-600 leading-[1.8] break-keep max-w-3xl">{PI_KO.focus}</p>

          {/* Research keywords */}
          <ul className="mt-6 flex flex-wrap gap-2">
            {PI_KO.keywords.map((k) => (
              <li key={k} className="px-3.5 py-1.5 rounded-full text-[13.5px] font-medium bg-white border border-[#003087]/15 text-[#003087]">
                {k}
              </li>
            ))}
          </ul>

          {/* Career and education */}
          <dl className="mt-8 space-y-2 text-[14.5px] md:text-[15px] leading-relaxed break-keep">
            <div className="flex gap-3">
              <dt className="w-10 flex-shrink-0 font-bold text-[#003087]">경력</dt>
              <dd className="text-gray-700">{PI_KO.career.map((c) => c.text.replace(/ \(.*\)$/, '')).join(' · ')}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-10 flex-shrink-0 font-bold text-[#003087]">학력</dt>
              <dd className="text-gray-700">{PI_KO.education.map((e) => e.text).join(' · ')}</dd>
            </div>
          </dl>

          <p className="mt-8 text-[14.5px]">
            <Link to="/team" className="text-[#003087] font-semibold hover:underline">연구실 구성원 보기 →</Link>
            <span className="mx-3 text-gray-300">|</span>
            <Link to="/publications" className="text-[#003087] font-semibold hover:underline">논문 목록 →</Link>
          </p>
        </div>
      </section>
    </>
  )
}
