import piPhoto from '../imports/pi-jungkeun-yoo.jpg'

// ── PI data ────────────────────────────────────────────────────────────────

// Also used by the /pi profile page and the search-engine data in src/seo.ts
export const PI_DATA = {
  nameKo: '유정근',
  name: 'Jung-Keun Yoo, Ph.D.',
  title: 'Principal Researcher / 책임연구원',
  affiliation: 'Korea Institute of Science and Technology (KIST)',
  division: 'Energy Storage Research Center',
  photo: piPhoto,
  email: 'yoojk@kist.re.kr',
  googleScholar: 'https://scholar.google.com/citations?user=tZx98QoAAAAJ&hl=ko&oi=ao',
  orcid: 'https://orcid.org/0000-0002-9693-649X',
  bio: [
    'Dr. Jung-Keun Yoo is a Principal Researcher at the Energy Storage Research Center, Korea Institute of Science and Technology (KIST).',
    'He received his B.S. in Metallurgical Systems Engineering from Yonsei University (2009), and his M.S. and Ph.D. in Materials Science and Engineering from KAIST (2011, 2015) under Prof. Yeon-Sik Jung and Prof. Kisuk Kang.',
    'Following his doctorate, he worked at LG Chem Battery Division (2015–2017) as a Senior Researcher responsible for conductive additive and binder development, and subsequently at the Korea Institute of Materials Science (KIMS, 2017–2024) as a Principal Researcher.',
    'His research currently focuses on dry/wet thick electrode processing, digital twin simulation, and fluorine-free binder development for next-generation energy storage systems.',
  ],
  education: [
    { period: '2002.03 – 2009.08', degree: 'B.S. Metallurgical Systems Engineering', institution: 'Yonsei University' },
    { period: '2009.09 – 2011.08', degree: 'M.S. Materials Science & Engineering', institution: 'KAIST' },
    { period: '2011.09 – 2015.02', degree: 'Ph.D. Materials Science & Engineering', institution: 'KAIST' },
  ],
  // newest first
  awards: [
    { text: 'Technology Transfer — Binder Technology for Lithium-Ion Batteries', year: '2023' },
    { text: 'Minister Award, Ministry of Science and ICT', year: '2022' },
    { text: 'Chairman Award, National Research Council of Science & Technology (NST)', year: '2021' },
    { text: 'Technology Transfer — Carbon Nanotube (CNT) Conductive Additive Technology', year: '2021' },
  ],
  interests: [
    'Dry Electrode Processing',
    'Thick Electrode Manufacturing',
    'Carbon Nanotechnology',
    'Digital Twin Simulation',
    'Fluorine-Free Binders',
  ],
  stats: [
    { value: '60+', label: 'Publications' },
    { value: '32', label: 'H-index' },
    { value: '3,579+', label: 'Citations' },
    { value: '4', label: 'Tech Transfers' },
  ],
}

// Korean profile shown first on /pi (draft, to be checked by Dr. Yoo)
export const PI_KO = {
  lead: 'KIST 에너지저장연구센터 책임연구원 유정근 박사는 DEEP Lab을 이끌며 이차전지 전극 공정과 소재를 연구합니다.',
  focus: '산업계(LG화학)와 국가 연구기관에서 쌓은 경험을 바탕으로, 전극 소재와 습식·건식 공정부터 공정 시뮬레이션, 디지털 트윈, 셀까지 전 과정을 아우르며 산업이 실제로 필요로 하는 전극을 깊이 있게 연구합니다.',
  career: [
    { period: '2024 – 현재', text: '한국과학기술연구원(KIST) 에너지저장연구센터 책임연구원' },
    { period: '2017 – 2024', text: '한국재료연구원(KIMS) 책임연구원' },
    { period: '2015 – 2017', text: 'LG화학 전지사업부 선임연구원 (도전재·바인더 개발)' },
  ],
  education: [
    { period: '2015', text: 'KAIST 신소재공학 박사' },
    { period: '2011', text: 'KAIST 신소재공학 석사' },
    { period: '2009', text: '연세대학교 금속시스템공학 학사' },
  ],
  keywords: ['건식 전극 공정', '후막 전극', '고농도 슬러리', '도전재(CNT)', '비불소계 바인더', '디지털 트윈'],
}
