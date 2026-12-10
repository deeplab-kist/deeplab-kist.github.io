import { NEWS, PUBLICATIONS, RESEARCH_AREAS, RESEARCH_TOPICS } from './data'
import { PI_DATA } from './data/pi'
import joinImage from './imports/hero-slide-3-join-us.jpg'

// Title, description and share picture of every page. Used in two places: the browser tab, and the
// HTML file written for each page at build time (scripts/prerender.mjs), which is what Google, Naver
// and link previews (KakaoTalk, Slack …) read. New research or gallery entries are picked up by themselves.

// The public address. If the domain ever changes, change it here only.
export const SITE_URL = 'https://deeplab-kist.github.io'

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
  title: 'DEEP Lab | KIST 유정근 박사 연구실 — 후막 전극·건식 공정',
  description:
    "KIST 에너지저장연구센터 유정근 박사 연구실(DEEP Lab): 후막 전극, 건식 전극 공정, 비불소계 바인더, 도전재, 디지털 트윈. Dr. Jung-Keun Yoo's lab at KIST: wet and dry thick electrodes, binders, conductive additives and digital twins.",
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
  worksFor: {
    '@type': 'ResearchOrganization',
    name: '한국과학기술연구원 에너지저장연구센터',
    alternateName: 'KIST Energy Storage Research Center',
    parentOrganization: { '@type': 'Organization', name: '한국과학기술연구원 (KIST)', alternateName: 'Korea Institute of Science and Technology', url: 'https://www.kist.re.kr/' },
  },
  affiliation: { '@type': 'ResearchOrganization', name: 'DEEP Lab, KIST', url: `${SITE_URL}/` },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'KAIST' },
    { '@type': 'CollegeOrUniversity', name: 'Yonsei University' },
  ],
  knowsAbout: ['건식 전극', '후막 전극', '비불소계 바인더', '도전재', '디지털 트윈', 'Dry electrode processing', 'Thick electrodes', 'Fluorine-free binders', 'Conductive additives', 'Digital twin', 'Lithium-ion batteries'],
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
  '/research/areas': named('Research Areas', 'Wet and dry thick-electrode processing, conductive additives, fluorine-free binders, digital twins and non-flammable batteries at DEEP Lab, KIST.'),
  '/team': named('Our Team', 'Dr. Jung-Keun Yoo (유정근), researchers, students and alumni of DEEP Lab at the KIST Energy Storage Research Center.', { jsonLd: PERSON }),
  '/pi': {
    title: '유정근 박사 (Jung-Keun Yoo) | KIST 에너지저장연구센터 DEEP Lab',
    description: 'KIST 에너지저장연구센터 책임연구원 유정근 박사(Jung-Keun Yoo) 소개: 약력, 연구 분야(건식·습식 후막 전극, 디지털 트윈, 비불소계 바인더), 수상과 논문.',
    lang: 'ko',
    image: PI_DATA.photo,
    jsonLd: PERSON,
  },
  '/publications': named('Publications', 'Selected papers from DEEP Lab, KIST, on thick electrodes, dry processing, binders and conductive additives for batteries.', { jsonLd: ARTICLES }),
  '/gallery': named('Gallery', 'Conferences, awards, visits and lab life at DEEP Lab, KIST.'),
  '/contact': named('Contact', 'How to reach and visit DEEP Lab at KIST, Seoul, and how to ask about collaboration. 오시는 길과 협력 문의'),
  '/join': named('구성원 모집', 'KIST 에너지저장연구센터 DEEP Lab에서 함께 연구할 석사·박사과정 학생, 인턴, 박사후연구원을 모집합니다.', { image: joinImage, lang: 'ko' }),
}

for (const a of RESEARCH_AREAS) PAGES[`/research/areas/${a.id}`] = named(a.title, a.lead, { image: a.image })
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
