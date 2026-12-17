// 官网版（12-18 窗口 5 从 .ph 搬来客人广告页）：.ph 的 site.ts 写的是 easygospa.ph 的网址和两个商店开关；
// 这里换成官网的：网址是 www.easygospa.com，商店上没上架照官网 /app 和首页一样现查（lib/appStores.mjs），
// 下载一律走官网自己的 /app?from=记号（安卓去谷歌商店、苹果去 App Store、电脑回首页下载区）。
import { isOnAppStore, isOnGooglePlay } from '@/lib/appStores.mjs'
import type { Lang } from '@/customer-lp/i18n/core'

export const SITE_URL = 'https://www.easygospa.com'
/** 各区上门按摩的页只在 easygospa.ph 上有，页面底部那排区名链到那边 */
export const PH_SITE_URL = 'https://easygospa.ph'

/** 两个商店能不能下（跟官网首页、/app 同一个判断） */
export async function storesLive() {
  const [play, apple] = await Promise.all([isOnGooglePlay(), isOnAppStore()])
  return { play, apple }
}

/** .ph 的语言 → 官网的语言（他加禄语官网没有，电脑上点下载回英文首页） */
export const COM_LOCALE: Record<Lang, string> = { en: 'en', zh: 'zh-Hans', 'zh-tw': 'zh-Hant', ko: 'ko', ja: 'ja', vi: 'vi', th: 'th', tl: 'en' }

/** 官网上这一页各语言的网址 */
export const BOOK_PATH: Record<Lang, string> = {
  en: '/book',
  tl: '/tl/book',
  zh: '/zh-hans/book',
  'zh-tw': '/zh-hant/book',
  ko: '/ko/book',
  ja: '/ja/book',
  vi: '/vi/book',
  th: '/th/book',
}

/** 下载链接：官网 /app?from=记号；带上语言，电脑上点了回同一种语言的首页下载区 */
export function appHref(via: string, lang: Lang) {
  return `/app?from=${encodeURIComponent(via)}&lang=${COM_LOCALE[lang]}`
}
