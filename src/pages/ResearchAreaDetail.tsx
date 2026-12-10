import { useParams } from 'react-router-dom'
import { RESEARCH_AREAS, RESEARCH_TOPICS } from '../data'
import DetailLayout from '../components/DetailLayout'
import NotFound from './NotFound'

// /research/areas/:id — a Research Areas card or a focused topic. Content: RESEARCH_AREAS / RESEARCH_TOPICS in src/data/index.ts

export default function ResearchAreaDetail() {
  const { id } = useParams()
  // Prev / next stay within the same list (areas or topics)
  const list = RESEARCH_AREAS.some((a) => a.id === id) ? RESEARCH_AREAS : RESEARCH_TOPICS
  const index = list.findIndex((a) => a.id === id)
  const area = list[index]
  if (!area) return <NotFound />

  const prev = list[(index - 1 + list.length) % list.length]
  const next = list[(index + 1) % list.length]

  return (
    <DetailLayout
      back={{ to: '/research/areas', label: 'Research Areas' }}
      eyebrow={area.subtitle}
      title={area.title}
      highlights={area.details}
      lead={area.lead}
      ko={area.ko}
      summary={area.summary}
      figures={area.figures}
      description={area.inDetail ?? [...area.description, ...area.moreDescription].map((text) => ({ text }))}
      publicationIds={area.publicationIds}
      prev={{ to: `/research/areas/${prev.id}`, label: prev.navLabel }}
      next={{ to: `/research/areas/${next.id}`, label: next.navLabel }}
    />
  )
}
