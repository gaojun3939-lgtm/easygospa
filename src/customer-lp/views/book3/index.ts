import type { Metadata } from 'next'
import type { Lang } from '@/customer-lp/i18n/core'
import { HREFLANG, LANGS, OG_LOCALE } from '@/customer-lp/i18n/core'
import { BOOK_PATH, SITE_URL } from '@/customer-lp/lib/site'
import { OG_IMAGE, TWITTER_IMAGE } from '@/lib/shareImage'
import type { Book3Copy, Vars } from '../BookView3'
import { BOOK3_EN } from './en'
import { BOOK3_JA } from './ja'
import { BOOK3_KO } from './ko'
import { BOOK3_TH } from './th'
import { BOOK3_TL } from './tl'
import { BOOK3_VI } from './vi'
import { BOOK3_ZH } from './zh'
import { BOOK3_ZH_TW } from './zhTW'

// 客人广告页第七版·八种语言（12-18 老板「这个要做 我们的7种语言懂吗？」）。简体 zh.ts 是母版，别的照它译。
// 12-18 老板「客人跟技师不一样」：八种语言（含简体）都是正式语言页，右上角菜单互相跳。
// ⛔ 老板在窗口 8 亲口说「推」之前只在测试部署（NEXT_PUBLIC_JOIN_ZH_CHECK=1）用；正式站 /book、/tl/book 还是第二版 BookView，别的语言 404。
export const BOOK3: Record<Lang, (v: Vars) => Book3Copy> = {
  en: BOOK3_EN,
  zh: BOOK3_ZH,
  'zh-tw': BOOK3_ZH_TW,
  ko: BOOK3_KO,
  ja: BOOK3_JA,
  vi: BOOK3_VI,
  th: BOOK3_TH,
  tl: BOOK3_TL,
}

/** 浏览器标签、分享卡片：跟第一屏同一句 + 全菲律宾；标题里有 EasyGoSpa，后面不再加「| EasyGoSpa」 */
const META_TEXT: Record<Lang, { title: string; description: string }> = {
  en: {
    title: 'Stay home, enjoy a massage · EasyGoSpa home service massage across the Philippines',
    description: 'EasyGoSpa home service massage across the Philippines. Download the app to see therapists near you. From ₱1,000 for 60 minutes.',
  },
  zh: {
    title: '足不出户，享受按摩 · EasyGoSpa 全菲律宾上门按摩',
    description: 'EasyGoSpa 全菲律宾上门按摩服务。下载 App，可查看您附近的技师。60 分钟 ₱1,000 起。',
  },
  'zh-tw': {
    title: '足不出戶，享受按摩 · EasyGoSpa 全菲律賓到府按摩',
    description: 'EasyGoSpa 全菲律賓到府按摩服務。下載 App，即可查看您附近的技師。60 分鐘 ₱1,000 起。',
  },
  ko: {
    title: '집에서 편안하게, 마사지를 · EasyGoSpa 필리핀 전역 출장 마사지',
    description: 'EasyGoSpa 필리핀 전역 출장 마사지 서비스. 앱을 다운로드하고 내 주변 테라피스트를 확인하세요. 60분 ₱1,000부터.',
  },
  ja: {
    title: '自宅にいながら、マッサージを · EasyGoSpa フィリピン全土の出張マッサージ',
    description: 'EasyGoSpa はフィリピン全土の出張マッサージサービス。アプリをダウンロードすると、近くのセラピストが見られます。60分 ₱1,000〜。',
  },
  vi: {
    title: 'Ở nhà, tận hưởng massage · EasyGoSpa massage tại nhà toàn Philippines',
    description: 'Dịch vụ massage tại nhà EasyGoSpa trên toàn Philippines. Tải app để xem các kỹ thuật viên gần bạn. 60 phút, từ ₱1,000.',
  },
  th: {
    title: 'ไม่ต้องออกจากบ้าน ก็ได้นวดสบาย · EasyGoSpa นวดถึงบ้านทั่วฟิลิปปินส์',
    description: 'บริการนวดถึงบ้าน EasyGoSpa ทั่วฟิลิปปินส์ ดาวน์โหลดแอป ดูหมอนวดใกล้คุณได้เลย 60 นาที เริ่มต้น ₱1,000',
  },
  tl: {
    title: 'Sa bahay lang, magpamasahe · EasyGoSpa home service massage sa buong Pilipinas',
    description: 'EasyGoSpa home service massage sa buong Pilipinas. I-download ang app para makita ang mga therapist malapit sa inyo. Mula ₱1,000 para sa 60 minuto.',
  },
}

/** 广告页一律不收录（noindex、不跟链接、不缓存），八种语言一样，跟 .ph 一样。
 *  官网版：网址、语言对应写官网的（/book、/zh-hans/book…），标题里已有 EasyGoSpa，不套官网的「| EasyGoSpa」；分享图用官网默认那张 */
export function book3Meta(lang: Lang): Metadata {
  const m = META_TEXT[lang]
  const url = `${SITE_URL}${BOOK_PATH[lang]}`
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(LANGS.map((l) => [HREFLANG[l], `${SITE_URL}${BOOK_PATH[l]}`])), 'x-default': `${SITE_URL}${BOOK_PATH.en}` },
    },
    openGraph: { type: 'website', siteName: 'EasyGoSpa', url, title: m.title, description: m.description, locale: OG_LOCALE[lang], images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title: m.title, description: m.description, images: [TWITTER_IMAGE] },
    robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  }
}
