import { useId, useState } from 'react'

// DEEP Lab logo, drawn from the lab's own SVG export (DEEP-Lab-logo-export-v2).
// `animate` replays the lab's GIF: an ion climbs through the electrode layers and lights up the network.
// Visitors who ask for reduced motion always get the finished, still logo.

type Play = 'once' | 'loop'

const LETTER_D = 'M 0 140 L 0 0 L 66.2 0 C 81.667 0 95.267 2.867 107 8.6 C 118.733 14.333 127.867 22.4 134.4 32.8 C 141.067 43.2 144.4 55.6 144.4 70 C 144.4 84.267 141.067 96.667 134.4 107.2 C 127.867 117.6 118.733 125.667 107 131.4 C 95.267 137.133 81.667 140 66.2 140 L 0 140 Z M 39.6 108.4 L 64.6 108.4 C 72.6 108.4 79.533 106.933 85.4 104 C 91.4 100.933 96.067 96.533 99.4 90.8 C 102.733 84.933 104.4 78 104.4 70 C 104.4 61.867 102.733 54.933 99.4 49.2 C 96.067 43.467 91.4 39.133 85.4 36.2 C 79.533 33.133 72.6 31.6 64.6 31.6 L 39.6 31.6 L 39.6 108.4 Z'
const LETTER_P = 'M 0 140 L 0 0 L 64 0 C 76.8 0 87.8 2.067 97 6.2 C 106.333 10.333 113.533 16.333 118.6 24.2 C 123.667 31.933 126.2 41.133 126.2 51.8 C 126.2 62.333 123.667 71.467 118.6 79.2 C 113.533 86.933 106.333 92.933 97 97.2 C 87.8 101.333 76.8 103.4 64 103.4 L 39.6 103.4 L 39.6 140 L 0 140 Z M 39.6 72.2 L 61.6 72.2 C 69.867 72.2 76 70.4 80 66.8 C 84.133 63.2 86.2 58.2 86.2 51.8 C 86.2 45.267 84.133 40.2 80 36.6 C 76 33 69.867 31.2 61.6 31.2 L 39.6 31.2 L 39.6 72.2 Z'
const LAB = 'M 0 148.4 L 0 8.4 L 39.6 8.4 L 39.6 117 L 106.4 117 L 106.4 148.4 L 0 148.4 Z M 187.838 148.4 L 187.838 128.2 L 185.238 123.2 L 185.238 86 C 185.238 80 183.371 75.4 179.637 72.2 C 176.037 68.867 170.238 67.2 162.238 67.2 C 157.038 67.2 151.771 68.067 146.438 69.8 C 141.104 71.4 136.571 73.667 132.837 76.6 L 120.037 50.8 C 126.171 46.8 133.504 43.733 142.038 41.6 C 150.704 39.333 159.304 38.2 167.838 38.2 C 185.438 38.2 199.037 42.267 208.637 50.4 C 218.371 58.4 223.238 71 223.238 88.2 L 223.238 148.4 L 187.838 148.4 Z M 155.838 150.2 C 147.171 150.2 139.838 148.733 133.838 145.8 C 127.838 142.867 123.237 138.867 120.037 133.8 C 116.971 128.733 115.438 123.067 115.438 116.8 C 115.438 110.133 117.104 104.4 120.438 99.6 C 123.904 94.667 129.171 90.933 136.238 88.4 C 143.304 85.733 152.438 84.4 163.638 84.4 L 189.238 84.4 L 189.238 104.2 L 168.838 104.2 C 162.704 104.2 158.371 105.2 155.838 107.2 C 153.438 109.2 152.238 111.867 152.238 115.2 C 152.238 118.533 153.504 121.2 156.038 123.2 C 158.571 125.2 162.037 126.2 166.438 126.2 C 170.571 126.2 174.304 125.2 177.637 123.2 C 181.104 121.067 183.638 117.867 185.238 113.6 L 190.438 127.6 C 188.437 135.067 184.504 140.733 178.637 144.6 C 172.904 148.333 165.304 150.2 155.838 150.2 Z M 315.423 150.2 C 305.69 150.2 297.557 148.2 291.023 144.2 C 284.623 140.2 279.823 134.067 276.623 125.8 C 273.423 117.533 271.823 106.933 271.823 94 C 271.823 81.333 273.49 70.867 276.823 62.6 C 280.29 54.333 285.29 48.2 291.823 44.2 C 298.357 40.2 306.223 38.2 315.423 38.2 C 325.29 38.2 334.223 40.467 342.223 45 C 350.357 49.533 356.757 56 361.423 64.4 C 366.223 72.667 368.623 82.533 368.623 94 C 368.623 105.6 366.223 115.6 361.423 124 C 356.757 132.267 350.357 138.733 342.223 143.4 C 334.223 147.933 325.29 150.2 315.423 150.2 Z M 247.223 148.4 L 247.223 0 L 285.223 0 L 285.223 58.2 L 283.223 94 L 283.423 129.8 L 283.423 148.4 L 247.223 148.4 Z M 307.423 120 C 311.69 120 315.49 119 318.823 117 C 322.29 115 325.023 112.067 327.023 108.2 C 329.157 104.2 330.223 99.467 330.223 94 C 330.223 88.533 329.157 83.933 327.023 80.2 C 325.023 76.333 322.29 73.4 318.823 71.4 C 315.49 69.4 311.69 68.4 307.423 68.4 C 303.157 68.4 299.29 69.4 295.823 71.4 C 292.49 73.4 289.757 76.333 287.623 80.2 C 285.623 83.933 284.623 88.533 284.623 94 C 284.623 99.467 285.623 104.2 287.623 108.2 C 289.757 112.067 292.49 115 295.823 117 C 299.29 119 303.157 120 307.423 120 Z'

const MARK_PATH = 'M150 268C205 258 214 236 168 220C118 203 116 184 166 172C214 160 224 140 196 122C176 109 196 84 236 64'
const WORD_PATH = 'M70 158C95 104 57 44 75 -20'

// Timeline of the original GIF (seconds): wait 0.4 → climb until 3.3 → flash until 4.3 → rest until 6.56
const DUR = 6.56
const at = (...s: number[]) => s.map((x) => (x / DUR).toFixed(4)).join(';')
const CLIMB = '0 0 1 1;.42 0 .58 1;0 0 1 1'

function useMotion(animate?: Play) {
  const [reduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  return reduced ? undefined : animate
}

// One value over the timeline
function Anim({ name, times, values, play, splines }: { name: string; times: number[]; values: (string | number)[]; play: Play; splines?: string }) {
  return (
    <animate
      attributeName={name}
      dur={`${DUR}s`}
      keyTimes={at(...times)}
      values={values.join(';')}
      {...(splines ? { calcMode: 'spline', keySplines: splines } : {})}
      repeatCount={play === 'loop' ? 'indefinite' : 1}
    />
  )
}

// The glowing trail and the ion at its tip
function Ion({ d, x, y, width, halo, core, color, outline, play }: {
  d: string; x: number; y: number; width: number; halo: number; core: number; color: string; outline?: string; play?: Play
}) {
  const draw = play && (
    <>
      <Anim name="stroke-dashoffset" times={[0, 0.4, 3.3, DUR]} values={[1, 1, 0, 0]} splines={CLIMB} play={play} />
      <Anim name="opacity" times={[0, 0.4, 0.45, DUR]} values={[0, 0, 1, 1]} play={play} />
    </>
  )
  const dash = play ? { pathLength: 1, strokeDasharray: '1 1' } : {}
  const rest = { times: [0, 3.29, 3.3, DUR], values: [0, 0, 1, 1] }
  return (
    <>
      {outline && <path d={d} stroke={outline} strokeWidth={width * 2} strokeLinecap="round" fill="none" {...dash}>{draw}</path>}
      <path d={d} stroke={color} strokeWidth={width} strokeLinecap="round" fill="none" {...dash}>{draw}</path>
      {play && (
        <g opacity={0}>
          <circle r={halo * 0.65} fill="#35D6F5" fillOpacity={0.4} />
          <circle r={core * 0.75} fill="#BDF3FF" />
          <Anim name="opacity" times={[0, 0.4, 0.45, 3.29, 3.3, DUR]} values={[0, 0, 1, 1, 0, 0]} play={play} />
          <animateMotion path={d} dur={`${DUR}s`} keyPoints="0;0;1;1" keyTimes={at(0, 0.4, 3.3, DUR)} calcMode="spline" keySplines={CLIMB} repeatCount={play === 'loop' ? 'indefinite' : 1} />
        </g>
      )}
      <g>
        {play && <Anim name="opacity" {...rest} play={play} />}
        <circle cx={x} cy={y} r={halo} fill="#35D6F5" fillOpacity={0.25}>
          {play && <Anim name="r" times={[0, 3.3, 4, DUR]} values={[halo * 2.6, halo * 2.6, halo, halo]} play={play} />}
          {play && <Anim name="fill-opacity" times={[0, 3.3, 4, DUR]} values={[0.75, 0.75, 0.25, 0.25]} play={play} />}
        </circle>
        {play && (
          <circle cx={x} cy={y} r={core} fill="none" stroke="#35D6F5" strokeWidth={2} opacity={0}>
            <Anim name="r" times={[0, 3.3, 4.3, DUR]} values={[core, core, halo * 2.6, halo * 2.6]} play={play} />
            <Anim name="opacity" times={[0, 3.3, 4.3, DUR]} values={[0.9, 0.9, 0, 0]} play={play} />
          </circle>
        )}
        <circle cx={x} cy={y} r={core} fill="#BDF3FF" />
      </g>
    </>
  )
}

// The stacked-layer symbol in its own 352 × 352 box. `tile` draws the navy rounded square behind it.
export function LogoMark({ animate, tile = true }: { animate?: Play; tile?: boolean }) {
  const play = useMotion(animate)
  const id = useId()
  return (
    <g strokeLinejoin="round">
      {tile && (
        <>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="352" y2="352" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0B2F78" />
              <stop offset="1" stopColor="#041A4A" />
            </linearGradient>
          </defs>
          <rect width="352" height="352" rx="78" fill={`url(#${id})`} />
        </>
      )}
      <path d="M160 228L268 262L160 296L52 262Z" fill="#4E7FD0" fillOpacity="0.45" stroke="#7FA8EA" strokeOpacity="0.5" strokeWidth="2" />
      <path d="M160 184L268 218L160 252L52 218Z" fill="#7EA6E6" fillOpacity="0.55" stroke="#A9C6F5" strokeOpacity="0.6" strokeWidth="2" />
      <path d="M160 140L268 174L160 208L52 174Z" fill="#B9D0F5" fillOpacity="0.7" stroke="#D6E4FB" strokeOpacity="0.7" strokeWidth="2" />
      <path d="M160 96L268 130L160 164L52 130Z" fill="#FFFFFF" fillOpacity="0.96" stroke="#FFFFFF" strokeWidth="2" />
      <g>
        {play && <Anim name="opacity" times={[0, 3.35, 3.8, DUR]} values={[0, 0, 1, 1]} play={play} />}
        <path d="M236 64L270 44M236 64L276 78M270 44L296 60M276 78L296 60M270 44L288 26" stroke="#35D6F5" strokeOpacity="0.55" strokeWidth="2" fill="none" />
        <circle cx="270" cy="44" r="4" fill="#35D6F5" />
        <circle cx="276" cy="78" r="4" fill="#35D6F5" />
        <circle cx="296" cy="60" r="3.5" fill="#35D6F5" fillOpacity="0.8" />
        <circle cx="288" cy="26" r="3" fill="#35D6F5" fillOpacity="0.7" />
        <circle cx="312" cy="38" r="2.5" fill="#35D6F5" fillOpacity="0.5" />
      </g>
      <Ion d={MARK_PATH} x={236} y={64} width={7} halo={22} core={10} color="#35D6F5" play={play} />
    </g>
  )
}

function LetterE({ fill }: { fill: string }) {
  return (
    <>
      <rect width="39.2" height="140" fill={fill} />
      <rect x="38.7" width="71.1" height="30.6" fill="#2A56A6" />
      <rect x="38.7" y="54.2" width="62.7" height="29.6" fill="#153A80" />
      <rect x="38.7" y="109.4" width="73.7" height="30.6" fill="#001F5A" />
    </>
  )
}

// Symbol + "DEEP Lab" for white backgrounds
export default function Logo({ className, animate }: { className?: string; animate?: Play }) {
  const play = useMotion(animate)
  const id = useId()
  return (
    <svg viewBox="0 0 1365 352" className={className} role="img" aria-label="DEEP Lab">
      <LogoMark animate={animate} />
      <g transform="translate(401 106)">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0.11" stopColor="#2A56A6" />
            <stop offset="0.49" stopColor="#153A80" />
            <stop offset="0.89" stopColor="#001F5A" />
          </linearGradient>
        </defs>
        <path d={LETTER_D} fill="#001F5A" />
        <g transform="translate(165.2 0)"><LetterE fill={`url(#${id})`} /></g>
        <g transform="translate(299.6 0)">
          <LetterE fill={`url(#${id})`} />
          <g transform="rotate(15 75 70)">
            <Ion d={WORD_PATH} x={75} y={-24} width={5} halo={17} core={8.5} color="#00AECC" outline="#FFFFFF" play={play} />
          </g>
          {/* the trail passes behind the middle bar of the E */}
          <rect x="38.7" y="54.2" width="62.7" height="29.6" fill="#153A80" />
        </g>
        <path d={LETTER_P} transform="translate(434 0)" fill="#001F5A" />
        <path d={LAB} transform="translate(595.2 -8.4)" fill="#00AECC" />
      </g>
    </svg>
  )
}
