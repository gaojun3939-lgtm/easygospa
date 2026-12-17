// 网站的语言：英文是默认（网址不加前缀），别的语言加前缀 /zh /ko /ja /vi /th /tl。
// 老板 11-10 定先做简中、韩、日；11-12 定再加越南语、泰语（跟 App 已上线的六种语言对齐；繁体 App 没开，不做）；
// 11-12 晚又定加本地语言他加禄语（App 没有这个语言，页面里的 App 截图用英文版）。
// 12-11 老板「网站也加繁体」：App 当天开了繁体，网站加 /zh-tw（字典 zhTW.ts，从 zh.ts 转出再照 App 繁体改词）。
export type Lang = 'en' | 'zh' | 'zh-tw' | 'ko' | 'ja' | 'vi' | 'th' | 'tl'
export const LANGS: Lang[] = ['en', 'tl', 'zh', 'zh-tw', 'ko', 'ja', 'vi', 'th']
export const INTL_LANGS = ['tl', 'zh', 'zh-tw', 'ko', 'ja', 'vi', 'th'] as const
export type IntlLang = (typeof INTL_LANGS)[number]
export const isIntlLang = (s: string): s is IntlLang => (INTL_LANGS as readonly string[]).includes(s)

/** 告诉谷歌「这是哪种语言」用的代码 */
export const HREFLANG: Record<Lang, string> = { en: 'en', zh: 'zh-Hans', 'zh-tw': 'zh-Hant', ko: 'ko', ja: 'ja', vi: 'vi', th: 'th', tl: 'tl' }
/** 分享卡的地区语言 */
export const OG_LOCALE: Record<Lang, string> = { en: 'en_PH', zh: 'zh_CN', 'zh-tw': 'zh_TW', ko: 'ko_KR', ja: 'ja_JP', vi: 'vi_VN', th: 'th_TH', tl: 'tl_PH' }
/** 语言切换里显示的名字（用各自的文字写） */
export const LANG_NAME: Record<Lang, string> = { en: 'English', zh: '简体中文', 'zh-tw': '繁體中文', ko: '한국어', ja: '日本語', vi: 'Tiếng Việt', th: 'ไทย', tl: 'Filipino' }
export const LANG_SHORT: Record<Lang, string> = { en: 'EN', zh: '简中', 'zh-tw': '繁中', ko: '한국어', ja: '日本語', vi: 'Tiếng Việt', th: 'ไทย', tl: 'Filipino' }

/** 站内网址按语言加前缀：英文不加；「/#how」这种锚点也跟着加 */
export function lp(lang: Lang, path: string): string {
  if (lang === 'en') return path
  if (path === '/') return `/${lang}`
  if (path.startsWith('/#')) return `/${lang}${path.slice(1)}`
  if (path.startsWith('#')) return path
  return `/${lang}${path}`
}

/** 同一页各种语言的网址，给网页头部和站点地图标语言对应关系 */
export function langAlternates(path: string): Record<string, string> {
  return {
    en: path,
    ...Object.fromEntries(INTL_LANGS.map((l) => [HREFLANG[l], lp(l, path)])),
    'x-default': path,
  }
}

/** 日期、数字按语言排（「November 2026」「2026年11月」） */
export const LOCALE: Record<Lang, string> = { en: 'en-PH', zh: 'zh-CN', 'zh-tw': 'zh-TW', ko: 'ko-KR', ja: 'ja-JP', vi: 'vi-VN', th: 'th-TH', tl: 'fil-PH' }

/** 外语页面用：网址里的语言不在 INTL_LANGS 里就回 404 */
export async function intlLangOr404(params: Promise<{ lang: string }>): Promise<IntlLang> {
  const { lang } = await params
  if (!isIntlLang(lang)) {
    const { notFound } = await import('next/navigation')
    notFound()
  }
  return lang as IntlLang
}
