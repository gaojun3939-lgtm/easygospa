'use client'

import { useEffect } from 'react'
import { trackMetaEvent } from '@/lib/metaPixelTrack'
import { isLiveHost } from '@/lib/customerLanding.mjs'

// 官网版客人广告页的统计（12-18 窗口 5 照 easygospa.ph 的 components/AdFrom.tsx 搬来，只留 /book 那一半）：
// 1. 网址带 ?from=fb-… 进来，记进本标签页的 sessionStorage（关掉标签页就没了）。
// 2. 点这页任何一个下载（都是官网 /app?from=lp-customer-com-<语言>），有广告记号就把链接里的记号换成它；
//    在正式域名上再记一次脸书 Lead（content_name = customer_app_download，跟 .ph 同一个名字，按 platform 分安卓 / 苹果 / 电脑）。
// 打开页面记 PageView 由全站的 MetaPixel 管（这页只在正式域名记，见 MetaPixel 的 skipHere）。

const AD_FROM_KEY = 'eg_ad_from'

/** 只认脸书广告的记号，像 fb-customer-zh；别的值一律不用，免得乱字写进商店来源 */
function cleanAdFrom(v: string | null | undefined) {
  const s = (v || '').trim().toLowerCase()
  return /^fb-[a-z0-9-]{1,60}$/.test(s) ? s : null
}

function readAdFrom() {
  try {
    return cleanAdFrom(sessionStorage.getItem(AD_FROM_KEY))
  } catch {
    return null
  }
}

/** 链接是不是本站的下载跳转 /app?from=…；是就给出整理好的 URL */
function appLinkOf(href: string): URL | null {
  try {
    const u = new URL(href)
    if (u.origin === window.location.origin && u.pathname === '/app') return u
  } catch {}
  return null
}

/** 点 /app 会去哪：/app 按手机分（安卓 → 谷歌商店，苹果 → App Store），电脑回首页下载区 */
function appLinkPlatform(): 'android' | 'ios' | 'other' {
  const ua = navigator.userAgent
  return /android/i.test(ua) ? 'android' : /iphone|ipad|ipod/i.test(ua) ? 'ios' : 'other'
}

export default function BookAdTrack() {
  useEffect(() => {
    try {
      const from = cleanAdFrom(new URLSearchParams(window.location.search).get('from'))
      if (from) sessionStorage.setItem(AD_FROM_KEY, from)
    } catch {}

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a) return
      const app = appLinkOf(a.href)
      if (!app) return
      const from = readAdFrom()
      if (from) {
        app.searchParams.set('from', from)
        a.href = app.toString()
      }
      // 只在点击（含中键）时记，右键菜单不算
      if (e.type === 'auxclick' && e.button !== 1) return
      if (!isLiveHost(window.location.hostname)) return
      // placement：哪个按钮（顶栏那个带 data-spot="header"，12-18）；广告进来的人链接记号换成了 fb-…，靠这个分
      trackMetaEvent('Lead', { content_name: 'customer_app_download', platform: appLinkPlatform(), placement: a.dataset.spot || 'page' })
    }
    // 抢在浏览器跳走之前改好链接、记好事件
    document.addEventListener('click', onClick, true)
    document.addEventListener('auxclick', onClick, true)
    return () => {
      document.removeEventListener('click', onClick, true)
      document.removeEventListener('auxclick', onClick, true)
    }
  }, [])
  return null
}
