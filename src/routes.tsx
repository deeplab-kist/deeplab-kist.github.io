import { lazy, useState, type ComponentType } from 'react'

// Each page is its own JS file, loaded when it is needed, so the first visit stays light.

type Load = () => Promise<{ default: ComponentType }>
type Page = ComponentType & { load: Load; file: string }

function page(file: string, load: Load): Page {
  let ready: ComponentType | undefined
  const loadOnce: Load = async () => {
    const m = await load()
    ready = m.default
    return m
  }
  const Lazy = lazy(loadOnce)
  // A page that is already loaded shows at once, without passing through the loading state
  function PageView() {
    const [View] = useState<ComponentType>(() => ready ?? Lazy)
    return <View />
  }
  return Object.assign(PageView, { load: loadOnce, file })
}

export const Home = page('src/pages/Home.tsx', () => import('./pages/Home'))
export const ResearchOverview = page('src/pages/ResearchOverview.tsx', () => import('./pages/ResearchOverview'))
export const Research = page('src/pages/Research.tsx', () => import('./pages/Research'))
export const ResearchAreaDetail = page('src/pages/ResearchAreaDetail.tsx', () => import('./pages/ResearchAreaDetail'))
export const PI = page('src/pages/PI.tsx', () => import('./pages/PI'))
export const Team = page('src/pages/Team.tsx', () => import('./pages/Team'))
export const Publications = page('src/pages/Publications.tsx', () => import('./pages/Publications'))
export const News = page('src/pages/News.tsx', () => import('./pages/News'))
export const Press = page('src/pages/Press.tsx', () => import('./pages/Press'))
export const NewsDetail = page('src/pages/NewsDetail.tsx', () => import('./pages/NewsDetail'))
export const Contact = page('src/pages/Contact.tsx', () => import('./pages/Contact'))
export const Join = page('src/pages/Join.tsx', () => import('./pages/Join'))

const ALL = [Home, ResearchOverview, Research, ResearchAreaDetail, Team, PI, Publications, News, NewsDetail, Press, Contact, Join]

/** The page shown at a path (without the base), so its file can be fetched before the first paint */
export function pageAt(path: string): Page | undefined {
  if (path === '/') return Home
  if (path === '/research') return ResearchOverview
  if (path === '/research/areas') return Research
  if (path.startsWith('/research/areas/')) return ResearchAreaDetail
  if (path === '/team') return Team
  if (path === '/pi') return PI
  if (path === '/publications') return Publications
  if (path === '/gallery') return News
  if (path.startsWith('/gallery/')) return NewsDetail
  if (path === '/news') return Press
  if (path === '/contact') return Contact
  if (path === '/join') return Join
}

/** Fetch the other pages in the background, so moving between pages is instant */
export const loadAllPages = () => ALL.forEach((p) => void p.load().catch(() => {}))
