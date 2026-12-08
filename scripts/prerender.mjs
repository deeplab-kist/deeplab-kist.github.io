// Last step of `pnpm build`: writes one HTML file per page (with its text, title, description and
// share picture), plus 404.html, sitemap.xml and robots.txt. Page list and texts: src/seo.ts
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const { render, PAGE_PATHS, SITE_URL, SITEMAP_PATHS } = await import(pathToFileURL(path.resolve('.tmp-ssr/entry-server.js')).href)
const manifest = JSON.parse(await readFile(path.join(dist, '.vite/manifest.json'), 'utf8'))
const base = process.env.BASE_PATH ?? '/'

// The tags every page sets for itself
const template = (await readFile(path.join(dist, 'index.html'), 'utf8'))
  .replace(/\s*<title>[\s\S]*?<\/title>/g, '')
  .replace(/\s*<meta\s+(?:name="(?:description|twitter:card|twitter:image)"|property="og:(?:title|description|url|image(?::\w+)?)")[^>]*>/g, '')

// Files a page needs, so the browser can fetch them right away
function preloads(file) {
  const js = new Set(), css = new Set()
  const add = (key) => {
    const chunk = manifest[key]
    if (!chunk || chunk.isEntry || js.has(chunk.file)) return
    js.add(chunk.file)
    chunk.css?.forEach((c) => css.add(c))
    chunk.imports?.forEach(add)
  }
  add(file)
  return [
    ...[...js].map((f) => `<link rel="modulepreload" crossorigin href="${base}${f}">`),
    ...[...css].map((f) => `<link rel="stylesheet" crossorigin href="${base}${f}">`),
  ].join('\n    ')
}

async function write(route, file) {
  const page = await render(route)
  if (!page.body.includes('<h1') && !page.body.includes('<h2')) throw new Error(`${route}: rendered without content`)
  // Large pictures embedded in the overview figure come with the script; no need to send them twice
  const body = page.body.replace(/data:image\/[\w+]+;base64,[A-Za-z0-9+/=]{2000,}/g, 'data:,')
  const html = template
    .replace('<html lang="en">', `<html lang="${page.lang}">`)
    .replace('</head>', () => `  ${page.head}\n    ${page.file ? preloads(page.file) : ''}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
  if (!html.includes(body)) throw new Error(`${route}: #root not found in index.html`)
  await mkdir(path.dirname(path.join(dist, file)), { recursive: true })
  await writeFile(path.join(dist, file), html)
}

for (const route of PAGE_PATHS) await write(route, route === '/' ? 'index.html' : `${route.slice(1)}/index.html`)
await write('/404', '404.html')

const urls = SITEMAP_PATHS.map((p) => `  <url><loc>${SITE_URL}${p === '/' ? '/' : `${p}/`}</loc></url>`).join('\n')
await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

await rm(path.join(dist, '.vite'), { recursive: true, force: true })
await rm('.tmp-ssr', { recursive: true, force: true })
console.log(`prerendered ${PAGE_PATHS.length} pages`)
process.exit(0)
