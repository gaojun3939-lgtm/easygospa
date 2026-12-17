import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import BookPage from '@/customer-lp/BookPage'
import type { Lang } from '@/customer-lp/i18n/core'
import { book3Meta } from '@/customer-lp/views/book3'

// 给客人的广告页（12-18，脸书广告点进来的那一页，只让人下载 App）：/book、/zh-hans/book、/zh-hant/book、/ja/book、/ko/book、/vi/book、/th/book。
// 他加禄语在 /tl/book（另一个文件）。不进谷歌（noindex）、不进站点地图。整页在 src/customer-lp/，照 easygospa.ph 的 /book 搬来。
// 项目和价钱从 App 库读，跟 .ph 一样一小时刷新一次。
export const revalidate = 3600

const LANG_OF: Record<string, Lang> = { en: 'en', 'zh-Hans': 'zh', 'zh-Hant': 'zh-tw', ja: 'ja', ko: 'ko', vi: 'vi', th: 'th' }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return book3Meta(LANG_OF[locale] ?? 'en')
}

export default async function CustomerBookPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  return <BookPage lang={LANG_OF[locale] ?? 'en'} />
}
