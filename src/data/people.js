// 구성원. photo 는 public/images/people/ 에 넣고 '/images/people/파일명.jpg' 로 지정 (없으면 이니셜 표시)
export const people = {
  pi: {
    name: 'Hongryul Ahn',
    nameKo: '안홍렬',
    role: 'Principal Investigator',
    title: 'Associate Professor, Division of AI and Data Science · Director of DS&ML Center, The University of Suwon',
    bio: '인공지능과 데이터사이언스를 정밀바이오·의료, 정밀농업, 지능형 제조에 적용하는 연구를 수행합니다. 벼, 애기장대, 마우스, 인간 등 다양한 생물의 차세대 염기서열(NGS) 데이터를 분석하는 AI 기반 생물정보학 도구를 개발해 왔습니다.',
    bioEn:
      'He applies artificial intelligence and data science to precision bio and medicine, precision agriculture, and intelligent manufacturing. He has developed AI-based bioinformatics tools for next-generation sequencing (NGS) data from diverse organisms, including rice, Arabidopsis, mouse, and human.',
    education: [
      'Ph.D. in Computer Science and Engineering, Seoul National University (2019)',
      'B.S. in Computer Science and Engineering, Seoul National University (2012)',
    ],
    email: 'hongryulahn@gmail.com',
    photo: '/images/people/hongryul-ahn.jpg',
    link: 'https://hongryulahn.github.io',
  },
  // 현재 구성원과 Alumni 는 아래 cohorts(기수 기록)에서 자동으로 계산합니다.
}

// ── 기수제 ──────────────────────────────────────────────
// 방학 + 이어지는 학기를 1기수로 운영 (2020년 겨울방학 1기 시작).
// 홀수 기수: 겨울방학 + 1학기, 짝수 기수: 여름방학 + 2학기.
// members: 그 기수에 연구 활동(논문, 수상)을 한 학부연구생. area: 'bio' | 'mfg' | 'etc'
// outcomes: 그 기수의 대표 성과 (ko / en)
export const CURRENT_COHORT = 12
export const RECRUITING_COHORT = 13

export const cohorts = [
  {
    no: 1, period: '2020.12 – 2021.06', ko: '2020 겨울방학 + 2021학년도 1학기', en: 'Winter 2020 + Spring 2021',
    members: ['김승원', '김용하', '이슬희', '최지현', '김혁주', '방채영', '이동수', '김현태', '한채은', '김예지'],
    outcomes: [
      { ko: 'KCC 2021 논문 3편 (유전자 발현 리샘플링 스케일러, 부트스트랩 앙상블 특성 선택, 증강 데이터 선행 학습)', en: '3 papers at KCC 2021 (gene expression resampling scaler, bootstrap ensemble feature selection, augmentation pre-training)' },
    ],
  },
  {
    no: 2, period: '2021.07 – 2021.12', ko: '2021 여름방학 + 2021학년도 2학기', en: 'Summer 2021 + Fall 2021',
    members: [],
    outcomes: [],
  },
  {
    no: 3, period: '2021.12 – 2022.06', ko: '2021 겨울방학 + 2022학년도 1학기', en: 'Winter 2021 + Spring 2022',
    members: ['정인호', '이하늘', '김민주', '김수현', '이수현', '고가연', '김승원', '전경훈'],
    outcomes: [
      { ko: 'KCC 2022 논문 3편 (주가 예측 시계열 스케일러, 중환자실 폐렴 사망 마커, 농업인 손상 요인)', en: '3 papers at KCC 2022 (stock time-series scalers, ICU pneumonia mortality markers, farmer injury factors)' },
    ],
  },
  {
    no: 4, period: '2022.07 – 2022.12', ko: '2022 여름방학 + 2022학년도 2학기', en: 'Summer 2022 + Fall 2022',
    members: ['송대석', '정인호', '김동현', '조성민', '김은수', '차은지', '임선우', '임소연', '김승원', '서형준', '김진아', '조우진', '김예지', '한채은', '강서연', '이선우'],
    outcomes: [
      { ko: 'KSC 2022 논문 4편, 그중 2편 학부생/주니어논문경진대회 장려상', en: '4 papers at KSC 2022, 2 of them Honorable Mentions in the Undergraduate/Junior Paper Competition' },
      { ko: '제1회 KRX 금융 빅데이터 활용 아이디어 경진대회 우수상', en: 'Excellence Award, 1st KRX Financial Big Data Idea Competition' },
      { ko: '2022 연구데이터 분석활용 경진대회(KISTI) 우수상, 장려상', en: 'Excellence Award and Honorable Mention, 2022 KISTI Research Data Analysis Competition' },
    ],
  },
  {
    no: 5, period: '2022.12 – 2023.06', ko: '2022 겨울방학 + 2023학년도 1학기', en: 'Winter 2022 + Spring 2023',
    members: ['정인호', '박지훈', '정찬호', '김승원', '조성민', '서채준', '김태현', '이태영'],
    outcomes: [
      { ko: 'KCC 2023 논문 3편 (기계 소리 이상 탐지, 메타버스 발화 키워드 분석, 비타민 D 관련 인자)', en: '3 papers at KCC 2023 (machine sound anomaly detection, metaverse speech keywords, vitamin D factors)' },
    ],
  },
  {
    no: 6, period: '2023.07 – 2023.12', ko: '2023 여름방학 + 2023학년도 2학기', en: 'Summer 2023 + Fall 2023',
    members: ['이상민', '윤태영', '윤대관', '정지란', '조하늘', '김은수', '임지우', '김도훈', '배정수', '방승일', '함예린', '정재하', '최혜정'],
    outcomes: [
      { ko: 'KSC 2023 논문 5편 (패혈증 생존 예측, 의료 영상 세그멘테이션, 유방암 아종 분류, 자기 지도 학습, 기계 소리 이상 탐지)', en: '5 papers at KSC 2023 (sepsis survival, medical image segmentation, breast cancer subtypes, self-supervised learning, machine sound anomaly detection)' },
    ],
  },
  {
    no: 7, period: '2023.12 – 2024.06', ko: '2023 겨울방학 + 2024학년도 1학기', en: 'Winter 2023 + Spring 2024',
    members: [],
    outcomes: [],
  },
  {
    no: 8, period: '2024.07 – 2024.12', ko: '2024 여름방학 + 2024학년도 2학기', en: 'Summer 2024 + Fall 2024',
    members: ['장홍서', '안혜성', '정승현', '김승현', '조휘연', '장수진'],
    outcomes: [
      { ko: 'KSC 2024 논문 4편, 그중 2편 학부생/주니어논문경진대회 장려상', en: '4 papers at KSC 2024, 2 of them Honorable Mentions in the Undergraduate/Junior Paper Competition' },
      { ko: '한국방송미디어공학회 학술대회 논문 1편', en: '1 paper at the KIBME conference' },
    ],
  },
  {
    no: 9, period: '2024.12 – 2025.06', ko: '2024 겨울방학 + 2025학년도 1학기', en: 'Winter 2024 + Spring 2025',
    members: ['장홍서', '김승현', '김성민', '류승민', '김석현', '정호성', '조휘연', '신선경', '장수진', '황경하', '김현빈', '배규민', '구승회'],
    outcomes: [
      { ko: 'KCC 2025 논문 3편, 그중 1편 학부생/주니어논문경진대회 우수상', en: '3 papers at KCC 2025, 1 of them an Excellence Award in the Undergraduate/Junior Paper Competition' },
      { ko: '방송공학회논문지 게재 1편', en: '1 article in the Journal of Broadcast Engineering' },
      { ko: '제2회 화성시 대학(원)생 도시데이터 연구공모전 대상', en: 'Grand Prize, 2nd Hwaseong City Urban Data Research Competition' },
    ],
  },
  {
    no: 10, period: '2025.07 – 2025.12', ko: '2025 여름방학 + 2025학년도 2학기', en: 'Summer 2025 + Fall 2025',
    members: ['장홍서', '김성민', '임대윤', '양진우', '김승현', '정유담', '맹영민', '주진호', '윤재훈', '정우창'],
    outcomes: [
      { ko: 'KSC 2025 논문 3편, 그중 1편 학부생/주니어논문경진대회 장려상', en: '3 papers at KSC 2025, 1 of them an Honorable Mention in the Undergraduate/Junior Paper Competition' },
    ],
  },
  {
    no: 11, period: '2025.12 – 2026.06', ko: '2025 겨울방학 + 2026학년도 1학기', en: 'Winter 2025 + Spring 2026',
    members: ['주진호', '임대윤', '양진우', '정유담', '주용석', '윤재훈', '최인훈', '박성문'],
    outcomes: [
      { ko: 'KCC 2026 논문 3편 (생성형 AI 결함 증강, TabPFN 암 아형 분류, 블루베리 분할 벤치마크)', en: '3 papers at KCC 2026 (generative AI defect augmentation, TabPFN cancer subtyping, blueberry segmentation benchmark)' },
    ],
  },
  {
    no: 12, period: '2026.07 – 2026.12', ko: '2026 여름방학 + 2026학년도 2학기', en: 'Summer 2026 + Fall 2026',
    members: ['최인훈', '곽동신', '박성문', '임성후', '임대윤', '양진우', '장준원', '남승민', '심규민', '임정민', '공대용', '최명일', '김동욱', '김준성'],
    outcomes: [
      { ko: 'KSC 2026 논문 8편 (과실 분할 손실 함수, 과실 계수, 산업 결함 분할 2편, 주가 보간, 당뇨 예측, 아침식사와 건강지표, 대사이상 선별)', en: '8 papers at KSC 2026 (fruit segmentation losses, fruit counting, two on industrial defect segmentation, stock interpolation, diabetes prediction, breakfast and health, metabolic screening)' },
    ],
  },
]

// 현재 기수 구성원의 연구 분야 (카드 점 색)
const areaOf = {
  최인훈: 'bio', 곽동신: 'bio', 박성문: 'bio', 임성후: 'bio',
  임대윤: 'mfg', 양진우: 'mfg', 장준원: 'mfg', 남승민: 'mfg',
  심규민: 'bio', 임정민: 'bio', 공대용: 'bio', 최명일: 'bio', 김동욱: 'bio', 김준성: 'bio',
}

const current = cohorts.find((c) => c.no === CURRENT_COHORT)
people.members = current.members.map((nameKo) => ({
  nameKo,
  name: nameKo,
  role: 'Undergraduate Researcher',
  area: areaOf[nameKo] ?? 'etc',
  cohorts: cohorts.filter((c) => c.members.includes(nameKo)).map((c) => c.no),
}))

// Alumni: 현재 기수에 없는 사람. 처음 참여한 기수 순, 같은 기수 안에서는 가나다순
const seen = new Map()
for (const c of cohorts) for (const m of c.members) {
  if (!seen.has(m)) seen.set(m, [])
  seen.get(m).push(c.no)
}
people.alumni = [...seen.entries()]
  .filter(([n]) => !current.members.includes(n))
  .map(([nameKo, nos]) => ({ nameKo, cohorts: nos }))
  .sort((a, b) => a.cohorts[0] - b.cohorts[0] || a.nameKo.localeCompare(b.nameKo, 'ko'))
