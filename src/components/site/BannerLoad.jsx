'use client'

import { useEffect } from 'react'
import { preload } from 'react-dom'
import { BANNERS } from '@/lib/banners'

// 顶上那条大图写在样式里，浏览器要排到那一段才知道去下；这里在网页开头先说一声。
// 只在服务器拼网页时说：写在页面里的话，菜单上每个链接提前备页面时会把那些页的大图也一起抢着下，本页的图反而晚到（12-27）
export function BannerFirst({ src }) {
  if (typeof window === 'undefined') preload(src, { as: 'image', fetchPriority: 'high' })
  return null
}

// 菜单里几页的大图，等本页全下完再一张张悄悄备好，点过去立刻有图。手机上只备三张（跟以前一样多），开了省流量就不备
export function LaterBanners() {
  useEffect(() => {
    if (navigator.connection?.saveData) return undefined
    let stop = false
    let timer
    const run = async () => {
      const phone = window.matchMedia('(max-width: 767px)').matches
      for (const src of phone ? [BANNERS.living, BANNERS.services, BANNERS.pricing] : Object.values(BANNERS)) {
        if (stop) return
        await new Promise((done) => {
          const img = new Image()
          img.onload = done
          img.onerror = done
          img.fetchPriority = 'low'
          img.src = src
        })
      }
    }
    const later = () => { timer = setTimeout(run, 1500) }
    if (document.readyState === 'complete') later()
    else window.addEventListener('load', later, { once: true })
    return () => { stop = true; clearTimeout(timer); window.removeEventListener('load', later) }
  }, [])
  return null
}
