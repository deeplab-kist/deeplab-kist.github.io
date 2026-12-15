import { NEWS, PUBLICATIONS, RESEARCH_AREAS, RESEARCH_TOPICS } from './data'
import { PI_DATA } from './data/pi'
import joinImage from './imports/hero-slide-3-join-us.jpg'

// Title, description and share picture of every page. Used in two places: the browser tab, and the
// HTML file written for each page at build time (scripts/prerender.mjs), which is what Google, Naver
// and link previews (KakaoTalk, Slack …) read. New research or gallery entries are picked up by themselves.

// The public address. If the domain ever changes, change it here only.
export const SITE_URL = 'https://deeplab-kist.com'

const DEFAULT_IMAGE = 'og-image-v3.jpg' // in /public, 1200×630

export interface PageMeta {
  title: string
  description: string
  image?: string // bundled picture; the default share picture when left out
  lang?: 'en' | 'ko'
  notFound?: boolean
  unlisted?: boolean // open to visitors, but kept out of search engines and sitemap.xml
  jsonLd?: object // structured data for search engines (schema.org)
}

const HOME: PageMeta = {
  title: 'KIST DEEP Lab(딥랩) 유정근 박사 연구실 · 후막 전극 · 건식 전극',
  description:
    'KIST 에너지저장연구센터 유정근 박사 연구실(DEEP Lab). 리튬이차전지 후막 전극, 건식 전극 공정, CNT 도전재, 비불소계 바인더, DEM 시뮬레이션과 전극 디지털 트윈을 연구합니다. Thick and dry electrodes, conductive additives, fluorine-free binders.',
}

// One description of Dr. Yoo for search engines, on /pi and /team
const abs = (src: string) => new URL(src, SITE_URL).href
const PERSON = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/pi/#person`,
  name: '유정근',
  alternateName: ['Jung-Keun Yoo', 'Jung Keun Yoo', 'Jungkeun Yoo', 'J.K. Yoo'],
  honorificSuffix: 'Ph.D.',
  jobTitle: ['책임연구원', 'Principal Researcher'],
  url: `${SITE_URL}/pi/`,
  image: abs(PI_DATA.photo),
  email: `mailto:${PI_DATA.email}`,
  worksFor: { '@id': `${SITE_URL}/#org` },
  affiliation: {
    '@type': 'ResearchOrganization',
    name: '한국과학기술연구원 에너지저장연구센터',
    alternateName: 'KIST Energy Storage Research Center',
    parentOrganization: { '@type': 'Organization', name: '한국과학기술연구원 (KIST)', alternateName: 'Korea Institute of Science and Technology', url: 'https://www.kist.re.kr/' },
  },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'KAIST' },
    { '@type': 'CollegeOrUniversity', name: 'Yonsei University' },
  ],
  knowsAbout: ['건식 전극', '후막 전극', '도전재', '바인더', '비불소계 바인더', 'DEM 시뮬레이션', '전극 디지털 트윈', 'Dry electrode processing', 'Thick electrodes', 'Fluorine-free binders', 'Conductive additives', 'Digital twin', 'Lithium-ion batteries'],
  sameAs: [PI_DATA.orcid, 'https://scholar.google.com/citations?user=tZx98QoAAAAJ'],
}

const ARTICLES = {
  '@context': 'https://schema.org',
  '@graph': PUBLICATIONS.map((p) => ({
    '@type': 'ScholarlyArticle',
    headline: p.title,
    name: p.title,
    author: p.authors.split(', ').map((a) => ({ '@type': 'Person', name: a.replace(/[†*]/g, '') })),
    datePublished: String(p.year),
    isPartOf: { '@type': 'Periodical', name: p.journal },
    url: p.link,
    sameAs: p.link,
    ...(p.link.includes('doi.org/') ? { identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: p.link.split('doi.org/')[1] } } : {}),
  })),
}

const named = (name: string, description: string, rest: Partial<PageMeta> = {}): PageMeta => ({
  title: `${name} | DEEP Lab, KIST`,
  description,
  ...rest,
})

const PAGES: Record<string, PageMeta> = {
  '/': HOME,
  '/research': named('Research Overview', 'How DEEP Lab connects materials, process, electrode and cell, and digital twins to engineer thick battery electrodes.'),
  '/research/areas': {
    title: '연구분야 · 후막 전극, 건식 전극, 도전재, 바인더 · KIST DEEP Lab',
    description: '후막 슬러리, 건식 전극, CNT 도전재, 비불소계 바인더, 디지털 트윈 등 DEEP Lab의 연구분야. Wet and dry thick electrodes, conductive additives, fluorine-free binders, digital twins and non-flammable batteries at DEEP Lab, KIST.',
  },
  '/team': named('Our Team', 'Dr. Jung-Keun Yoo (유정근), researchers, students and alumni of DEEP Lab at the KIST Energy Storage Research Center.', { jsonLd: PERSON }),
  '/pi': {
    title: '유정근 박사 Jung-Keun Yoo · KIST 책임연구원 · DEEP Lab',
    description: 'KIST 유정근 박사(Jung-Keun Yoo), 한국과학기술연구원 에너지저장연구센터 책임연구원. 후막·건식 전극, 도전재·바인더, 전극 디지털 트윈 연구. 경력, 학력, 주요 논문, 수상.',
    lang: 'ko',
    image: PI_DATA.photo,
    jsonLd: PERSON,
  },
  '/publications': {
    title: '논문 Publications · 유정근 박사 DEEP Lab KIST',
    description: '후막 전극, 건식 공정, 바인더, 도전재 관련 유정근 박사 연구실의 주요 논문. Selected papers from DEEP Lab, KIST, on thick electrodes, dry processing, binders and conductive additives.',
    jsonLd: ARTICLES,
  },
  '/gallery': {
    title: 'Gallery 갤러리 · KIST DEEP Lab 유정근 박사 연구실',
    description: 'KIST DEEP Lab(유정근 박사 연구실)의 학회 발표, 수상, 방문, 연구실 생활. Conferences, awards, visits and lab life at DEEP Lab, KIST.',
  },
  '/news': {
    title: 'News 언론 보도 · KIST DEEP Lab 유정근 박사 연구실',
    description: 'KIST DEEP Lab(유정근 박사 연구실) 연구 성과 언론 보도: 건식 전극 제조 시간 단축(Advanced Energy Materials), PVDF 대체 비불소계 바인더(Advanced Functional Materials). 기사 요약과 원문 링크.',
    lang: 'ko',
  },
  '/contact': {
    title: '오시는 길·협력 문의 · KIST DEEP Lab',
    description: '서울특별시 성북구 화랑로14길 5 KIST L5동. 공동연구, 기술이전, 장비 활용 문의. How to reach and visit DEEP Lab at KIST, Seoul.',
  },
  '/join': named('구성원 모집', 'KIST 에너지저장연구센터 DEEP Lab에서 함께 연구할 석사·박사과정 학생, 인턴, 박사후연구원을 모집합니다.', { image: joinImage, lang: 'ko' }),
}

for (const a of RESEARCH_AREAS) PAGES[`/research/areas/${a.id}`] = named(a.title, a.lead, { image: a.image })
// Korean-first titles for the main research areas; their own English lead follows the Korean description
const AREA_KO: Record<string, [string, string]> = {
  'dry-electrode': ['건식 전극 공정 Dry Electrode · KIST DEEP Lab 유정근', '용매 없는 건식 공정으로 10 mAh cm⁻² 고로딩 전극. PTFE 섬유화, ABC 복합 분말, 압출 연속 공정.'],
  'conductive-additives': ['CNT 도전재 분산 Conductive Additive · KIST DEEP Lab', '후막 전극용 CNT·카본블랙 도전재 분산과 도전 네트워크 설계.'],
  'fluorine-free': ['비불소계 바인더 Fluorine-Free Binder · KIST DEEP Lab', 'PVDF를 대체하는 비불소계 양극 바인더 개발. 하이니켈, LCO, LFP 양극에 적용합니다.'],
  'digital-twin': ['전극 디지털 트윈·DEM 시뮬레이션 · KIST DEEP Lab', 'DEM(이산요소법)으로 혼합·니딩·압연을 해석하고 3차원 전극 디지털 트윈으로 구조와 성능을 예측합니다.'],
  'thick-slurry': ['후막 전극 고농도 슬러리 Thick Electrode · KIST DEEP Lab', '고농도(고형분) 슬러리로 만드는 후막(고로딩) 전극의 도전재·바인더 분포 제어.'],
}
for (const [id, [title, ko]] of Object.entries(AREA_KO)) {
  const a = RESEARCH_AREAS.find((x) => x.id === id)
  if (!a) throw new Error(`seo.ts: no research area ${id}`)
  PAGES[`/research/areas/${id}`] = { title, description: `${ko} ${a.lead}`, image: a.image }
}
for (const t of RESEARCH_TOPICS) PAGES[`/research/areas/${t.id}`] = named(t.title, t.lead, { image: t.preview })
for (const n of NEWS) PAGES[`/gallery/${n.slug}`] = named(n.title, n.excerpt, { image: n.photos[0]?.src, unlisted: n.slug.includes('birthday') }) // birthdays carry people's names

/** Every page that gets its own HTML file */
export const PAGE_PATHS = Object.keys(PAGES)

/** The ones listed in sitemap.xml */
export const SITEMAP_PATHS = PAGE_PATHS.filter((p) => !PAGES[p].unlisted)

/** '/team/' and '/team' are the same page */
export const cleanPath = (pathname: string) => pathname.replace(/\/+$/, '') || '/'

export function metaFor(pathname: string): PageMeta {
  return PAGES[cleanPath(pathname)] ?? { ...named('Page not found', HOME.description), notFound: true }
}

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function headTags(pathname: string) {
  const m = metaFor(pathname)
  if (m.notFound) return `<title>${escape(m.title)}</title>\n    <meta name="robots" content="noindex">`
  const path = cleanPath(pathname)
  const url = `${SITE_URL}${path === '/' ? '/' : `${path}/`}`
  const image = new URL(m.image ?? `${import.meta.env.BASE_URL}${DEFAULT_IMAGE}`, SITE_URL).href
  const title = escape(m.title)
  const description = escape(m.description)
  return [
    `<title>${title}</title>`,
    ...(m.unlisted ? ['<meta name="robots" content="noindex">'] : []),
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${escape(image)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    // '<' escaped so that no text inside can close the script tag
    ...(m.jsonLd ? [`<script type="application/ld+json">${JSON.stringify(m.jsonLd).replace(/</g, '\\u003c')}</script>`] : []),
  ].join('\n    ')
}
