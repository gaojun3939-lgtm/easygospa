'use client'

import { useEffect, useRef } from 'react'

// 内页顶上那条深色图：图还在屏幕上，顶栏透明白字；滑过了，顶栏变回毛玻璃（跟首页首屏短片同一个开关 html[data-hero]）
export default function BandWatch() {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const band = ref.current?.parentElement
    if (!band) return
    const io = new IntersectionObserver(([entry]) => {
      document.documentElement.dataset.hero = entry.isIntersecting ? 'in' : 'past'
    }, { rootMargin: '-72px 0px 0px 0px' })
    io.observe(band)
    return () => io.disconnect()
  }, [])
  return <span ref={ref} hidden />
}
