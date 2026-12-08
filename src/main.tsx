import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { loadAllPages, pageAt } from './routes'
import { cleanPath } from './seo'
import './index.css'

const base = import.meta.env.BASE_URL

// Links used to look like /#/team. Open them at the page's own address, /team.
function openOldLink() {
  if (!location.hash.startsWith('#/')) return false
  history.replaceState(null, '', base + location.hash.slice(2))
  return true
}
openOldLink()
window.addEventListener('hashchange', () => openOldLink() && location.reload())

// A page file can be gone after the site was updated while this tab was open: reload once to get the new one.
window.addEventListener('vite:preloadError', () => {
  const last = Number(sessionStorage.getItem('deepLab.reloadedAt') || 0)
  if (Date.now() - last < 10_000) return
  sessionStorage.setItem('deepLab.reloadedAt', String(Date.now()))
  location.reload()
})

async function start() {
  // The HTML already shows this page; have its code ready before React takes over.
  await pageAt(cleanPath('/' + location.pathname.slice(base.length)))?.load().catch(() => {})
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <BrowserRouter basename={base}>
        <App />
      </BrowserRouter>
    </React.StrictMode>,
  )
  if (document.readyState === 'complete') setTimeout(loadAllPages, 1500)
  else window.addEventListener('load', () => setTimeout(loadAllPages, 1500))
}
void start()
