'use client'

import { useEffect, useRef } from 'react'
import { Globe } from 'lucide-react'
import { HREFLANG, LANGS, LANG_NAME, LANG_SHORT, type Lang, lp } from '@/customer-lp/i18n/core'

// 顶栏的语言切换：点开列四种语言，点外面或按 Esc 收起。
// 换语言会换整页外壳（<html lang> 不同），所以用普通链接整页打开。
export default function LangMenu({ lang, path, label }: { lang: Lang; path: string; label: string }) {
  const ref = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const close = (e: Event) => {
      const el = ref.current
      if (!el?.open) return
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !el.contains(e.target as Node)) el.open = false
    }
    document.addEventListener('click', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('click', close)
      document.removeEventListener('keydown', close)
    }
  }, [])

  return (
    <details className="lang-menu" ref={ref}>
      <summary aria-label={`${label}: ${LANG_NAME[lang]}`}>
        <Globe size={16} strokeWidth={1.8} aria-hidden="true" />
        <span>{LANG_SHORT[lang]}</span>
      </summary>
      <ul>
        {LANGS.map((l) => (
          <li key={l}>
            <a href={lp(l, path)} hrefLang={HREFLANG[l]} lang={HREFLANG[l]} aria-current={l === lang ? 'true' : undefined}>
              {LANG_NAME[l]}
            </a>
          </li>
        ))}
      </ul>
    </details>
  )
}
