import { useEffect, useMemo, useState } from 'react'
import { publications } from '../data/publications.js'
import { research } from '../data/research.js'
import { featured } from '../data/featured.js'
import { useLang } from '../i18n.jsx'

const areas = [{ id: 'all', label: 'All' }, ...research.map((r) => ({ id: r.id, label: r.titleKo, labelEn: r.title })), { id: 'etc', label: 'AI 응용', labelEn: 'AI Applications' }]
const types = [{ id: 'intl', label: 'International' }, { id: 'domestic', label: '국내', labelEn: 'Domestic' }]
const areaColor = { bio: 'text-visor border-visor/30', mfg: 'text-flare border-flare/30', etc: 'text-suit/60 border-white/20' }
const areaById = Object.fromEntries(areas.map((a) => [a.id, a]))
const INITIAL_YEARS = 4

// featured.js 의 제목 앞부분으로 논문을 찾아 카드 데이터로 변환
const featuredPapers = featured
  .map((f) => ({ ...publications.find((p) => p.title.startsWith(f.title)), note: f.note, noteEn: f.noteEn }))
  .filter((p) => p.title)

// 학술지명이 길면 카드 상단 라벨용으로 줄임
const shortVenue = (v) => v.replace(/^The \d+(st|nd|rd|th) /, '').replace(/ 학술발표논문집$/, '').replace(/\s*\(.*\)$/, '')

// 저자 목록에서 PI 이름 강조
function Authors({ text }) {
  const parts = text.split(/(Ahn H(?: \([^)]*\))?\*?|안홍렬\*?)/)
  return parts.map((s, i) => (i % 2 ? <strong key={i} className="font-semibold text-suit">{s}</strong> : s))
}

function Chip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`border-2 px-3 py-1 font-pixel text-xs transition ${
        active ? 'border-suit bg-suit text-space' : 'border-white/15 text-suit/70 hover:border-white/40 hover:text-suit'
      }`}
    >
      {children}
    </button>
  )
}

export default function Publications() {
  const { t } = useLang()
  const [type, setType] = useState('intl')
  const [area, setArea] = useState('all')
  const [showAll, setShowAll] = useState(false)

  // Research 섹션의 "관련 논문 보기"에서 분야 필터를 받음
  useEffect(() => {
    const onFilter = (e) => { setArea(e.detail); setType('intl'); setShowAll(false) }
    window.addEventListener('pub-filter', onFilter)
    return () => window.removeEventListener('pub-filter', onFilter)
  }, [])

  const list = publications.filter((p) => p.type === type && (area === 'all' || p.area === area))
  const byYear = useMemo(() => {
    const groups = {}
    list.forEach((p) => (groups[p.year] ??= []).push(p))
    return Object.entries(groups).sort((a, b) => b[0] - a[0])
  }, [type, area])
  const shown = showAll ? byYear : byYear.slice(0, INITIAL_YEARS)
  const olderCount = byYear.slice(INITIAL_YEARS).reduce((n, [, v]) => n + v.length, 0)

  return (
    <section id="publications" className="border-y border-white/5 bg-space-800/40">
      <div className="section">
        <p className="hud text-visor">Stage 02 · Publications</p>
        <h2 className="h2">{t('탐사 기록', 'Expedition Records')}</h2>

        <h3 className="hud mt-12 text-suit/50">Rare Finds — {t('대표 논문', 'Featured Papers')}</h3>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPapers.map((p) => (
            <li key={p.title}>
              <a
                href={p.link || undefined}
                className={`pixel-box group flex h-full flex-col p-6 transition hover:-translate-y-1 ${p.type === 'intl' ? 'hover:border-flare' : 'hover:border-visor'}`}
              >
                <p className={`hud mb-3 ${p.type === 'intl' ? 'text-flare' : 'text-visor'}`}>
                  {p.type === 'intl' ? '★ Legendary' : '◆ Rare'}
                </p>
                <div className="flex items-start justify-between gap-3">
                  <p className={`font-display text-lg font-bold leading-tight ${p.area === 'mfg' ? 'text-flare' : 'text-visor'}`}>
                    {shortVenue(p.venue)}
                  </p>
                  <span className="font-pixel text-sm text-suit/40">{p.year}</span>
                </div>
                <p className="mt-4 font-semibold leading-snug">{p.title}</p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-suit/60">{t(p.note, p.noteEn)}</p>
                <p className="hud mt-4 text-suit/45 group-hover:text-suit/80">▶ {t('논문 보기', 'View Paper')}</p>
              </a>
            </li>
          ))}
        </ul>

        <h3 className="hud mt-16 text-suit/50">Full Log — {t('전체 논문', 'All Papers')}</h3>
        <div className="mt-4 flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {types.map((ty) => (
              <Chip key={ty.id} active={type === ty.id} onClick={() => { setType(ty.id); setShowAll(false) }}>
                {t(ty.label, ty.labelEn)} <span className="opacity-60">{publications.filter((p) => p.type === ty.id).length}</span>
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {areas.map((a) => (
              <Chip key={a.id} active={area === a.id} onClick={() => { setArea(a.id); setShowAll(false) }}>
                {t(a.label, a.labelEn)}
              </Chip>
            ))}
          </div>
        </div>

        <div className="mt-12 space-y-12">
          {shown.length === 0 && <p className="text-suit/50">{t('해당하는 논문이 없습니다.', 'No papers found.')}</p>}
          {shown.map(([year, items]) => (
            <div key={year} className="grid gap-4 md:grid-cols-[120px_1fr]">
              <p className="font-pixel text-2xl text-suit/40">{year}</p>
              <ul className="divide-y divide-white/10">
                {items.map((p, i) => (
                  <li key={i} className="py-4 first:pt-0">
                    <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs ${areaColor[p.area]}`}>
                      {t(areaById[p.area]?.label, areaById[p.area]?.labelEn)}
                    </span>
                    <p className="mt-2 font-semibold leading-snug">
                      {p.link ? <a href={p.link} className="hover:text-visor">{p.title}</a> : p.title}
                    </p>
                    <p className="mt-1 text-sm text-suit/60"><Authors text={p.authors} /></p>
                    <p className="text-sm italic text-suit/50">{p.venue}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {byYear.length > INITIAL_YEARS && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="pixel-btn mt-10 border-white/20 bg-space-800 text-suit/80 hover:text-suit"
          >
            {showAll
              ? t('접기', 'Show less')
              : t(`이전 논문 더 보기 (${olderCount}편)`, `Show earlier papers (${olderCount})`)}
          </button>
        )}
        <p className="mt-6 text-xs text-suit/40">* Corresponding author</p>
      </div>
    </section>
  )
}
