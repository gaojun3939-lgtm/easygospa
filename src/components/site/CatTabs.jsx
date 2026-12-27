'use client'

import { Children, useEffect, useRef, useState } from 'react'
import { COVER, photoLoad, photoSet } from '@/lib/photoSet'

// 「服务项目」「价格」两页最上面的三个带图入口（按摩 / 美容美甲 / 造型），点哪个下面就出哪一类（跟 easygospa.ph「预约和价格」页同一种）。
// 三类的内容都排在网页里（搜索引擎读得到），没点的先收着；网址后面的 #massage / #beauty / #styling 直接打开那一类，首页大图入口就是这么进来的。
/** @param {{ tabs: { id: string, title: string, price: string, img: string, alt: string, tabPos?: string }[], aria: string, children?: import('react').ReactNode }} props */
export default function CatTabs({ tabs, aria, children }) {
  const [on, setOn] = useState(tabs[0]?.id)
  const buttons = useRef({})
  const ids = tabs.map((tab) => tab.id).join()

  useEffect(() => {
    const open = () => {
      const id = window.location.hash.slice(1)
      if (ids.split(',').includes(id)) setOn(id)
    }
    open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [ids])

  const pick = (id) => {
    setOn(id)
    window.history.replaceState(window.history.state, '', `#${id}`)
  }
  // 键盘左右键换一类
  const onKeyDown = (event) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    event.preventDefault()
    const at = tabs.findIndex((tab) => tab.id === on)
    const next = tabs[(at + step + tabs.length) % tabs.length].id
    pick(next)
    buttons.current[next]?.focus()
  }

  return (
    <div className="relative">
      {/* 三个名字的落脚点都在入口这一排，页头是固定的，往下让一点 */}
      {tabs.map((tab) => <span key={tab.id} id={tab.id} className="absolute top-0 left-0 scroll-mt-28" aria-hidden="true" />)}
      <div className="eg-ct" role="tablist" aria-label={aria} data-n={tabs.length}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            ref={(el) => { buttons.current[tab.id] = el }}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={on === tab.id}
            aria-controls={`panel-${tab.id}`}
            tabIndex={on === tab.id ? 0 : -1}
            aria-label={`${tab.title} ${tab.price}`}
            className="eg-ct-tab"
            onClick={() => pick(tab.id)}
            onKeyDown={onKeyDown}
          >
            <img {...photoLoad(true)} {...photoSet(tab.img, COVER.tab)} src={tab.img} alt={tab.alt} style={tab.tabPos ? { objectPosition: tab.tabPos } : undefined} />
            <span className="eg-ct-t">{tab.title}</span>
            <span className="eg-ct-s">{tab.price}</span>
          </button>
        ))}
      </div>
      {Children.toArray(children).map((child, i) => (
        <div key={tabs[i].id} id={`panel-${tabs[i].id}`} role="tabpanel" aria-labelledby={`tab-${tabs[i].id}`} hidden={on !== tabs[i].id}>{child}</div>
      ))}
    </div>
  )
}
