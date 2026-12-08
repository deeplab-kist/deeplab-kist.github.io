// The four fields shown as cards on /research (Research Overview). They have no
// pages of their own: each card links straight to research pages.
// /research?field=<slug> opens the overview at that card.

export interface ResearchPillar {
  slug: string
  num: string
  title: string
  card: string // text on the card
  areaIds: string[] // linked pages, by id in RESEARCH_AREAS or RESEARCH_TOPICS
}

export const RESEARCH_PILLARS: ResearchPillar[] = [
  {
    slug: 'materials',
    num: '01',
    title: 'Materials',
    card: 'Conductive additives, binders, and functional additives designed for high-loading thick electrodes in lithium-ion, sodium-ion, and all-solid-state batteries.',
    areaIds: ['conductive-additives', 'fluorine-free'],
  },
  {
    slug: 'process',
    num: '02',
    title: 'Process',
    card: 'Wet and dry electrode processing, where the properties of every intermediate product are quantified and stored in a database.',
    areaIds: ['thick-slurry', 'dry-electrode'],
  },
  {
    slug: 'electrode-cell',
    num: '03',
    title: 'Electrode & Cell',
    card: 'Thick electrodes built into cells, with their rate, cycle-life, and impedance behavior analyzed in depth.',
    areaIds: ['high-density', 'non-flammable'],
  },
  {
    slug: 'digital-twin-ai',
    num: '04',
    title: 'Digital Twin & AI',
    card: 'Process simulation and electrode digital twins, linked with AI to predict performance and drive automated manufacturing.',
    areaIds: ['digital-twin'],
  },
]
