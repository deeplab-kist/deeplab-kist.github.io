import pubAdvs2026Fig1 from '../imports/pub-advs2026-fig1.jpg'
import pubCey2026Fig1 from '../imports/pub-cey2026-fig1.jpg'
import pubCssc2026Fig1 from '../imports/pub-cssc2026-fig1.jpg'
import pubAenm2026Fig1 from '../imports/pub-aenm2026-fig1.jpg'
import pubEsm2025Fig1 from '../imports/pub-esm2025-fig1.jpg'
import pubAfm2024Fig1 from '../imports/pub-afm2024-fig1.jpg'
import pubEsm2023Fig1 from '../imports/pub-esm2023-fig1.jpg'
import pubCej2023aFig1 from '../imports/pub-cej2023a-fig1.jpg'
import pubCej2023bFig1 from '../imports/pub-cej2023b-fig1.jpg'
import pubJmca2022Fig1 from '../imports/pub-jmca2022-fig1.jpg'
import pubNano2022aFig1 from '../imports/pub-nano2022a-fig1.jpg'
import pubNano2022bFig1 from '../imports/pub-nano2022b-fig1.jpg'
import pubEsm2022Fig1 from '../imports/pub-esm2022-fig1.jpg'
import pubJmca2021Fig1 from '../imports/pub-jmca2021-fig1.jpg'
import pubAcsami2021Fig1 from '../imports/pub-acsami2021-fig1.jpg'
import labLifeHanbinBirthday1 from '../imports/lab-life-hanbin-birthday-1.jpg'
import labLifeHanbinBirthday2 from '../imports/lab-life-hanbin-birthday-2.jpg'
import labLifeByeongjinBirthday1 from '../imports/lab-life-byeongjin-birthday-1.jpg'
import labLifeByeongjinBirthday2 from '../imports/lab-life-byeongjin-birthday-2.jpg'
import labLifeOebinRestaurantFlyer from '../imports/lab-life-oebin-restaurant-flyer.jpg'
import galleryBatterySymposium2026 from '../imports/gallery-battery-symposium-2026.jpg'
import awardsDasolKwonCeremony from '../imports/awards-dasol-kwon-ceremony.jpg'
import awardsDasolKwonList from '../imports/awards-dasol-kwon-list.png'
import awardsKsiec2026DasolTalk from '../imports/awards-ksiec-2026-dasol-talk.jpg'
import awardsKsiec2026DasolCertificate from '../imports/awards-ksiec-2026-dasol-certificate.jpg'
import researchConductiveAdditives from '../imports/research-conductive-additives.jpg'
import researchFluorineFree from '../imports/research-fluorine-free.jpg'
import researchNonFlammable from '../imports/research-non-flammable.jpg'
import researchDryElectrode from '../imports/research-dry-electrode.jpg'
import researchDigitalTwin from '../imports/research-digital-twin.jpg'
import researchThickSlurry from '../imports/research-thick-slurry.jpg'
import detailBinderVsPvdf from '../imports/detail-binder-vs-pvdf.webp'
import detailBinderProcess from '../imports/detail-binder-process.webp'
import detailLfpHighDensity from '../imports/detail-lfp-high-density.webp'
import researchHighEnergyDensity from '../imports/research-high-energy-density.jpg'
import researchDryRheology from '../imports/research-dry-rheology.jpg'
import researchCbd from '../imports/research-cbd.jpg'
import researchAbc from '../imports/research-abc.jpg'
import researchDryAnodeMap from '../imports/research-dry-anode-map.jpg'
import researchDryAdditive from '../imports/research-dry-additive.jpg'
import detailWetVsDry from '../imports/detail-wet-vs-dry.jpg'
import detailDryProcessIssues from '../imports/detail-dry-process-issues.jpg'
import detailAbcComposite from '../imports/detail-abc-composite.jpg'
import detailDigitalTwin from '../imports/detail-digital-twin.jpg'
import detailDemSimulation from '../imports/detail-dem-simulation.jpg'
import detailPtcPrimer from '../imports/detail-ptc-primer.jpg'
import detailConductiveAdditives from '../imports/detail-conductive-additives.webp'
import detailDispersantCbd from '../imports/detail-dispersant-cbd.webp'
import detailDryAnode from '../imports/detail-dry-anode.jpg'
import detailDryAdditive from '../imports/detail-dry-additive.jpg'
import detailDryQuantification from '../imports/detail-dry-quantification.jpg'
import researchVietnamDeputyPmVisit1 from '../imports/research-vietnam-deputy-pm-visit-1.jpg'
import researchVietnamDeputyPmVisit2 from '../imports/research-vietnam-deputy-pm-visit-2.jpg'
import researchVietnamDeputyPmVisit3 from '../imports/research-vietnam-deputy-pm-visit-3.jpg'
import galleryKwonAdvsPaper from '../imports/gallery-kwon-advs-paper.jpg'
import awardsJiwonWooPoster2026 from '../imports/awards-jiwon-woo-poster-2026.jpg'
import awardsJiwonWooKecsFall2026 from '../imports/awards-jiwon-woo-kecs-fall-2026.jpg'
import kecsFall20261Group from '../imports/kecs-fall-2026-1-group.jpg'
import kecsFall20262JiwonTalk from '../imports/kecs-fall-2026-2-jiwon-talk.jpg'
import kecsFall20263JiwonTalk from '../imports/kecs-fall-2026-3-jiwon-talk.jpg'
import kecsFall20264MinsooPoster from '../imports/kecs-fall-2026-4-minsoo-poster.jpg'
import kecsFall20265SeogwiDawon from '../imports/kecs-fall-2026-5-seogwi-dawon.jpg'
import kecsFall20266Photobooth from '../imports/kecs-fall-2026-6-photobooth.jpg'
import kcers2026YooInvited1 from '../imports/kcers-2026-yoo-invited-1.jpg'
import kcers2026YooInvited2 from '../imports/kcers-2026-yoo-invited-2.jpg'
import kcers2026YooInvitedAbstract from '../imports/kcers-2026-yoo-invited-abstract.jpg'
import labLifeKistAutumnFesta1 from '../imports/lab-life-kist-autumn-festa-1.jpg'
import labLifeKistAutumnFesta2 from '../imports/lab-life-kist-autumn-festa-2.jpg'
import labLifeFarewellDinner1 from '../imports/lab-life-farewell-dinner-2026-1.jpg'
import labLifeFarewellDinner2 from '../imports/lab-life-farewell-dinner-2026-2.jpg'

export interface Publication {
  id: string
  title: string
  authors: string // † after a name = equal contribution, * = corresponding author
  journal: string
  year: number
  link: string // https://doi.org/…
  volume?: string // volume(issue), pages or article number
  impactFactor?: number
  isCorresponding?: boolean
  coverImage?: string
  isCoverArticle?: boolean
  abstract?: string
}

// Single source of truth for lab publications — the Publications page and
// the Home page "Featured Publications" section both read from this array,
// so updating it here keeps both pages in sync. The first 4 entries are
// shown as "Featured Publications" on Home (PUBLICATIONS.slice(0, 4)),
// so their order matters; the rest just need to be grouped correctly by year.
export const PUBLICATIONS: Publication[] = [
  {
    id: 'p1',
    year: 2026,
    title: 'A Dispersant-Driven Carbon-Binder Domains Homogeneity in High-Energy-Density Electrodes for Lithium-Ion Batteries',
    authors: 'D.S. Kwon†, M.Y. Seo†, J. Ahn†, Y.J. Jeong, W. Shin, W. Ko, M.J. Kim, J. Lee, W.Y. Jeon, M.J. Choi, K.I. Kim, J.J. Eom, S.Y. Oh, H. Lee, J. Bang, J. Kim*, Y.J. Kim*, J.K. Yoo*',
    journal: 'Advanced Science',
    volume: '13(62), e77293',
    link: 'https://doi.org/10.1002/advs.77293',
    coverImage: pubAdvs2026Fig1,
  },
  {
    id: 'p2',
    year: 2026,
    title: 'Concurrently Achieving 10 mAh cm⁻² and Ultralow Binder Content via Active-Surface-Guided Fibrillation for Fab-Scale Dry-Processed Lithium-ion Batteries',
    authors: 'J. Park†, H. Oh†, J.H. Lim, S. Jung, N. Yoo, J.K. Yoo*, K.M. Jeong*, K.Y. Park*',
    journal: 'Advanced Energy Materials',
    volume: '16(7), e04005',
    link: 'https://doi.org/10.1002/aenm.202504005',
    coverImage: pubAenm2026Fig1,
  },
  {
    id: 'p3',
    year: 2026,
    title: 'Ultrahigh-Mass-Loading Electrodes With Enhanced Homogeneity Using a High-Concentration Slurry for Lithium-Ion Batteries',
    authors: 'J.K. Park†, W. Shin†, W. Jo†, H.J. Lee, W.Y. Jeon, J. Ahn, J. Yoon, Y.J. Jeong, J. Oh, M. Kang, M.J. Choi, J. Joo, J. Kim, S.K. Cho, J.D. Park*, J. Nam*, J.K. Yoo*',
    journal: 'Carbon Energy',
    volume: '8(1), e70108',
    link: 'https://doi.org/10.1002/cey2.70108',
    coverImage: pubCey2026Fig1,
  },
  {
    id: 'p4',
    year: 2026,
    title: 'Fluorine-Free Binder Strategies for High-Nickel Cathodes: Toward PFAS-Free Lithium-Ion Batteries',
    authors: 'W. Shin†, D.S. Kwon†, M. Kim, J. Woo, H.G. Jung, J. Bang, J. Shim, J.K. Yoo*',
    journal: 'ChemSusChem',
    volume: '19(1), e202501943',
    link: 'https://doi.org/10.1002/cssc.202501943',
    coverImage: pubCssc2026Fig1,
  },
  {
    id: 'p5',
    year: 2025,
    title: 'Enhancing Structural Flexibility in P2-type Ni-Mn-based Na-layered Cathodes for High Power-Capability and Fast Charging/Discharging Performance',
    authors: 'B. Ku†, J. Ahn†, H. Lee, H. Ahn, J. Lee, H. Kweon, M. Choi, H.G. Jung, K. Ihm, E. Sim, J.K. Yoo*, J. Kim*',
    journal: 'Energy Storage Materials',
    volume: '74, 103930',
    link: 'https://doi.org/10.1016/j.ensm.2024.103930',
    coverImage: pubEsm2025Fig1,
  },
  {
    id: 'p6',
    year: 2024,
    title: 'A Fluorine-Free Binder with Organic-Inorganic Crosslinked Networks Enabling Structural Stability of Ni-Rich Layered Cathodes in Lithium-Ion Batteries',
    authors: 'J. Jang†, J. Ahn†, J. Ahn†, U. Jeong, J. Yoon, J.K. Park, W. Shin, M.J. Kang, M.K. Cho, D.J. Kang, J. Kim*, J.K. Yoo*, H.G. Im*',
    journal: 'Advanced Functional Materials',
    volume: '34(42), 2410866',
    link: 'https://doi.org/10.1002/adfm.202410866',
    coverImage: pubAfm2024Fig1,
  },
  {
    id: 'p7',
    year: 2023,
    title: 'Stable High-Voltage Operation of Oxygen Redox in P2-type Na-Layered Oxide Cathode at Fast Discharging via Enhanced Kinetics',
    authors: 'B. Ku†, H. Ahn†, S. Lee, J. Ahn, M. Choi, J. Kang, H. Park, J. Kim, A.Y. Kim, H.G. Jung, J.K. Yoo*, J. Kim*',
    journal: 'Energy Storage Materials',
    volume: '62, 102952',
    link: 'https://doi.org/10.1016/j.ensm.2023.102952',
    coverImage: pubEsm2023Fig1,
  },
  {
    id: 'p8',
    year: 2023,
    title: 'Gel Polymer Electrolyte with Improved Adhesion Property Based on Poly(4-hydroxybutyl acrylate) for Lithium-Ion Batteries',
    authors: 'H.J. Choi†, Y.J. Jeong†, H.S. Choi, J.S. Kim, J. Ahn, W. Shin, B.M. Jung, E. Cho, H.J. Lee, J.H. Choi, M.J. Choi, J. Yoon, J.W. Yi, G.T. Hwang, J.K. Yoo*, K. Chung*',
    journal: 'Chemical Engineering Journal',
    volume: '474, 145673',
    link: 'https://doi.org/10.1016/j.cej.2023.145673',
    coverImage: pubCej2023aFig1,
  },
  {
    id: 'p9',
    year: 2023,
    title: 'Highly Efficient Oxidation of Single-Walled Carbon Nanotubes in Liquid Crystalline Phase and Dispersion for Applications in Li-Ion Batteries',
    authors: 'J.H. Kim†, J. Ahn†, H.M. Kim, J.Y. Cho, D.G. Lee, Y. Oh, J.H. Park, J.S. Kim, J.K. Yoo*, J.T. Han*',
    journal: 'Chemical Engineering Journal',
    volume: '458, 141350',
    link: 'https://doi.org/10.1016/j.cej.2023.141350',
    coverImage: pubCej2023bFig1,
  },
  {
    id: 'p10',
    year: 2022,
    title: 'A High-Energy Conversion-Type Cathode Activated by Amorpholization for Li Rechargeable Batteries',
    authors: 'Y. Lee, J. Kang, J. Ahn, W. Ko, H. Park, S. Lee, S. Lee, J.K. Yoo*, J. Kim*',
    journal: 'Journal of Materials Chemistry A',
    volume: '10(37), 20080–20089',
    link: 'https://doi.org/10.1039/d2ta02167f',
    coverImage: pubJmca2022Fig1,
  },
  {
    id: 'p11',
    year: 2022,
    title: 'Synergetic Effect of Hybrid Conductive Additives for High-Capacity and Excellent Cyclability in Si Anodes',
    authors: 'B.I. Yoo, H.M. Kim, M.J. Choi*, J.K. Yoo*',
    journal: 'Nanomaterials',
    volume: '12(19), 3354',
    link: 'https://doi.org/10.3390/nano12193354',
    coverImage: pubNano2022aFig1,
  },
  {
    id: 'p12',
    year: 2022,
    title: 'Solvent-Free Fabrication of Thick Electrodes in Thermoplastic Binders for High Energy Density Lithium-Ion Batteries',
    authors: 'H.M. Kim, B.I. Yoo, J.W. Yi, M.J. Choi*, J.K. Yoo*',
    journal: 'Nanomaterials',
    volume: '12(19), 3320',
    link: 'https://doi.org/10.3390/nano12193320',
    coverImage: pubNano2022bFig1,
  },
  {
    id: 'p13',
    year: 2022,
    title: 'A Novel Organosilicon-Type Binder for LiCoO2 Cathode in Li-Ion Batteries',
    authors: 'J. Ahn†, H.G. Im†, Y. Lee†, D. Lee, H. Jang, Y. Oh, K. Chung, T. Park, M.K. Um, J.W. Yi, J. Kim*, D.J. Kang*, J.K. Yoo*',
    journal: 'Energy Storage Materials',
    volume: '49, 58–66',
    link: 'https://doi.org/10.1016/j.ensm.2022.04.005',
    coverImage: pubEsm2022Fig1,
  },
  {
    id: 'p14',
    year: 2021,
    title: 'K1.5VOPO4F0.5: A Novel High-Power and High-Voltage Cathode for Rechargeable K-Ion Batteries',
    authors: 'H. Park, W. Ko, Y. Lee, J. Kang, J. Ahn, J.K. Yoo*, J. Kim*',
    journal: 'Journal of Materials Chemistry A',
    volume: '9(19), 11802–11811',
    link: 'https://doi.org/10.1039/d1ta02247d',
    coverImage: pubJmca2021Fig1,
  },
  {
    id: 'p15',
    year: 2021,
    title: 'Multifunctional Additives for High-Energy-Density Lithium-Ion Batteries: Improved Conductive Additive/Binder Networks and Enhanced Electrochemical Properties',
    authors: 'J. Ahn, B. Park, J. Kim, M.K. Um, J.W. Yi*, J.K. Yoo*',
    journal: 'ACS Applied Materials & Interfaces',
    volume: '13(17), 19970–19982',
    link: 'https://doi.org/10.1021/acsami.1c00848',
    coverImage: pubAcsami2021Fig1,
  },
  {
    id: 'p16',
    year: 2019,
    title: 'Optimization of Carbon Nanotubes as Conductive Additives for High-Energy-Density Electrodes for Lithium-Ion Batteries',
    authors: 'J.K. Yoo, Y. Oh, T. Park, K.E. Lee, M.K. Um, J.W. Yi*',
    journal: 'Energy Technology',
    volume: '7(5), 1800845',
    link: 'https://doi.org/10.1002/ente.201800845',
  },
]

export interface ResearchArea {
  id: string
  navLabel: string
  title: string
  subtitle: string
  description: string[]
  details: string[]
  image?: string
  color: string
  // Detail page (/research/areas/:id) — same template as the overview pillar pages
  lead: string
  ko: { title: string; text: string } // Korean summary paragraph on the detail page (for Korean searches)
  summary: (string | { value: string; text: string })[] // plain points, or key figures shown as tiles
  moreDescription: string[]
  inDetail?: { heading: string; text: string }[] // "In Detail" text; default: description + moreDescription
  figures: { src: string; title?: string; caption: string }[] // research figures on the detail page (the card image is not repeated there)
  related: string[] // ids of related areas / topics, linked from the detail page
  publicationIds: string[]
}

export const RESEARCH_AREAS: ResearchArea[] = [
  {
    id: 'thick-slurry',
    navLabel: 'High-Concentration Slurry',
    title: 'Thick Electrode & High-Concentration Slurry',
    subtitle: "Wet-Slurry Manufacturing",
    description: [
      "We push wet-processed electrodes to ultrahigh mass loading with high-solids slurries. One-component binder–CNT solutions raise the solid content above 77 wt% while keeping the conductive network uniform — cutting solvent use and drying energy (Carbon Energy, 2026).",
    ],
    details: [
      "High-solids (>77 wt%) one-component slurry",
      "Uniform CBD through the electrode thickness",
      "Lower solvent use and faster drying",
    ],
    image: researchThickSlurry,
    color: '#1a4aad',
    lead: 'Thick, uniform electrodes from slurries that need less solvent.',
    ko: { title: '후막 전극 · 고농도 슬러리', text: '습식 공정에서 바인더와 CNT를 함께 분산해 고형분 77 wt% 이상의 고농도 슬러리를 만들고, 용매 사용량을 약 30% 줄여 건조 시간을 단축합니다. 이를 통해 12 mAh cm⁻² 이상의 고로딩 후막 전극을 균일하게 코팅하며, 기존보다 적은 0.6 wt%의 CNT로도 낮은 저항을 얻습니다.' },
    summary: [
      { value: '>77 wt%', text: 'Solid content, reached by dispersing binder and CNTs together' },
      { value: '~30% less', text: 'Solvent, which also means faster drying' },
      { value: '>12 mAh cm⁻²', text: 'High-mass-loading electrodes with better coating quality and adhesion' },
      { value: '0.6 wt% CNT', text: 'Low resistance with less CNT than the conventional 0.85 wt%' },
    ],
    moreDescription: [],
    inDetail: [
      { heading: 'Challenge', text: 'Thicker electrodes store more energy in each cell, but they are harder to make. A conventional slurry contains a lot of solvent. While a thick coating dries, the binder and carbon move toward the surface with that solvent, which leaves the electrode uneven and weakly attached to the foil.' },
      { heading: 'Approach', text: 'We disperse the binder and carbon nanotubes (CNTs) together before adding the active material. This integrated binder–CNT composite (IBC) solution raises the solid content of the slurry above 77 wt%, so there is less solvent to remove and less movement of binder and carbon during drying.' },
      { heading: 'Result', text: 'The resulting electrodes are more uniform through their thickness, adhere better and have low resistance, even with less CNT than the conventional electrode (0.6 vs. 0.85 wt%). Using less solvent and drying faster can also save energy in production (Carbon Energy, 2026).' },
    ],
    figures: [
      { src: pubCey2026Fig1, title: 'High-concentration slurry system at a glance', caption: "Schematic illustration of comparison by electrodes' manufacturing process; pristine-applied electrode with low-solids content (70 wt%) and IBC solution-applied electrode with high-solids content (77 wt%) (Carbon Energy, 2026)." },
    ],
    related: ['high-density', 'conductive-additives', 'cbd-homogeneity', 'fluorine-free', 'dry-electrode'],
    publicationIds: ['p3', 'p1'],
  },
  {
    id: 'dry-electrode',
    navLabel: 'Dry Electrode Processing',
    title: 'Dry Electrode Processing',
    subtitle: "Solvent-Free Fabrication",
    description: [
      "We develop solvent-free dry electrodes for high-loading, thick cathodes and anodes. Using spray-dried active-material composites, we shorten fabrication time and improve processability, achieving a high areal capacity of 10 mAh cm⁻² even at ultralow binder content. We are now extending this work to continuous, extruder-based dry electrode manufacturing.",
    ],
    details: [
      "ABC composites for NCM and bimodal LFP",
      "Rheology-guided PTFE fibrillation",
      "Double-layer dry anodes & continuous extrusion",
    ],
    image: researchDryElectrode,
    color: '#003087',
    lead: 'Solvent-free dry electrodes for high-loading cathodes and anodes — 10 mAh cm⁻² even at ultralow binder content.',
    ko: { title: '건식 전극 공정', text: '용매를 쓰지 않는 건식 공정으로 양극과 음극의 고로딩 후막 전극을 만들며, 매우 적은 바인더 함량에서도 10 mAh cm⁻²를 달성합니다. 활물질–바인더–CNT(ABC) 복합 분말, PTFE 섬유화의 정량 분석, 이중층 건식 전극을 거쳐 압출기 기반의 연속 건식 공정을 목표로 합니다.' },
    summary: [
      'Spray-dried active material–binder–CNT (ABC) composites for NCM and bimodal LFP',
      'Rheology-guided quantification of PTFE fibrillation, from powder to free-standing film',
      'Double-layer dry electrodes and functional additives for adhesion and fast charging',
      'Toward continuous, extruder-based dry electrode manufacturing',
    ],
    moreDescription: [],
    inDetail: [
      { heading: 'Challenge', text: 'In the wet process, the solvent (NMP) has to be evaporated in a long drying line, which takes space, energy and investment. As it evaporates, the solvent also carries the carbon–binder domain (CBD) toward the surface. The thicker the electrode, the harder it is to keep its structure uniform.' },
      { heading: 'Approach', text: 'We make electrodes from powder, without solvent. The active material, conductive additive and PTFE binder are mixed and kneaded into a dough, where PTFE forms fine fibrils that hold the particles together. The dough is then ground into granules and rolled into a film. To obtain a uniform CBD, we focus on dispersing carbon nanotubes (CNTs) evenly and optimizing the granule size. Both are difficult without a solvent, and both affect the electrode surface and cell performance.' },
      { heading: 'Result', text: 'With spray-dried active-material composites, we shorten fabrication time, improve processability and reach a high areal capacity of 10 mAh cm⁻² even at ultralow binder content. We are now extending this work to continuous, extruder-based manufacturing.' },
    ],
    figures: [
      { src: detailWetVsDry, title: 'Wet vs. dry process', caption: 'Process and performance comparison of wet and dry electrodes. The dry process needs no solvent drying and makes thicker electrodes feasible, while dispersion and rate performance remain to be improved (AM: active material, C·A: conductive additive).' },
      { src: detailDryProcessIssues, title: 'Current issues in the dry process', caption: 'Dry electrodes with a uniform CBD require even CNT dispersion and an optimized granule size. Includes material from J. Dyn. Behav. Mater. 2, 326–336 (2016) and J. Energy Storage 148, 120316 (2026).' },
    ],
    related: ['abc-composite', 'dry-quantification', 'dry-anode', 'dry-additive', 'conductive-additives', 'digital-twin'],
    publicationIds: ['p2'],
  },
  {
    id: 'conductive-additives',
    navLabel: 'Conductive Additives',
    title: 'Conductive Additives',
    subtitle: "Carbon Black · CNT · Hybrid Additives",
    description: [
      "From carbon black to MWCNT and SWCNT, we study how conductive additives build percolating electron networks inside high-loading electrodes at minimal content. Our work spans CNT dispersion and dispersant–binder design for homogeneous carbon–binder domains (Adv. Sci., 2026), and hybrid additives — such as SWCNT with porous carbon — that also keep ion pathways open in thick electrodes.",
    ],
    details: [
      "Low percolation threshold",
      "CNT dispersion & dispersant design",
      "Hybrid additives for electron & ion transport",
    ],
    image: researchConductiveAdditives,
    color: '#003087',
    lead: 'More active material, less additive: CNTs that connect the electrode at very low content.',
    ko: { title: '도전재', text: '탄소나노튜브(CNT) 같은 도전재가 아주 적은 함량으로도 전극 전체를 연결하도록 설계해, 그만큼 활물질 비율을 높입니다. CNT를 고르게 분산하고 여러 탄소를 함께 쓰는 하이브리드 도전재로 전자와 이온의 이동을 함께 개선합니다.' },
    summary: [
      { value: 'Low percolation', text: 'A continuous electron network at a very small additive content' },
      { value: 'More active material', text: 'Less additive leaves more room for the material that stores energy' },
      { value: 'Even dispersion', text: 'CNTs spread uniformly around the active particles' },
      { value: 'Hybrid additives', text: 'Combined carbons that support both electron and ion transport' },
    ],
    moreDescription: [],
    inDetail: [
      { heading: 'Challenge', text: 'A high-energy-density electrode needs a higher fraction of active material, which leaves less room for conductive additives. If the additive content falls too low, the particles are no longer connected and the cell loses performance.' },
      { heading: 'Approach', text: 'We develop conductive additives with a low percolation threshold, the smallest content at which a continuous electron network forms. Carbon nanotubes (CNTs) are long and thin, so they connect the active particles with much less material than carbon black. We also study how to disperse CNTs evenly, and how to combine them with other carbons, such as porous carbon, to keep ion pathways open in thick electrodes.' },
      { heading: 'Outlook', text: 'We compare carbon black, MWCNT and SWCNT in conductivity, rate capability and cost to find the right additive, or combination of additives, for each electrode. The goal is to reduce the additive content while improving cell performance.' },
    ],
    figures: [
      { src: detailConductiveAdditives, title: 'Why highly conductive additives', caption: 'Conductive additives with a low percolation threshold are essential for high-energy-density electrodes with a higher fraction of active material. CNT additives are developed to reduce the additive content in the electrode while improving cell performance.' },
    ],
    related: ['cbd-homogeneity', 'thick-slurry', 'dry-electrode', 'abc-composite', 'digital-twin'],
    publicationIds: ['p9', 'p16'],
  },
  {
    id: 'fluorine-free',
    navLabel: 'Fluorine-Free Binder',
    title: 'Fluorine-Free Binder Development',
    subtitle: "Sustainable Electrode Chemistry",
    description: [
      "PVDF needs toxic NMP and faces tightening PFAS regulation. We design fluorine-free binders — organosilicon, siloxane-hybrid and TPU-based systems — for high-nickel, LCO and LFP cathodes. Slurry properties, coatability and cell performance can reach the PVDF level; adhesion is what we are improving now.",
    ],
    details: [
      "PFAS-free strategies for Ni-rich cathodes",
      "TPU binders for LFP electrodes",
    ],
    image: researchFluorineFree,
    color: '#2a5fc4',
    lead: 'Fluorine-free binders to replace PVDF, developed from the molecule to the real manufacturing process.',
    ko: { title: '비불소계 바인더', text: 'PVDF를 대체하는 비불소계(PFAS-free) 바인더를 분자 설계부터 실제 전극 제조 공정까지 개발합니다. 하이니켈 양극과 LFP 전극에 적용해 슬러리, 코팅, 셀 성능을 PVDF와 비교 평가합니다.' },
    summary: [
      'PFAS-free strategies for Ni-rich cathodes',
      'TPU-based binders for LFP electrodes',
      'Thermoset and thermoplastic binders compared with PVDF from solution to slurry, electrode and cell',
      'Slurry, coating and cell performance on par with PVDF; adhesion under improvement, for example through higher solid content',
    ],
    moreDescription: [
      'A binder has to hold a thick electrode together through calendering and cycling. We design crosslinked networks that anchor to the active-material surface, and tune binder structure and slurry solid content to raise adhesion.',
      'Good basic properties are not enough on their own. We check each binder at every intermediate stage, including dispersion, shear thinning, coating uniformity, adhesion, cohesion and resistance, before judging it in a cell.',
    ],
    figures: [
      { src: detailBinderVsPvdf, title: 'Fluorine-free vs. PVDF binders', caption: 'With fluorine-free binders, slurry properties (solid content), coatability and cell performance can reach the PVDF level, while adhesion still needs improvement.' },
      { src: detailBinderProcess, title: 'Binder development that considers electrode manufacturing', caption: 'Beyond modifying basic binder properties, performance has to be improved at the intermediate stages (slurry, electrode) and verified in the real manufacturing process (ChemSusChem, 2026).' },
    ],
    related: ['thick-slurry', 'high-density', 'conductive-additives', 'cbd-homogeneity'],
    publicationIds: ['p4', 'p6', 'p13'],
  },
  {
    id: 'digital-twin',
    navLabel: 'Digital Twin & Process Simulation',
    title: 'Digital Twin & Process Simulation',
    subtitle: "Simulation-Guided Design",
    description: [
      "We build digital twins of wet and dry electrodes to compare CBD distribution, tortuosity and effective Li⁺ diffusivity in 3D, and use DEM (discrete element method) particle simulations to link mixing, kneading and calendering to the final electrode structure.",
    ],
    details: [
      "3D digital twins of wet vs. dry electrodes",
      "Tortuosity & effective diffusivity analysis",
      "DEM process simulation",
    ],
    image: researchDigitalTwin,
    color: '#1a4aad',
    lead: 'Electrode digital twins and process simulation that predict structure and performance before fabrication.',
    ko: { title: '디지털 트윈 · 공정 시뮬레이션', text: '습식·건식 전극의 3차원 디지털 트윈으로 도전재–바인더 영역(CBD) 분포, 굴곡도, 유효 확산도를 비교하고, 입자 단위 DEM 시뮬레이션으로 혼합·니딩·압연 공정을 해석합니다. 공정 데이터베이스와 AI를 연계해 전극을 만들기 전에 구조와 성능을 예측하는 것을 목표로 합니다.' },
    summary: [
      '3D digital twins of wet- and dry-processed electrodes',
      'CBD distribution, tortuosity and effective Li⁺ diffusivity compared in 3D',
      'Particle-scale (DEM) simulation of mixing, kneading and calendering',
      'Linked with the process database and AI toward automated manufacturing',
    ],
    moreDescription: [],
    inDetail: [
      { heading: 'Digital twin', text: 'Wet and dry processing lead to different internal structures in thick electrodes. We reconstruct electrodes in 3D by FIB-SEM tomography and build digital twins of the top and bottom regions of wet- and dry-processed electrodes. The models quantify the distribution of the carbon–binder domain (CBD), electrical conductivity and Li⁺ diffusion. In this comparison, the CBD is more evenly distributed in the dry electrode, with a smaller difference between top and bottom.' },
      { heading: 'DEM: challenge', text: 'Powder mixing is the first step of the dry process. It sets how well the active material, conductive additive and binder are dispersed, which in turn governs PTFE fibrillation and the CBD structure in later steps. How composition and mixing conditions affect the behavior of the powder is still not well understood.' },
      { heading: 'DEM: approach', text: 'We use discrete element method (DEM) simulations to follow the interactions between particles during dry mixing. The model is calibrated with powder flowability measured in shear cell tests. Tracking the particle contact network and the mixing index over time lets us evaluate flow and dispersion, and derive the optimal mixing conditions.' },
      { heading: 'DEM: result', text: 'The predicted conditions correlate strongly with the measured conductivity and homogeneity of real powder mixtures. They also lead to uniform PTFE fibrillation and a sound electrode structure, and electrochemical tests support the link between process, structure and performance. The result is a predictive framework for optimizing dry mixing when new powders are introduced.' },
    ],
    figures: [
      { src: detailDigitalTwin, title: '3D microstructure analysis and digital twin modeling of thick electrodes', caption: 'Left: 3D reconstruction and digital twin mapping of the CBD microstructure in HNBR- and AFPA-based electrodes at 20 mg cm⁻², showing FIB-SEM tomography, 3D segmentation with porosity, effective ionic diffusivity and tortuosity with Li⁺ diffusion channels, and electrical conductivity and resistance with electron channels. Right: digital twin-based 3D modeling of the top and bottom regions of wet- (WT, WB) and dry-processed (DT, DB) electrodes, comparing 3D inhomogeneity, electrical conductivity and effective diffusivity.' },
      { src: detailDemSimulation, title: 'DEM simulation across the dry electrode process', caption: 'DEM simulation of each dry-process step: mixing (powder mixture), kneading (electrode dough), grinding (electrode granules) and sheeting (electrode film), to predict optimal process conditions for dry electrodes. The mixing panel compares the Lacey mixing index of the reference and ABC powders (AM: active material, CA: conductive additive, ABC: ABC composite).' },
    ],
    related: ['dry-electrode', 'thick-slurry', 'conductive-additives', 'dry-quantification'],
    publicationIds: [],
  },
  {
    id: 'non-flammable',
    navLabel: 'Non-Flammable Batteries',
    title: 'Non-Flammable Batteries',
    subtitle: "Battery Safety · SAFE Program",
    description: [
      "Thermal runaway remains a key barrier for high-energy cells. In the national SAFE program, we develop PTC (positive temperature coefficient) primer foils that cut off current before the separator melts (<130 °C) while preserving thick dry-electrode performance.",
    ],
    details: [
      "PTC primer foil for thermal-runaway prevention",
      "Safety-compatible thick dry electrodes",
      "Cell-level safety evaluation",
    ],
    image: researchNonFlammable,
    color: '#2a5fc4',
    lead: 'PTC primer foils that cut off current before thermal runaway — safety without sacrificing thick-electrode performance.',
    ko: { title: '안전한 배터리 · PTC 프라이머 호일', text: '열폭주가 시작되기 전에 전류를 차단하는 PTC 프라이머 호일을 집전체에 적용해, 후막 전극의 성능을 유지하면서 배터리 안전성을 높입니다. 분리막이 녹기 전(130 °C 미만)에 저항이 급격히 높아지도록 설계하며, 국가 SAFE 사업에서 셀 단위 안전성을 평가합니다.' },
    summary: [
      'PTC (positive temperature coefficient) primer foil on the current collector',
      'Current cut-off below the separator melting point (<130 °C)',
      'Compatible with thick dry electrodes',
      'Cell-level safety evaluation within the national SAFE program',
    ],
    moreDescription: [],
    inDetail: [
      { heading: 'Challenge', text: 'Thermal runaway remains a key barrier to high-energy lithium-ion batteries. When a cell overheats, the current still flowing through it generates additional heat. The current has to be interrupted early, before the separator melts, and without giving up the performance of thick dry electrodes.' },
      { heading: 'Approach', text: 'We develop primer foils with a positive temperature coefficient (PTC), meaning that their resistance rises with temperature. The primer layer combines a low percolation threshold with a PTC mechanism driven by thermal expansion. It conducts well during normal operation, but at elevated temperatures the conductive network is disrupted and the resistance increases sharply. We blend polymers with distinct properties to balance room-temperature performance and high-temperature safety.' },
      { heading: 'Result', text: 'The primer foil interrupts current below 130 °C, before the separator melts, and suppresses additional heat generation while preserving thick dry-electrode performance. Because the layer sits between the current collector and the electrode, it builds safety into the cell without modifying the electrode itself.' },
    ],
    figures: [
      { src: detailPtcPrimer, title: 'PTC primer foil strategy for suppressing thermal runaway', caption: 'Left: progression of thermal runaway (T1–T3) and the electrode-level strategy, in which a PTC primer layer between the Al foil and the dry thick electrode keeps conductivity at room temperature but raises its resistance sharply at high temperature, mitigating thermal runaway at an early stage (T1). Right: blending two polymers with complementary properties (thermal response and mechanical stability) strengthens the PTC response. On heating, the connected carbon black network is disrupted. The PTC primer discharges like a commercial primer at room temperature and cuts off immediately at high temperature.' },
    ],
    related: ['dry-electrode', 'thick-slurry'],
    publicationIds: [],
  },
]

// Focused topics without their own card image. Same detail-page template
// (/research/areas/:id); listed under "More topics" on the Research Areas page
// and opened directly from the home research map.
export interface ResearchTopic extends Omit<ResearchArea, 'image'> {
  parent: string // id of the Research Area it belongs to
  preview?: string // picture for the map preview (left blank until the topic has its own)
}

export const RESEARCH_TOPICS: ResearchTopic[] = [
  {
    id: 'high-density',
    parent: 'thick-slurry',
    preview: researchHighEnergyDensity,
    navLabel: 'High-Energy-Density Electrodes',
    title: 'High-Energy-Density Electrodes',
    subtitle: 'Dense Electrode Design',
    color: '#1a4aad',
    description: ['Electrodes that fit more active material into the same volume while keeping ion and electron pathways connected.'],
    details: ['Dense particle packing', 'Higher solid content', 'Connected pathways'],
    lead: 'Dense electrodes designed to store more energy in the same volume.',
    ko: { title: '고밀도 전극', text: '같은 부피에 더 많은 에너지를 저장하도록 전극을 치밀하게 설계합니다. LFP 마이크로 복합체, MWCNT, TPU 바인더로 슬러리 고형분을 50 wt%에서 55 wt%로 높이고, 압연 과정에서 입자가 재배열되어 치밀한 전극이 만들어집니다.' },
    summary: [
      'Slurry solid content raised from 50 to 55 wt% with LFP microcomposites, MWCNT and a TPU binder',
      'Homogeneous CEI layer and homogeneous Li⁺ transport',
      'Connected electron pathways within and between composite particles',
      'Particles rearrange and compact during calendering to give a dense electrode',
    ],
    moreDescription: ['LFP nanoparticles need a lot of solvent and tend to form uneven transport structures in thick electrodes. Gathering them into microcomposites raises the solid content of the slurry, and the composites rearrange under the roll to fill the space between them, so the electrode becomes dense while its transport pathways stay even.'],
    figures: [
      { src: detailLfpHighDensity, title: 'High-density LFP electrode strategy', caption: 'Nanoparticle-based vs. microcomposite-based LFP electrodes: solid content, CEI layer, Li⁺ and electron transport, and compaction during calendering.' },
    ],
    related: ['thick-slurry', 'fluorine-free', 'cbd-homogeneity'],
    publicationIds: [],
  },
  {
    id: 'cbd-homogeneity',
    parent: 'conductive-additives',
    preview: researchCbd,
    navLabel: 'CBD Homogeneity',
    title: 'Carbon–Binder Domain Homogeneity',
    subtitle: 'Uniform Electrode Structure',
    color: '#003087',
    description: ['Uniform distribution of carbon and binder through the electrode thickness.'],
    details: ['Connected conductive network', 'Uniform binder distribution', 'Open ion pathways'],
    lead: 'The right dispersant lets carbon and binder form one connected, uniform network.',
    ko: { title: '도전재–바인더 영역(CBD) 균일성', text: '알맞은 분산제를 사용해 탄소와 바인더가 전극 안에서 하나로 연결된 균일한 네트워크를 이루도록 합니다. 활물질 97.9 wt%, CNT 0.425 wt%의 고에너지밀도 전극에서도 바인더가 고르게 분포하고, 전자와 리튬 이온의 이동 경로가 잘 연결됩니다.' },
    summary: [
      { value: '97.9 wt%', text: 'Active material, leaving very little room for carbon and binder' },
      { value: '0.425 wt% CNT', text: 'Enough for strong electrochemical performance when the CBD is well structured' },
      { value: 'Uniform binder', text: 'Binder spread evenly through the electrode instead of forming a gradient' },
      { value: 'Connected pathways', text: 'Continuous routes for electrons, and well-connected pores for Li⁺' },
    ],
    moreDescription: [],
    inDetail: [
      { heading: 'Challenge', text: 'A high-energy-density electrode should contain as much active material as possible. With less conductive additive and binder, however, electrons move less easily and the electrode holds together less well. The small amount that remains has to form a well-structured carbon–binder domain (CBD).' },
      { heading: 'Approach', text: 'Carbon nanotubes (CNTs) need a dispersant, and its compatibility with the binder shapes the CBD. We use an aromatic-functionalized polyacrylate (AFPA) that interacts strongly with CNTs and also has a high affinity for the PVDF binder. The conventional dispersant, hydrogenated nitrile butadiene rubber (HNBR), is poorly compatible with PVDF and separates from it.' },
      { heading: 'Result', text: 'With AFPA, the binder is distributed uniformly and PVDF stays in its α-phase, while HNBR leads to the β-phase. The CBD holds together better, and electron and ion pathways stay connected even at high mass loading. The electrode performs better with a CNT content as low as 0.425 wt% (Advanced Science, 2026).' },
    ],
    figures: [
      { src: detailDispersantCbd, title: 'Dispersant-driven CBD structure', caption: 'Schematic illustration depicting how dispersant-induced CBD morphology governs binder crystalline phase and distribution, thereby affecting ion and electron transport networks (Advanced Science, 2026).' },
    ],
    related: ['conductive-additives', 'thick-slurry', 'fluorine-free'],
    publicationIds: ['p1', 'p15'],
  },
  {
    id: 'abc-composite',
    parent: 'dry-electrode',
    preview: researchAbc,
    navLabel: 'ABC Composite',
    title: 'ABC Composite',
    subtitle: 'Dry Process Strategy',
    color: '#003087',
    description: ['Active material, binder and conductive carbon combined into one powder for scalable dry processing.'],
    details: ['Composite powder', 'Uniform distribution', 'Better dry processability'],
    lead: 'The components are combined into one powder before the dry process begins.',
    ko: { title: 'ABC 복합체', text: '분무 건조로 활물질 표면에 CNT와 바인더를 미리 붙인 활물질–바인더–CNT(ABC) 복합 분말을 만들어 건식 공정에 사용합니다. 단순 건식 혼합보다 CNT가 고르게 분포하고, 분말 취급성과 도우 형성 속도가 좋아집니다.' },
    summary: [
      'Spray drying places CNT and binder on the active material in advance',
      'More even CNT distribution than simple dry mixing',
      'Better powder handling and faster dough formation',
    ],
    moreDescription: [],
    inDetail: [
      { heading: 'Challenge', text: 'We develop solvent-free dry electrodes for high-loading, thick cathodes and anodes. Without a solvent, however, carbon nanotubes (CNTs) and binder are hard to spread evenly over the active material, and the powder has to flow and knead well for the process to be scaled up.' },
      { heading: 'Approach', text: 'We combine the active material, binder and CNTs into one composite powder (ABC) by spray drying, before the dry process begins. The composite then goes through powder mixing, kneading, milling and sheeting, and we compare it with the uncombined material at each step.' },
      { heading: 'Result', text: 'The ABC composite flows better and has a lower powder resistivity. It accelerates PTFE fibrillation, which shortens the kneading time, and improves the mechanical and electrical properties of the electrode. With spray-dried composites, we have reached a high areal capacity of 10 mAh cm⁻² even at ultralow binder content.' },
      { heading: 'Outlook', text: 'We are working to improve rate performance, and are extending the research to a continuous, extruder-based dry electrode process.' },
    ],
    figures: [
      { src: detailAbcComposite, title: 'Effects of the ABC composite at each process step', caption: 'Effects of the ABC composite at each step of the dry process, compared with a reference without the composite: better powder flow and mixing (mixing), faster PTFE fibrillation in less time at the same energy (kneading), more granules in the target size range (grinding), and a more even, compactable film with fewer edge defects (sheeting and calendering) (ABC: active material–binder–CNT composite, Ref: reference).' },
    ],
    related: ['dry-electrode', 'conductive-additives', 'dry-quantification'],
    publicationIds: ['p2'],
  },
  {
    id: 'dry-quantification',
    parent: 'dry-electrode',
    preview: researchDryRheology,
    navLabel: 'Dry-Process Quantification',
    title: 'Dry-Process Quantification',
    subtitle: 'Process Understanding',
    color: '#003087',
    description: ['Measuring each step of the dry process, from powder to film.'],
    details: ['Powder', 'Dough', 'Granule', 'Film'],
    lead: 'Every dry-process intermediate is measured, so that the process can be reproduced and scaled.',
    ko: { title: '건식 공정 정량화', text: '건식 전극 공정의 분말, 도우, 과립, 필름 등 모든 중간 단계를 측정해 공정을 재현하고 확대할 수 있게 합니다. SEM과 원소 분석으로 입자 분포를, 도우의 유변 물성으로 PTFE 섬유화 정도를 정량화하고 이를 공정 조건과 연결합니다.' },
    summary: [
      'Particle distribution by SEM and elemental mapping',
      'Dough rheology (LAOS–SPP) as a measure of PTFE fibrillation',
      'Granule, mechanical and electrochemical properties linked back to the process settings',
    ],
    moreDescription: [],
    inDetail: [
      { heading: 'Challenge', text: 'Dry processing is an attractive way to make thick electrodes for lithium-ion batteries. During kneading, the polytetrafluoroethylene (PTFE) binder is drawn into fibrils, forming a network that connects the particles and shapes the final electrode microstructure. This fibrillation is hard to evaluate. Microscopy shows only a small local area, so fibrillation states from different processing conditions are difficult to compare in numbers.' },
      { heading: 'Approach', text: 'We follow the effect of PTFE fibrillation through each step of the process. For the dough, large amplitude oscillatory shear (LAOS) measurements, interpreted with the sequence of physical processes (SPP) method, are used to find quantitative indicators of how the PTFE network develops. Comparing doughs with and without conductive additives separates the contribution of each component. Electron microscopy (SEM) and elemental mapping show how the particles are distributed. For the granules obtained after grinding, particle image analysis and powder shear tests give their size, shape and flow behavior. Mechanical and electrochemical tests then show how these differences carry over to the finished electrode.' },
      { heading: 'Outlook', text: 'By comparing these measurements across the process, we aim to establish quantitative relationships among processing conditions, the fibril network, powder behavior and electrode performance. These relationships can provide a basis for checking process consistency and for selecting conditions that improve dry electrodes.' },
    ],
    figures: [
      { src: detailDryQuantification, title: 'Quantifying dough and granules', caption: 'Rheology-guided characterization of the dry process. Left: structure of the dough over kneading time, followed by SEM-EDS and by LAOS measurements with SPP analysis, from the beginning of PTFE fibrillation to excessive kneading. Right: powder rheology of the granules (cohesion and flow function) and the effect of PTFE fibrillation on granule formation.' },
    ],
    related: ['dry-electrode', 'abc-composite', 'digital-twin'],
    publicationIds: ['p2'],
  },
  {
    id: 'dry-anode',
    parent: 'dry-electrode',
    preview: researchDryAnodeMap,
    navLabel: 'Dry Anode',
    title: 'Dry Anode',
    subtitle: 'Dry-Processed Anodes',
    color: '#003087',
    description: ['Thick dry-processed anodes designed for fast charging and strong adhesion.'],
    details: ['Electrode structure design', 'Fast charging', 'Strong adhesion'],
    lead: 'Anodes made without solvent and structured for fast ion transport and strong adhesion.',
    ko: { title: '건식 음극', text: '용매 없이 만든 흑연 음극을 이중층으로 설계해, 위층은 기공과 젖음성을 높여 리튬 이온 이동을 빠르게 하고 아래층은 구리 집전체와의 접착력을 강화합니다. 각 층을 따로 롤 밀링한 뒤 하나의 170 µm 이중층 전극으로 접합합니다.' },
    summary: [
      'Top layer: higher porosity and wettability for fast Li⁺ transport',
      'Bottom layer: mechanical integrity and strong adhesion at the Cu interface',
      'AG and NG layers roll-milled separately, then joined into one 170 µm double layer',
      'Wettability, pore structure, scratch and peel strength measured for each layer',
    ],
    moreDescription: [],
    inDetail: [
      { heading: 'Challenge', text: 'High energy density calls for thick electrodes, and dry processing is well suited to making them because there is no solvent to carry the binder toward the surface. Graphite, however, has slow kinetics during charging. The thicker the anode, the harder it is for lithium ions to travel through it, which limits fast charging. The porosity and tortuosity of the electrode therefore have to be controlled.' },
      { heading: 'Approach', text: 'The upper part of the anode needs open pores for ion transport, while the lower part has to overcome the weak adhesion of dry electrodes. We choose a suitable graphite for each layer. Artificial graphite (AG) and natural graphite (NG) are roll-milled into separate films and then stacked into one double-layer electrode.' },
      { heading: 'Result', text: 'The double layer provides higher porosity at the top and mechanical integrity at the bottom. It shows better fast-charging performance than a single-layer electrode of the same composition, in which the two graphites are simply blended.' },
    ],
    figures: [
      { src: detailDryAnode, title: 'Double-layer strategy for dry-processed anodes', caption: 'Porosity gradient for fast charging and strong adhesion at the Cu interface: process design, electrode structure, and characterization of the top and bottom layers (AG: artificial graphite, NG: natural graphite).' },
    ],
    related: ['dry-electrode', 'dry-quantification', 'dry-additive'],
    publicationIds: [],
  },
  {
    id: 'dry-additive',
    parent: 'dry-electrode',
    preview: researchDryAdditive,
    navLabel: 'Additives for Dry Electrodes',
    title: 'Additives for Dry Electrodes',
    subtitle: 'Functional Materials',
    color: '#003087',
    description: ['Functional additives that improve the structure and performance of dry electrodes.'],
    details: ['Functional additives', 'CNT dispersion', 'Uniform network'],
    lead: 'Functional additives that spread carbon nanotubes evenly through thick dry electrodes.',
    ko: { title: '건식 전극용 첨가제', text: '용매 없이 첨가제를 탄소나노튜브와 미리 섞어, 후막 건식 전극 전체에 CNT가 고르게 퍼지도록 합니다. 전극 두께 방향으로 도전 네트워크와 PTFE 섬유 네트워크가 균일해져 저항이 낮아지고 율속 특성과 수명이 좋아집니다.' },
    summary: [
      'An additive premixed with carbon nanotubes, without solvent',
      'More uniform conductive and PTFE networks through the electrode thickness',
      'Lower resistance, with better rate performance and cycling stability',
    ],
    moreDescription: [],
    inDetail: [
      { heading: 'Challenge', text: 'Thick dry electrodes are limited by how well electrons and ions move through them. Carbon nanotubes (CNTs) can form long conductive paths, but they tend to stay bundled and are hard to disperse without a solvent. The conductive network then becomes uneven from the top to the bottom of the electrode.' },
      { heading: 'Approach', text: 'We premix the CNTs with an additive before the usual dry process. The additive adsorbs on the CNT surface and helps to loosen the bundles while everything remains a powder. During warm kneading, the additive softens and lowers the friction between the components, so that CNTs and PTFE can slide and rearrange more easily. This lets us control the structure of the carbon–binder domain (CBD) in LFP electrodes.' },
      { heading: 'Result', text: 'Compared with electrodes containing CNTs only, those with the CNT–additive premix have lower resistance and take up electrolyte more easily. Rate performance and cycling stability both improve. Surface potential mapping (KPFM) after charging also shows a more similar electrical state at the top, middle and bottom, which points to a more uniform reaction through the thickness.' },
    ],
    figures: [{ src: detailDryAdditive, title: 'CNT–additive premixing for dry electrodes', caption: 'Premixing CNTs with an additive before powder mixing loosens CNT bundles in thick LFP dry electrodes. Expected outcomes are a homogeneous conductive network across the thickness, a continuous and interconnected PTFE fibrillar network, and an optimized pore structure for Li⁺ transport (CBD: carbon–binder domain).' }],
    related: ['dry-electrode', 'dry-anode', 'abc-composite'],
    publicationIds: [],
  },
]

// Press coverage of the lab's papers. Our own summary in Korean, links to the articles.
// Pictures come from the paper (our figure), not from the newspapers.
export interface PressItem {
  id: string
  date: string // YYYY-MM-DD
  title: string
  summary: string
  paperId: string // PUBLICATIONS id; the card shows that paper's figure and research pages link it
  articles: { outlet: string; title: string; href: string }[]
}

export const PRESS: PressItem[] = [
  {
    id: 'press-2026-dry-electrode-aem',
    date: '2026-02-13',
    title: 'POSTECH·UNIST·KIST 공동연구, 건식 전극 제조 시간 4분의 1로',
    summary:
      '포스텍 박규영 교수팀이 UNIST 정경민 교수, KIST 에너지저장연구센터 유정근 박사와 함께 활물질 표면에 탄소나노튜브(CNT)를 입혀 건식 전극의 니딩 공정을 75% 이상 단축했습니다. 바인더 사용량은 10분의 1 수준으로 줄고 전극 강도는 최대 3배 이상 높아졌으며, 1Ah 파우치형 배터리를 만들어 양산 가능성도 확인했습니다. (Advanced Energy Materials, 2026)',
    paperId: 'p2',
    articles: [
      { outlet: '뉴스1', title: '포스텍 "건식 전극 니딩 공정 제어" 배터리 제조시간 4분의 1로', href: 'https://www.news1.kr/local/daegu-gyeongbuk/6072859' },
      { outlet: '헬로디디', title: '빵 반죽하듯 배터리 재료 섞었더니···제작 속도 4배·강도 3배 향상', href: 'https://www.hellodd.com/news/articleView.html?idxno=110856' },
      { outlet: '경북도민일보', title: "친환경배터리 제조신기술 개발 성공 '속도 4배↑ 강도 3배↑'", href: 'https://v.daum.net/v/20260214094258150' },
    ],
  },
  {
    id: 'press-2024-fluorine-free-binder-afm',
    date: '2024-09-10',
    title: 'KERI·KIST·성균관대, PVDF를 대체하는 비불소계 바인더 개발',
    summary:
      '한국전기연구원(KERI) 임현균·강동준 박사팀이 KIST 유정근 박사, 성균관대 김종순 교수 연구팀과 공동연구로 실록산(siloxane)을 활용한 양극용 바인더를 개발했습니다. 완전지(full cell) 시험에서 기존 PVDF 바인더보다 1.4배 이상 높은 수명 안정성을 보였으며, 불소를 쓰지 않아 EU에서 논의 중인 PVDF 규제에 대응할 수 있는 기술입니다. (Advanced Functional Materials, 2024)',
    paperId: 'p6',
    articles: [
      { outlet: '전기신문', title: 'EU 환경규제 넘는 ‘PVDF 대체 배터리 바인더’, 국내서 나왔다!', href: 'https://www.electimes.com/news/articleView.html?idxno=342957' },
      { outlet: '일요신문', title: 'EU 환경규제 넘는 ‘PVDF 대체 배터리 바인더’ 국내서 나와', href: 'https://www.ilyo.co.kr/?ac=article_view&entry_id=478713' },
    ],
  },
]

// Link label for an area or topic id
export function researchLink(id: string) {
  const x = [...RESEARCH_AREAS, ...RESEARCH_TOPICS].find((a) => a.id === id)
  return x ? [{ to: `/research/areas/${x.id}`, label: x.navLabel }] : []
}

export interface GalleryPhoto {
  src: string
  // 'cover' (default) crops the photo to fill the slide; 'contain' shrinks
  // it to fit fully in frame — use for posters/screenshots where cropping
  // would cut off text.
  fit?: 'cover' | 'contain'
}

// Category badge colour + emoji, shared by Home, Gallery and the detail page.
export const NEWS_CATEGORY_STYLE: Record<string, { color: string; emoji: string }> = {
  Research: { color: '#003087', emoji: '🔬' },
  Awards: { color: '#c8a84b', emoji: '🏆' },
  'Lab life': { color: '#c0392b', emoji: '🎉' },
}

export function newsBadge(category: string) {
  const st = NEWS_CATEGORY_STYLE[category]
  return { color: st?.color ?? '#003087', label: st ? `${st.emoji} ${category}` : category }
}

export interface NewsItem {
  id: number
  slug: string
  category: string
  date: string
  title: string
  excerpt: string
  photos: GalleryPhoto[]
  // Optional external link shown under the description (e.g. an abstract PDF)
  link?: { label: string; href: string }
}

export const NEWS: NewsItem[] = [
  {
    id: 12,
    slug: 'deep-lab-celebration-dinner-2026',
    category: 'Lab life',
    date: 'December 17, 2026',
    title: 'DEEP Lab Celebration Dinner',
    excerpt: "The lab got together for dinner and cake to celebrate Sangwon Lee's master's graduation and Jiback Cho's new position at LG Energy Solution. Congratulations to you both!",
    photos: [{ src: labLifeFarewellDinner1, fit: 'contain' }, { src: labLifeFarewellDinner2, fit: 'contain' }],
  },
  {
    id: 13,
    slug: 'jiwon-woo-student-presentation-award-kecs-fall-2026',
    category: 'Awards',
    date: 'November 18–20, 2026',
    title: 'Jiwon Woo Wins Student Presentation Award at KECS Fall 2026',
    excerpt: "Congratulations to Jiwon Woo on receiving the Excellence Award (우수상) in the Student Presentation Competition at the Korean Electrochemical Society 2026 Fall Meeting (ICC Jeju) for 'Investigating the Role of PTFE Fibrillation in Translating Processing Conditions into Dry Electrode Structure and Performance for Lithium-Ion Batteries.'",
    photos: [{ src: awardsJiwonWooKecsFall2026, fit: 'contain' }],
  },
  {
    id: 10,
    slug: 'kecs-fall-meeting-2026',
    category: 'Research',
    date: 'November 18–20, 2026',
    title: 'DEEP Lab at the 51st KECS Fall Meeting, Jeju',
    excerpt: "Our lab joined the 51st Korean Electrochemical Society Fall Meeting at ICC Jeju. Jiwon Woo gave an oral presentation on the role of PTFE fibrillation in dry-electrode structure and performance, and Minsoo Lee presented a poster on SWCNT–mesoporous carbon hybrid networks for high-loading cathodes.",
    photos: [{ src: kecsFall20261Group }, { src: kecsFall20262JiwonTalk }, { src: kecsFall20263JiwonTalk, fit: 'contain' }, { src: kecsFall20264MinsooPoster, fit: 'contain' }, { src: kecsFall20265SeogwiDawon }, { src: kecsFall20266Photobooth, fit: 'contain' }],
  },
  {
    id: 8,
    slug: 'kist-autumn-festa-2026',
    category: 'Lab life',
    date: 'October 16, 2026',
    title: '2026 KIST Autumn Festa',
    excerpt: 'The lab joined the 2026 KIST Autumn Festa — an afternoon of games and team events with colleagues across the institute.',
    photos: [{ src: labLifeKistAutumnFesta2 }, { src: labLifeKistAutumnFesta1 }],
  },
  {
    id: 9,
    slug: 'kcers-2026-invited-talk-jung-keun-yoo',
    category: 'Research',
    date: 'October 1, 2026',
    title: 'Dr. Jung-Keun Yoo Gives Invited Talk at the Korean Ceramic Society',
    excerpt: "Dr. Jung-Keun Yoo delivered an invited talk at the 2026 Korean Ceramic Society meeting (COEX, Seoul): 'Design Strategies for Thick Electrodes in Lithium-Ion Batteries: Comparing Wet and Dry Processes and Structure–Performance Analysis' (리튬이차전지 후막 전극 설계 전략: 습·건식 공정 비교와 구조-성능 분석).",
    photos: [{ src: kcers2026YooInvited1 }, { src: kcers2026YooInvited2 }, { src: kcers2026YooInvitedAbstract, fit: 'contain' }],
    link: { label: 'Abstract (PDF)', href: 'https://www.kcersmeeting.or.kr/data/DownLoad/%EC%9C%A0%EC%A0%95%EA%B7%BC_%EC%B4%88%EB%A1%9D.pdf' },
  },
  {
    id: 5,
    slug: 'vietnamese-deputy-pm-visits-deep-lab',
    category: 'Research',
    date: 'September 8, 2026',
    title: 'Vietnamese Deputy PM Visits DEEP Lab',
    excerpt: 'Deputy Prime Minister Ho Quoc Dung of Vietnam visited KIST as part of an official delegation and observed a live coin-cell assembly demonstration at the DEEP Laboratory.',
    photos: [
      { src: researchVietnamDeputyPmVisit1 },
      { src: researchVietnamDeputyPmVisit2 },
      { src: researchVietnamDeputyPmVisit3 },
    ],
  },
  {
    id: 4,
    slug: '2026-battery-technology-symposium',
    category: 'Research',
    date: 'August 20–21, 2026',
    title: '2026 Battery Technology Symposium',
    excerpt: 'Our lab attended the 2026 Battery Technology Symposium (전지기술심포지엄) at the Korea Science & Technology Center, Seoul.',
    photos: [{ src: galleryBatterySymposium2026 }],
  },
  {
    id: 3,
    slug: 'dasol-kwon-outstanding-graduate-award',
    category: 'Awards',
    date: 'August 19, 2026',
    title: 'Da-Sol Kwon Wins Outstanding Graduate Award',
    excerpt: 'Congratulations to Dr. Da-Sol Kwon for winning the Outstanding Graduate Award at the 2026 KIST-School Excellence Awards Ceremony!',
    photos: [
      { src: awardsDasolKwonCeremony },
      { src: awardsDasolKwonList, fit: 'contain' },
    ],
  },
  {
    id: 2,
    slug: 'byeongjin-parks-birthday',
    category: 'Lab life',
    date: 'August 14, 2026',
    title: "Byeongjin Park's Birthday",
    excerpt: "We celebrated Byeongjin Park's birthday with cake, then headed to KIST's guest dining hall for their limited-edition mal-bok chicken porridge special!",
    photos: [
      { src: labLifeByeongjinBirthday1 },
      { src: labLifeByeongjinBirthday2 },
      { src: labLifeOebinRestaurantFlyer, fit: 'contain' },
    ],
  },
  {
    id: 6,
    slug: 'dasol-kwon-paper-accepted-advanced-science',
    category: 'Research',
    date: 'August 12, 2026',
    title: "Da-Sol Kwon's Paper Accepted in Advanced Science",
    excerpt: "Congratulations to Dr. Da-Sol Kwon on the acceptance of her paper, 'A Dispersant-Driven Carbon-Binder Domains Homogeneity in High-Energy-Density Electrodes for Lithium-Ion Batteries,' in Advanced Science!",
    photos: [{ src: galleryKwonAdvsPaper, fit: 'contain' }],
  },
  {
    id: 1,
    slug: 'han-bin-songs-birthday',
    category: 'Lab life',
    date: 'July 10, 2026',
    title: "Han Bin Song's Birthday",
    excerpt: "The lab celebrated Han Bin Song's birthday with cake and good cheer!",
    photos: [{ src: labLifeHanbinBirthday1 }, { src: labLifeHanbinBirthday2 }],
  },
  {
    id: 11,
    slug: 'dasol-kwon-ksiec-2026-best-paper-presentation-award',
    category: 'Awards',
    date: 'May 15, 2026',
    title: 'Da-Sol Kwon Receives Best Paper Presentation Award at KSIEC 2026 Spring',
    excerpt: "Congratulations to Dr. Da-Sol Kwon on winning the Best Paper Presentation Award (최우수논문상) at the 2026 Spring Meeting of the Korean Society of Industrial and Engineering Chemistry for 'Tunable Carbon-Binder Domain Homogeneity in High-Energy-Density Electrodes via Dispersant Chemistry for Lithium-Ion Batteries.'",
    photos: [{ src: awardsKsiec2026DasolTalk }, { src: awardsKsiec2026DasolCertificate, fit: 'contain' }],
  },
  {
    id: 7,
    slug: 'jiwon-woo-best-poster-award-kecs-2026',
    category: 'Awards',
    date: 'April 3, 2026',
    title: 'Jiwon Woo Wins Best Poster Award at KECS 2026',
    excerpt: "Congratulations to Jiwon Woo on receiving the Best Poster Award at the Korean Electrochemical Society 2026 Spring Meeting (BEXCO, Busan) for 'Rheology-Guided Quantification of Structural Evolution and Performance Governed by PTFE Fibrillation in Dry Electrode for Lithium-Ion Batteries.'",
    photos: [{ src: awardsJiwonWooPoster2026, fit: 'contain' }],
  },
]
