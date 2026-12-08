import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { createPortal } from 'react-dom'
import '@fontsource-variable/noto-sans-kr' // even Korean weights on every OS (popup only)
import platesImage from '../imports/popup-electrode-plates.jpg'

// Welcome card on the Home page: key visual + one short message; details live on /join.
// It only rests on top of the page (corner on PC, bottom on phones): no dark backdrop, and the
// page behind it still scrolls and clicks as usual.
// Shows on every page load (refresh). X / 닫기 only closes it for this page load;
// "오늘 하루 보지 않기" hides it until midnight (localStorage).

const HIDE_UNTIL_KEY = 'deepLab.welcomePopup.hideUntil'

// Closed during this page load (so moving between pages doesn't reopen it; a refresh does)
let closedThisLoad = false

function shouldShow() {
  if (closedThisLoad) return false
  try {
    const until = Number(localStorage.getItem(HIDE_UNTIL_KEY) || 0)
    return Date.now() >= until
  } catch {
    return true
  }
}

export default function WelcomePopup() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    // Small delay so the popup appears after the hero has painted.
    const t = setTimeout(() => setOpen(shouldShow()), 600)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => {
    closedThisLoad = true
    setOpen(false)
  }

  const hideToday = () => {
    const midnight = new Date()
    midnight.setHours(24, 0, 0, 0)
    try {
      localStorage.setItem(HIDE_UNTIL_KEY, String(midnight.getTime()))
    } catch {
      /* storage unavailable — just close */
    }
    close()
  }

  if (!open) return null

  const footerButton =
    'inline-flex items-center justify-center gap-2 min-h-[48px] px-4 text-white/80 text-[15px] font-medium hover:text-white hover:bg-white/10 transition-colors'

  return createPortal(
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex justify-center lg:justify-end p-4 lg:p-6 pointer-events-none"
      style={{ fontFamily: "'Inter Variable', 'Noto Sans KR Variable', system-ui, sans-serif" }}
    >
      <style>{`
        .wp-in { animation: wpin .5s cubic-bezier(.2,.8,.2,1) both; }
        @keyframes wpin { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        .wp-li { animation: wpli 9s ease-in-out infinite; }
        @keyframes wpli {
          0% { left: 24%; top: 56%; opacity: 0; }
          15% { opacity: 1; }
          50% { left: 50%; top: 40%; }
          85% { opacity: 1; }
          100% { left: 78%; top: 46%; opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) { .wp-in { animation: none; } .wp-li { display: none; } }
      `}</style>
        <div
          role="dialog"
          lang="ko"
          aria-labelledby="welcome-popup-title"
          className="wp-in [zoom:0.8] pointer-events-auto relative w-[380px] lg:w-[400px] max-w-full rounded-[24px] border border-white/15 shadow-[0_16px_44px_rgba(2,12,40,0.35)] overflow-hidden text-center break-keep"
          style={{ background: 'linear-gradient(180deg, #14264a 0%, #0b1a3a 48%, #0a2a6b 100%)' }}
        >
          {/* Electrode plates (trimmed at the top and bottom), melting into the navy card */}
          <div className="relative">
            <img
              src={platesImage}
              alt=""
              width={710}
              height={630}
              className="block w-full h-auto aspect-[8/5] lg:aspect-[3/2] object-cover object-[50%_36%] lg:object-center [mask-image:linear-gradient(to_bottom,black_66%,transparent_98%)]"
            />
            {/* a single Li⁺ drifting across the plates */}
            <span
              aria-hidden="true"
              className="wp-li absolute w-[6px] h-[6px] rounded-full bg-[#cffafe] shadow-[0_0_10px_3px_rgba(103,232,249,0.75)]"
            />
          </div>

          <div className="relative -mt-[52px] px-5 sm:px-7 pb-6">
            <p className="flex items-center justify-center gap-3 text-[12px] font-bold tracking-[0.24em] text-[#67e8f9]">
              <span className="h-px w-9 bg-gradient-to-r from-transparent to-[#67e8f9]/80" />
              RECRUITING
              <span className="h-px w-9 bg-gradient-to-l from-transparent to-[#67e8f9]/80" />
            </p>
            <h2
              id="welcome-popup-title"
              className="mt-2.5 text-[28px] lg:text-[32px] font-extrabold tracking-[-0.03em] leading-[1.25] text-white whitespace-nowrap"
            >
              DEEP Lab{' '}
              <span className="bg-gradient-to-r from-[#67e8f9] to-[#93c5fd] bg-clip-text text-transparent">구성원 모집</span>
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-white/80">
              소재부터 셀까지, 데이터와 AI로
              <br />
              후막 전극의 미래를 함께
              <br className="sm:hidden" /> 만들어 갈 분을 찾습니다
            </p>
            <ul className="mt-5 flex justify-center gap-1.5 sm:gap-2">
              {['석사', '박사', '박사후연구원', '인턴'].map((t) => (
                <li key={t} className="rounded-full border border-white/30 bg-white/[0.07] px-3 sm:px-3.5 py-1.5 text-[14px] font-medium text-white whitespace-nowrap">
                  {t}
                </li>
              ))}
            </ul>
            <Link
              to="/join"
              onClick={close}
              className="mt-6 flex items-center justify-center min-h-[54px] rounded-2xl bg-gradient-to-r from-[#67e8f9] to-[#60a5fa] text-[#06183d] text-[17px] font-bold shadow-[0_10px_30px_rgba(56,189,248,0.35)] hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(56,189,248,0.5)] transition-all duration-200"
            >
              자세히 보기 →
            </Link>
          </div>

          <div className="relative flex border-t border-white/15">
            <button onClick={hideToday} className={`${footerButton} flex-1`}>
              <span className="w-4 h-4 rounded-[4px] border-[1.5px] border-white/70" aria-hidden="true" />
              오늘 하루 보지 않기
            </button>
            <button onClick={close} className={`${footerButton} w-[34%] border-l border-white/15`}>
              닫기
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M2 2l10 10M12 2L2 12" />
              </svg>
            </button>
          </div>
        </div>
    </div>,
    document.body,
  )
}
