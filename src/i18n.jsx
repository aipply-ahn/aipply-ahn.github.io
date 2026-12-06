import { createContext, useContext, useEffect, useState } from 'react'

// 언어 상태: 'ko' | 'en'. ?lang=en 링크 > 이전 선택(localStorage) > 기본 'ko'
const LangContext = createContext({ lang: 'ko', setLang: () => {}, t: (ko) => ko })

function initialLang() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang')
    if (q === 'ko' || q === 'en') return q
    const saved = window.localStorage.getItem('lang')
    if (saved === 'ko' || saved === 'en') return saved
  } catch {}
  return 'ko'
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem('lang', lang)
      const url = new URL(window.location.href)
      if (lang === 'en') url.searchParams.set('lang', 'en')
      else url.searchParams.delete('lang')
      window.history.replaceState(null, '', url)
    } catch {}
  }, [lang])

  // t(한국어, 영어): 영어가 비어 있으면 한국어를 그대로 보여줌
  const t = (ko, en) => (lang === 'en' && en != null && en !== '' ? en : ko)

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

// 헤더용 KOR / ENG 토글
export function LangToggle({ className = '' }) {
  const { lang, setLang } = useLang()
  const opts = [['ko', 'KOR'], ['en', 'ENG']]
  return (
    <div className={`flex border-2 border-white/15 font-pixel text-[11px] ${className}`} role="group" aria-label="Language">
      {opts.map(([id, label]) => (
        <button
          key={id}
          onClick={() => setLang(id)}
          aria-pressed={lang === id}
          className={`px-2 py-1 transition ${lang === id ? 'bg-suit text-space' : 'text-suit/60 hover:text-flare'}`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
