import { awards } from './publications.js'

// 직접 작성하는 소식. date: 'YYYY-MM-DD', text(한국어) / textEn(영어)
const manual = [
  { date: '2026-11-17', tag: 'Paper', text: 'Applied Sciences에 영상 행동 라벨링 그레이박스 워크플로 논문이 게재되었습니다.', textEn: 'Our paper on a gray-box workflow for video activity labeling was published in Applied Sciences.' },
  { date: '2026-11-16', tag: 'Paper', text: 'IEEE Access에 TabPFN-Anchor 논문이 게재되었습니다.', textEn: 'Our TabPFN-Anchor paper was published in IEEE Access.' },
  { date: '2026-10-15', tag: 'Lab', text: '연구실 홈페이지를 새로 오픈했습니다.', textEn: 'We launched our new lab website.' },
  { date: '2026-06-26', tag: 'Paper', text: 'KCC 2026에서 산업 결함 검출, 암 아형 분류, 블루베리 분할 연구 3편을 발표했습니다.', textEn: 'We presented three studies at KCC 2026 on industrial defect detection, cancer subtype classification, and blueberry segmentation.' },
]

// 수상 영문 표기: 상 이름과 대회명(알려진 대회만) 변환
const prizeEn = { 대상: 'Grand Prize', 최우수상: 'Top Excellence Award', 우수상: 'Excellence Award', 장려상: 'Honorable Mention' }
const contestEn = (c) => {
  let m
  if ((m = c.match(/(KSC|KCC)(\d{4}) 학부생\/주니어논문경진대회/))) return `${m[1]} ${m[2]} Undergraduate/Junior Paper Competition, KIISE`
  if ((m = c.match(/제(\d+)회 화성시 대학\(원\)생 도시데이터 연구공모전/))) return `Hwaseong City Urban Data Research Competition for University Students (No. ${m[1]})`
  if ((m = c.match(/제 ?(\d+)회 KRX 금융 빅데이터 활용 아이디어 경진대회/))) return `KRX Financial Big Data Idea Competition (No. ${m[1]}), Korea Exchange`
  if ((m = c.match(/(\d{4}) 연구데이터 분석활용 경진대회/))) return `${m[1]} Research Data Analysis Competition, KISTI`
  return c
}

// 지도 학생 수상 실적을 자동으로 소식에 포함
const fromAwards = awards.map((a) => ({
  date: a.date,
  tag: 'Award',
  text: `${a.contest} ${a.prize} 수상 — ${a.who}${a.title ? ` 「${a.title}」` : ''}`,
  textEn: `${prizeEn[a.prize] ?? a.prize}, ${contestEn(a.contest)} — ${a.who}`,
  link: a.link,
}))

export const news = [...manual, ...fromAwards].sort((a, b) => b.date.localeCompare(a.date))
