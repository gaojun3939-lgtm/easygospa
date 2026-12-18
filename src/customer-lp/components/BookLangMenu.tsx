'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, ChevronDown, Globe, X } from 'lucide-react'
import { HREFLANG, LANGS, type Lang } from '@/customer-lp/i18n/core'
import { BOOK_PATH } from '@/customer-lp/lib/site'

// 客人广告页 /book 右上角的选语言（12-18 老板「为什么 不加语言选择」「app里面有哪几种就上那几种语言」「做」）。
// 只给 /book 这八页用；站里别的页（楼盘页、/join）的语言按钮不动。
// 照大厂（爱彼迎、客路）：地球图标 + 当前语言，点开列全部八种语言，每种用它自己的文字写，当前那种打勾；点哪种就整页打开同一页的那种语言。
//   电脑（宽 ≥ 640）：按钮下面一块下拉小面板；手机：从屏幕底下弹上来一块（底部弹层），一行 52 高好点，点外面、点叉、按 Esc 都收起。
// 底部弹层挂到 <body> 上：顶栏有毛玻璃（backdrop-filter），直接放在顶栏里「贴屏幕底」会贴到顶栏上，层级也压不过底下那条下载栏。
// 名字跟 App 语言列表一样用各自的文字；泰语按主窗口转的写「ภาษาไทย」（站里别的页的菜单是「ไทย」，不动）。
const NAME: Record<Lang, string> = {
  en: 'English',
  tl: 'Filipino',
  zh: '简体中文',
  'zh-tw': '繁體中文',
  ko: '한국어',
  ja: '日本語',
  vi: 'Tiếng Việt',
  th: 'ภาษาไทย',
}
// 官网版：官网各语言这一页的网址跟 .ph 不一样（/zh-hans/book、/zh-hant/book，他加禄语 /tl/book），照 lib/site 的 BOOK_PATH
const SHEET_MQ = '(max-width: 639px)'

export default function BookLangMenu({ lang, title, closeLabel }: { lang: Lang; title: string; closeLabel: string }) {
  // null = 收着；drop = 电脑下拉；sheet = 手机底部弹层
  const [open, setOpen] = useState<null | 'drop' | 'sheet'>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (back: boolean) => {
      setOpen(null)
      if (back) btn.current?.focus()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close(true)
    }
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node
      if (!panel.current?.contains(t) && !btn.current?.contains(t)) close(false)
    }
    // 手机转横屏、电脑拉窄：两种样子对不上了就先收起
    const mq = window.matchMedia(SHEET_MQ)
    const onMq = () => close(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    mq.addEventListener('change', onMq)
    // 打开后焦点放在当前语言上（读屏和键盘用户直接知道现在是哪种）
    panel.current?.querySelector<HTMLAnchorElement>('a[aria-current="true"]')?.focus({ preventScroll: true })
    // 底部弹层打开时后面的页不跟着滑
    const root = document.documentElement
    const prev = root.style.overflow
    if (open === 'sheet') root.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
      mq.removeEventListener('change', onMq)
      root.style.overflow = prev
    }
  }, [open])

  const list = (
    <ul className="bk-lang-list">
      {LANGS.map((l) => (
        <li key={l}>
          <a href={BOOK_PATH[l]} hrefLang={HREFLANG[l]} lang={HREFLANG[l]} aria-current={l === lang ? 'true' : undefined}>
            <span>{NAME[l]}</span>
            {l === lang ? <Check size={20} strokeWidth={2.2} aria-hidden="true" /> : null}
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <div className="bk-lang" data-open={open ? '1' : undefined}>
      <button
        ref={btn}
        type="button"
        className="bk-lang-btn"
        aria-haspopup="dialog"
        aria-expanded={open ? 'true' : 'false'}
        aria-label={`${title}: ${NAME[lang]}`}
        onClick={() => setOpen((o) => (o ? null : window.matchMedia(SHEET_MQ).matches ? 'sheet' : 'drop'))}
      >
        <Globe size={18} strokeWidth={1.8} aria-hidden="true" />
        <span className="bk-lang-name" lang={HREFLANG[lang]}>
          {NAME[lang]}
        </span>
        <ChevronDown className="bk-lang-chev" size={16} strokeWidth={2} aria-hidden="true" />
      </button>
      {open === 'drop' ? (
        <div className="bk-lang-drop" ref={panel} role="dialog" aria-label={title}>
          {list}
        </div>
      ) : null}
      {open === 'sheet'
        ? createPortal(
            <div className="bk-lang-sheet-wrap">
              <div className="bk-lang-scrim" aria-hidden="true" />
              <div className="bk-lang-sheet" ref={panel} role="dialog" aria-modal="true" aria-label={title}>
                <i className="bk-lang-grab" aria-hidden="true" />
                <div className="bk-lang-head">
                  <strong>{title}</strong>
                  <button type="button" className="bk-lang-x" aria-label={closeLabel} onClick={() => setOpen(null)}>
                    <X size={22} strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
                {list}
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}
