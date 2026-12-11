import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { pageAt } from './routes'
import { headTags, metaFor } from './seo'

// Used only at build time, by scripts/prerender.mjs
export { PAGE_PATHS, SITE_URL, SITEMAP_PATHS } from './seo'

export async function render(path: string) {
  const page = pageAt(path)
  await page?.load()
  const base = import.meta.env.BASE_URL
  const body = renderToString(
    <StaticRouter basename={base} location={base + path.slice(1)}>
      <App />
    </StaticRouter>,
  )
  return { body, head: headTags(path), lang: metaFor(path).lang ?? 'ko', file: page?.file }
}
