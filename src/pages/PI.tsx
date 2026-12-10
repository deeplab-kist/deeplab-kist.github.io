import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import HeroPattern from '../components/HeroPattern'
import { PI_DATA, PI_KO } from '../data/pi'
import { PISection } from './Team'

// /pi — Dr. Jung-Keun Yoo's own page, Korean first, so that searches for "유정근" or
// "KIST 유정근" land here. The English profile below is the same block as on /team.

function Timeline({ title, items }: { title: string; items: { period: string; text: string }[] }) {
  return (
    <div>
      <h3 className="text-[13px] font-bold tracking-[0.08em] text-[#003087] mb-4">{title}</h3>
      <ol className="relative border-l-2 border-[#003087]/15 ml-1.5 space-y-5">
        {items.map((it) => (
          <li key={it.text} className="pl-5 relative">
            <span className="absolute -left-[7px] top-[7px] w-3 h-3 rounded-full bg-white border-2 border-[#003087]" aria-hidden="true" />
            <p className="text-[13px] font-semibold text-gray-400 tabular-nums">{it.period}</p>
            <p className="text-[15px] md:text-[16px] text-gray-800 leading-snug break-keep">{it.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function PI() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <section className="relative overflow-hidden py-12 md:py-16" style={{ background: 'linear-gradient(135deg, #001f5a 0%, #003087 100%)' }}>
        <HeroPattern />
        <div className="relative z-10 max-w-screen-lg mx-auto px-6 lg:px-10 flex items-center gap-6 md:gap-10">
          <img
            src={PI_DATA.photo}
            alt={`${PI_DATA.nameKo} 박사`}
            className="w-24 sm:w-32 md:w-40 aspect-square flex-shrink-0 rounded-2xl object-cover [object-position:50%_20%] border-2 border-white/20"
          />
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

      <section lang="ko" className="py-12 md:py-16 bg-white">
        <div className="max-w-screen-lg mx-auto px-6 lg:px-10">
          {/* Lead */}
          <p className="text-[19px] md:text-[23px] font-bold text-gray-900 leading-snug break-keep">{PI_KO.lead}</p>
          <p className="mt-4 text-[16px] md:text-[17px] text-gray-600 leading-[1.8] break-keep max-w-3xl">{PI_KO.focus}</p>

          {/* Research keywords */}
          <ul className="mt-6 flex flex-wrap gap-2">
            {PI_KO.keywords.map((k) => (
              <li key={k} className="px-3.5 py-1.5 rounded-full text-[13.5px] font-medium bg-[#003087]/[0.07] text-[#003087]">
                {k}
              </li>
            ))}
          </ul>

          {/* Career and education */}
          <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 rounded-2xl bg-[#f0f4fb] p-6 md:p-9">
            <Timeline title="경력" items={PI_KO.career} />
            <Timeline title="학력" items={PI_KO.education} />
          </div>

          <p className="mt-8 text-[14.5px]">
            <Link to="/team" className="text-[#003087] font-semibold hover:underline">연구실 구성원 보기 →</Link>
            <span className="mx-3 text-gray-300">|</span>
            <Link to="/publications" className="text-[#003087] font-semibold hover:underline">논문 목록 →</Link>
          </p>
        </div>
      </section>

      <PISection onProfilePage />
    </>
  )
}
