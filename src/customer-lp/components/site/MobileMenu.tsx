'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, Globe, Menu, X } from 'lucide-react'

type Link = { href: string; label: string }

// 手机上的菜单（照 easygospa.com 模版顶栏）：右上角三条横线，点开整屏米色菜单——
// 大字的五个栏目、语言、橄榄绿「下载 App」大按钮；点链接、按 Esc、再点一下按钮都会收起。
// 菜单挂在 body 下面（顶栏有毛玻璃，挂在顶栏里面会被框在 72 高里）；打开时顶栏变实底，免得白字压在米色上看不见。
export default function MobileMenu({
  links,
  langs,
  langLabel,
  getApp,
  openLabel,
  closeLabel,
}: {
  links: Link[]
  langs: (Link & { code: string; current: boolean })[]
  langLabel: string
  getApp: string
  openLabel: string
  closeLabel: string
}) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  useEffect(() => {
    const html = document.documentElement
    if (open) html.dataset.menu = '1'
    else delete html.dataset.menu
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    if (open) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])
  // 点了锚点（#massage 这种同页跳转）也要收起
  const close = () => setOpen(false)

  const sheet = (
    <div id="mobile-menu" className="eg-mmenu" role="dialog" aria-modal="true" aria-label={openLabel}>
      <nav className="flex flex-col items-center gap-6">
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={close} className="text-2xl font-medium text-[#0F0F0F] hover:text-[#64734F] transition-colors duration-300 px-2 py-1">
            {l.label}
          </a>
        ))}
      </nav>
      {langs.length ? (
        <div className="mt-10 w-full max-w-xs">
          <p className="flex items-center justify-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 mb-3">
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            {langLabel}
          </p>
          <ul className="flex flex-wrap justify-center gap-2">
            {langs.map((l) => (
              <li key={l.code}>
                <a
                  href={l.href}
                  hrefLang={l.code}
                  lang={l.code}
                  aria-current={l.current ? 'true' : undefined}
                  className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[15px] ${l.current ? 'bg-[#64734F]/10 text-[#55633F] font-medium' : 'text-[#0F0F0F] bg-white/70'}`}
                >
                  {l.label}
                  {l.current ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : null}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <a href="#get" onClick={close} className="mt-10 bg-[#64734F] text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-[#0F0F0F] transition-all duration-300 shadow-lg">
        {getApp}
      </a>
    </div>
  )

  return (
    <>
      <button type="button" className="eg-burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? closeLabel : openLabel}>
        {open ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
      </button>
      {mounted && open ? createPortal(sheet, document.body) : null}
    </>
  )
}
