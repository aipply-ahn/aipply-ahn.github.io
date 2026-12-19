import { useState } from 'react'
import { people, cohorts, CURRENT_COHORT, RECRUITING_COHORT } from '../data/people.js'
import { useLang } from '../i18n.jsx'

function Avatar({ name, photo, size = 'h-20 w-20 text-xl' }) {
  if (photo) return <img src={photo} alt={name} className={`${size} object-cover [image-rendering:auto]`} />
  const initials = name.split(' ').map((w) => w[0]).join('').slice(0, 2)
  return (
    <div className={`${size} flex items-center justify-center border-2 border-white/15 bg-space-600 font-pixel text-suit/70`}>
      {initials}
    </div>
  )
}

const areaDot = { bio: 'bg-visor', mfg: 'bg-flare' }
const PARTY_SIZE = 4 // 크루 슬롯 최소 개수 — 빈자리는 모집 슬롯으로 표시
const SHOW_DEV = import.meta.env.VITE_DEV_PREVIEW === '1' // 개발 버전에서만 보이는 확인 메모

export default function People() {
  const { t, lang } = useLang()
  const { pi, members, alumni } = people
  const emptySlots = Math.max(0, PARTY_SIZE - members.length)

  return (
    <section id="people" className="section">
      <p className="hud text-visor">Stage 03 · Crew</p>
      <h2 className="h2">{t('구성원', 'Members')}</h2>

      {/* 캡틴 카드 */}
      <div className="pixel-box mt-12 flex flex-col gap-6 border-flare/60 p-8 sm:flex-row sm:items-center">
        <div className="relative shrink-0">
          <Avatar name={pi.name} photo={pi.photo} size="h-28 w-28 text-3xl" />
          <span className="hud absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-flare px-2 py-0.5 text-space">Captain</span>
        </div>
        <div>
          <p className="hud text-flare">{pi.role}</p>
          <p className="mt-2 font-display text-2xl font-bold">
            {pi.name} {lang === 'ko' && <span className="text-lg font-medium text-suit/60">{pi.nameKo}</span>}
          </p>
          <p className="mt-1 text-sm text-suit/60">{pi.title}</p>
          <p className="mt-3 max-w-3xl leading-relaxed text-suit/75">{t(pi.bio, pi.bioEn)}</p>
          <ul className="mt-3 space-y-0.5 text-sm text-suit/50">
            {pi.education.map((e) => <li key={e}>{e}</li>)}
          </ul>
          <div className="mt-3 flex gap-4 text-sm">
            <a className="text-visor hover:underline" href={`mailto:${pi.email}`}>{pi.email}</a>
            {pi.link && <a className="text-visor hover:underline" href={pi.link}>Homepage</a>}
          </div>
        </div>
      </div>

      {/* 크루 슬롯 */}
      <p className="hud mt-12 text-suit/50">
        {t(`현재 크루 · ${CURRENT_COHORT}기`, `Current Crew · Cohort #${CURRENT_COHORT}`)} · {members.length}/{members.length + emptySlots}
      </p>
      <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {members.map((m, i) => (
          <li key={i} className="pixel-box flex flex-col items-center p-6 text-center">
            <Avatar name={m.name} photo={m.photo} />
            <p className="mt-4 font-semibold">{m.nameKo}</p>
            <p className="hud mt-1 text-[10px] text-flare/80">{m.cohorts.map((n) => (lang === 'en' ? `#${n}` : `${n}기`)).join(' ')}</p>
            <p className="hud mt-2 flex items-center gap-1.5 text-[10px] text-suit/50">
              <span className={`h-1.5 w-1.5 ${areaDot[m.area] ?? 'bg-suit/40'}`} />
              {m.role}
            </p>
          </li>
        ))}
        {Array.from({ length: emptySlots }, (_, i) => (
          <li key={`empty-${i}`}>
            <a
              href="#join"
              className="group flex h-full min-h-[180px] flex-col items-center justify-center border-2 border-dashed border-white/15 p-6 text-center transition hover:border-flare"
            >
              <span className="flex h-16 w-16 items-center justify-center border-2 border-dashed border-white/20 font-pixel text-2xl text-suit/30 group-hover:border-flare group-hover:text-flare">
                ?
              </span>
              <p className="hud mt-4 text-suit/40">Empty Slot</p>
              <p className="mt-1 text-sm font-semibold text-suit/70 group-hover:text-flare">{t('+ 크루 합류', '+ Join the Crew')}</p>
            </a>
          </li>
        ))}
      </ul>

      <CohortTimeline />

      {alumni.length > 0 && (
        <div className="mt-12">
          <h3 className="hud text-suit/50">Hall of Fame · Alumni · {alumni.length}</h3>
          <p className="mt-2 text-sm text-suit/50">
            {t('지난 기수에서 함께 연구한 학부연구생 (처음 참여한 기수 순)', 'Undergraduate researchers from past cohorts (by first cohort)')}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {alumni.map((a) => (
              <li key={a.nameKo} className="border border-white/10 bg-space-800/60 px-3 py-1.5 text-sm">
                <span className="text-suit/85">{a.nameKo}</span>
                <span className="ml-2 font-pixel text-[10px] text-suit/45">
                  {a.cohorts.map((n) => (lang === 'en' ? `#${n}` : `${n}기`)).join(' ')}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

// 기수 타임라인: 방학 + 학기 = 1기수. 기수를 누르면 구성원과 성과를 펼침
function CohortTimeline() {
  const { t, lang } = useLang()
  const [open, setOpen] = useState(CURRENT_COHORT)
  const list = [...cohorts].reverse().filter((c) => SHOW_DEV || c.members.length > 0)
  return (
    <div className="mt-16">
      <h3 className="hud text-visor">Cohort Log · {t('기수 기록', 'Cohorts')}</h3>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-suit/60">
        {t(
          `연구실은 2020년 겨울방학부터 방학과 이어지는 학기를 하나의 기수로 묶어 운영합니다. 방학에 주제를 정하고 학기 중에 연구를 마무리해 학회에서 발표합니다. 지금은 ${RECRUITING_COHORT}기를 모집하고 있습니다.`,
          `Since winter 2020, the lab has run in cohorts: each cohort is a vacation plus the following semester. Students pick a topic during the vacation, finish the study during the semester, and present it at a conference. We are now recruiting cohort #${RECRUITING_COHORT}.`
        )}
      </p>
      <ol className="mt-6 border-l-2 border-white/10">
        <li className="relative pb-4 pl-6">
          <span className="absolute -left-[7px] top-1.5 h-3 w-3 border-2 border-dashed border-flare bg-space" />
          <a href="#join" className="font-pixel text-sm text-flare hover:underline">
            {t(`${RECRUITING_COHORT}기 · 2026 겨울방학 + 2027학년도 1학기 · 모집 중`, `#${RECRUITING_COHORT} · Winter 2026 + Spring 2027 · Recruiting`)}
          </a>
        </li>
        {list.map((c) => {
          const isOpen = open === c.no
          const empty = c.members.length === 0
          return (
            <li key={c.no} className="relative pb-4 pl-6">
              <span className={`absolute -left-[7px] top-1.5 h-3 w-3 ${c.no === CURRENT_COHORT ? 'bg-flare' : empty ? 'border-2 border-white/20 bg-space' : 'bg-visor'}`} />
              <button
                onClick={() => setOpen(isOpen ? null : c.no)}
                className="flex w-full flex-wrap items-baseline gap-x-3 text-left"
                aria-expanded={isOpen}
              >
                <span className="font-pixel text-sm text-suit">{lang === 'en' ? `#${c.no}` : `${c.no}기`}</span>
                <span className="text-sm text-suit/70">{t(c.ko, c.en)}</span>
                <span className="font-pixel text-[10px] text-suit/40">{c.period}</span>
                {!empty && <span className="hud text-[10px] text-suit/50">{c.members.length}{t('명', ' members')}</span>}
                {c.no === CURRENT_COHORT && <span className="hud bg-flare px-1.5 text-[10px] text-space">Now</span>}
                <span className="ml-auto text-suit/40">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && (
                <div className="mt-3 space-y-3 text-sm">
                  {empty ? (
                    <p className="border border-dashed border-amber-400/60 bg-amber-400/10 px-3 py-2 text-amber-200">
                      [개발 버전 메모] 이 기수는 논문, 수상 기록이 없어 구성원을 비워 두었습니다. 명단을 알려주시면 채우겠습니다. 비어 있으면 공개 버전에서는 숨겨집니다.
                    </p>
                  ) : (
                    <>
                      <p className="flex flex-wrap gap-x-3 gap-y-1 text-suit/85">
                        {c.members.map((m) => <span key={m}>{m}</span>)}
                      </p>
                      <ul className="list-disc space-y-1 pl-5 text-suit/60">
                        {c.outcomes.map((o) => <li key={o.ko}>{t(o.ko, o.en)}</li>)}
                      </ul>
                    </>
                  )}
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
