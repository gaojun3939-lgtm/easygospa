'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// 首屏以下各块的滑动动效，只认页面上的标记，不改内容：
//   data-reveal   滑到时往上浮出（同一屏的依次出来）
//   data-words    大字一个词一个词升上来
//   data-zoom     整屏大图随滑动慢慢拉近
// 系统设了「减少动态效果」就全部不动，直接显示。
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement
    ;(window as unknown as { __motionReady?: boolean }).__motionReady = true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.remove('motion')
      return
    }
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%',
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09, overwrite: true }),
      })

      gsap.utils.toArray<HTMLElement>('[data-words]').forEach((el) => {
        const text = (el.textContent ?? '').trim()
        el.setAttribute('aria-label', text)
        // 中文、日文词之间没有空格：按词切（浏览器自带的分词），拼回去不加空格；英文、韩语照空格切
        const lang = document.documentElement.lang
        const noSpaces = /^(zh|ja)/.test(lang) && 'Segmenter' in Intl
        const words = noSpaces
          ? Array.from(new Intl.Segmenter(lang, { granularity: 'word' }).segment(text), (x) => x.segment).filter((w) => w.trim())
          : text.split(/\s+/)
        el.innerHTML = words.map((w) => `<span class="word" aria-hidden="true"><span class="word-in">${w}</span></span>`).join(noSpaces ? '' : ' ')
        gsap.set(el, { autoAlpha: 1 })
        gsap.from(el.querySelectorAll('.word-in'), {
          yPercent: 110,
          duration: 1,
          ease: 'power4.out',
          stagger: 0.06,
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>('[data-zoom]').forEach((el) => {
        gsap.fromTo(el, { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    })

    return () => ctx.revert()
  }, [])

  return null
}
