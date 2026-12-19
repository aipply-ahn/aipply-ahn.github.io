// 소식. date: 'YYYY-MM-DD', tag: 'Paper' | 'Award' | 'Lab' | 'Join', text(한국어) / textEn(영어), link(선택)
const manual = [
  { date: '2026-12-21', tag: 'Paper', text: 'KSC 2026(한국소프트웨어종합학술대회, 12.21~23)에서 12기 학부연구생 논문 8편을 발표합니다. 과실 분할, 산업 결함 분할, 당뇨 예측, 대사이상 선별, 생성형 AI 주가 보간 등을 다룹니다.', textEn: 'Our 12th-cohort undergraduate researchers present 8 papers at KSC 2026 (Dec 21–23), covering fruit segmentation, industrial defect segmentation, diabetes prediction, metabolic screening, and generative AI stock interpolation.' },
  { date: '2026-12-20', tag: 'Lab', text: '2020년 겨울방학부터 이어 온 연구실 기수제(방학 + 학기 = 1기수) 기록을 1기부터 12기까지 정리해 구성원과 Alumni에 공개했습니다.', textEn: 'We compiled our cohort records (one cohort = a vacation plus the following semester) from the 1st cohort in winter 2020 to the 12th, and published them on the Members and Alumni pages.' },
  { date: '2026-11-30', tag: 'Join', text: '13기(2026 겨울방학 + 2027학년도 1학기) 연구실 인턴을 모집합니다. 신청 11.30~12.16, 결과 발표 12.23, 활동 시작 2027.1.4.', textEn: 'We are recruiting lab interns for the 13th cohort (Winter 2026 + Spring 2027). Applications Nov 30 – Dec 16, results Dec 23, start Jan 4, 2027.' },
  { date: '2026-11-17', tag: 'Paper', text: 'Applied Sciences에 영상 행동 라벨링 그레이박스 워크플로 논문이 게재되었습니다.', textEn: 'Our paper on a gray-box workflow for video activity labeling was published in Applied Sciences.' },
  { date: '2026-11-16', tag: 'Paper', text: 'IEEE Access에 TabPFN-Anchor 논문이 게재되었습니다.', textEn: 'Our TabPFN-Anchor paper was published in IEEE Access.' },
  { date: '2026-10-15', tag: 'Lab', text: '연구실 홈페이지를 새로 오픈했습니다.', textEn: 'We launched our new lab website.' },
  { date: '2026-06-26', tag: 'Paper', text: 'KCC 2026에서 11기 학부연구생이 산업 결함 검출, 암 아형 분류, 블루베리 분할 연구 3편을 발표했습니다.', textEn: 'Our 11th-cohort undergraduate researchers presented three studies at KCC 2026 on industrial defect detection, cancer subtype classification, and blueberry segmentation.' },
  { date: '2025-12-20', tag: 'Paper', text: 'KSC 2025에서 10기 학부연구생이 농업인 손상 예측(LLM, TabPFN)과 멀티모달 가스 센서 연구 3편을 발표했습니다.', textEn: 'Our 10th-cohort undergraduate researchers presented three studies at KSC 2025 on farmer injury prediction (LLM, TabPFN) and multimodal gas sensors.' },
  { date: '2025-07-04', tag: 'Paper', text: 'KCC 2025에서 9기 학부연구생이 주행 행태 예측, 기계음 이상 탐지, 패혈증 사망 예측 연구 3편을 발표했습니다.', textEn: 'Our 9th-cohort undergraduate researchers presented three studies at KCC 2025 on riding behavior prediction, machine sound anomaly detection, and sepsis mortality prediction.' },
  { date: '2024-12-20', tag: 'Paper', text: 'KSC 2024에서 8기 학부연구생이 의료, 유전체 데이터 연구 4편을 발표했습니다.', textEn: 'Our 8th-cohort undergraduate researchers presented four studies on medical and genomic data at KSC 2024.' },
  { date: '2023-12-20', tag: 'Paper', text: 'KSC 2023에서 6기 학부연구생이 논문 5편을 발표했습니다.', textEn: 'Our 6th-cohort undergraduate researchers presented five papers at KSC 2023.' },
  { date: '2023-06-26', tag: 'Paper', text: 'KCC 2023에서 5기 학부연구생이 논문 3편을 발표했습니다.', textEn: 'Our 5th-cohort undergraduate researchers presented three papers at KCC 2023.' },
  { date: '2022-12-20', tag: 'Paper', text: 'KSC 2022에서 4기 학부연구생이 논문 4편을 발표했습니다.', textEn: 'Our 4th-cohort undergraduate researchers presented four papers at KSC 2022.' },
  { date: '2022-06-30', tag: 'Paper', text: 'KCC 2022에서 3기 학부연구생이 논문 3편을 발표했습니다.', textEn: 'Our 3rd-cohort undergraduate researchers presented three papers at KCC 2022.' },
  { date: '2021-06-30', tag: 'Paper', text: 'KCC 2021에서 1기 학부연구생이 연구실 첫 학생 논문 3편을 발표했습니다.', textEn: 'Our 1st-cohort undergraduate researchers presented the lab\'s first three student papers at KCC 2021.' },
]

// 지도 학생 수상. who: 수상 학생(저자 순), title: 논문·작품 제목(있으면)
const awardList = [
  { date: '2026-01-30', prize: '장려상', prizeEn: 'Honorable Mention', contest: 'KSC 2025 학부생/주니어논문경진대회', contestEn: 'KSC 2025 Undergraduate/Junior Paper Competition', who: '맹영민, 주진호, 윤재훈, 정우창', title: '통합 전처리 파이프라인을 활용한 멀티모달 가스 센서 데이터셋에서의 모델 성능 비교', link: 'https://www.kiise.or.kr/academy/board/academyNewsView.fa?MENU_ID=080100&sch_add_bd=%ED%95%99%ED%9A%8C%EC%86%8C%EC%8B%9D&NUM=2810' },
  { date: '2025-08-01', prize: '우수상', prizeEn: 'Excellence Award', contest: 'KCC 2025 학부생/주니어논문경진대회', contestEn: 'KCC 2025 Undergraduate/Junior Paper Competition', who: '장홍서, 김승현, 김성민, 류승민', title: '오토바이 주행 GPS 데이터에서 입력 시점 구성 방식에 따른 머신러닝 기반 주행 행태 예측 성능 비교', link: 'https://www.kiise.or.kr/academy/board/academyNewsView.fa?MENU_ID=080100&sch_add_bd=%ED%95%99%ED%9A%8C%EC%86%8C%EC%8B%9D&NUM=2733' },
  { date: '2025-06-18', prize: '대상', prizeEn: 'Grand Prize', contest: '제2회 화성시 대학(원)생 도시데이터 연구공모전', contestEn: '2nd Hwaseong City Urban Data Research Competition', who: '황경하, 김현빈, 배규민, 구승회', title: 'QGIS와 데이터 분석을 통한 화재 취약지역 식별 및 대응 방안 연구', link: 'https://youtu.be/hDsjUiorky0?t=534' },
  { date: '2025-02-04', prize: '장려상', prizeEn: 'Honorable Mention', contest: 'KSC 2024 학부생/주니어논문경진대회', contestEn: 'KSC 2024 Undergraduate/Junior Paper Competition', who: '조휘연', title: '중환자실 패혈증 사망 예측을 위한 다중 조합 시간격 트랜스포머 모델', link: 'https://www.kiise.or.kr/academy/board/academyNewsView.fa?MENU_ID=080100&sch_add_bd=%ED%95%99%ED%9A%8C%EC%86%8C%EC%8B%9D&NUM=2674' },
  { date: '2025-02-04', prize: '장려상', prizeEn: 'Honorable Mention', contest: 'KSC 2024 학부생/주니어논문경진대회', contestEn: 'KSC 2024 Undergraduate/Junior Paper Competition', who: '안혜성, 정승현', title: '유전자 발현 데이터에서의 가상 유전자 트랜스포머 모델 기반 암의 분자적 아형 분류', link: 'https://www.kiise.or.kr/academy/board/academyNewsView.fa?MENU_ID=080100&sch_add_bd=%ED%95%99%ED%9A%8C%EC%86%8C%EC%8B%9D&NUM=2674' },
  { date: '2023-02-03', prize: '장려상', prizeEn: 'Honorable Mention', contest: 'KSC 2022 학부생/주니어논문경진대회', contestEn: 'KSC 2022 Undergraduate/Junior Paper Competition', who: '김은수, 차은지, 임선우, 임소연', title: '분류 모델링과 클러스터링 결합 방법을 통한 주가 시계열 데이터에서의 상승 추세 패턴 검출 기법', link: 'https://www.kiise.or.kr/conference/board/boardview.do?CC=KSC&CS=2022&PARENT_ID=050100&NUM=341' },
  { date: '2023-02-03', prize: '장려상', prizeEn: 'Honorable Mention', contest: 'KSC 2022 학부생/주니어논문경진대회', contestEn: 'KSC 2022 Undergraduate/Junior Paper Competition', who: '정인호, 김동현, 조성민', title: '의료영상 종류에 따른 병변 영역 분할 딥 러닝 모델 별 성능 비교', link: 'https://www.kiise.or.kr/conference/board/boardview.do?CC=KSC&CS=2022&PARENT_ID=050100&NUM=341' },
  { date: '2022-12-01', prize: '우수상', prizeEn: 'Excellence Award', contest: '2022 연구데이터 분석활용 경진대회(KISTI)', contestEn: '2022 KISTI Research Data Analysis Competition', who: '김예지, 한채은, 강서연, 이선우', title: '', link: 'https://www.kisti.re.kr/notifications/post/notice/5717' },
  { date: '2022-12-01', prize: '장려상', prizeEn: 'Honorable Mention', contest: '2022 연구데이터 분석활용 경진대회(KISTI)', contestEn: '2022 KISTI Research Data Analysis Competition', who: '김승원, 조우진, 김진아, 서형준', title: '', link: 'https://www.kisti.re.kr/notifications/post/notice/5717' },
  { date: '2022-09-16', prize: '우수상', prizeEn: 'Excellence Award', contest: '제1회 KRX 금융 빅데이터 활용 아이디어 경진대회', contestEn: '1st KRX Financial Big Data Idea Competition', who: '김은수, 정인호', title: '', link: 'https://news.mt.co.kr/mtview.php?no=2022091810595160411' },
]

const fromAwards = awardList.map((a) => ({
  date: a.date,
  tag: 'Award',
  text: `${a.contest} ${a.prize}: ${a.who}${a.title ? ` 「${a.title}」` : ''}`,
  textEn: `${a.prizeEn}, ${a.contestEn}: ${a.who}`,
  link: a.link,
}))

export const news = [...manual, ...fromAwards].sort((a, b) => b.date.localeCompare(a.date))
