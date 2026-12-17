import { areaWords, getT } from '@/customer-lp/i18n'
import type { Lang } from '@/customer-lp/i18n/core'
import type { FaqId } from '@/customer-lp/i18n/en'
import type { Pricing } from './appData'
import { AREAS } from './areas'
import { peso } from './format'

export type Faq = { id: string; q: string; a: string; group: 'booking' | 'price' | 'therapist' | 'area' }

const GROUP_ORDER: Faq['group'][] = ['booking', 'price', 'therapist', 'area']

/** 四组的标题按语言给 */
export const faqGroups = (lang: Lang = 'en') => GROUP_ORDER.map((key) => ({ key, title: getT(lang).faq.groups[key] }))

/** 每条问答的编号和分组（顺序就是页面上的顺序）；字在 src/i18n 的字典里 */
const FAQ_ORDER: [FaqId, Faq['group']][] = [
  // 预约
  ['book', 'booking'],
  ['later', 'booking'],
  ['hours', 'booking'],
  ['fast', 'booking'],
  ['noaccept', 'booking'],
  ['cancel', 'booking'],
  ['multi', 'booking'],
  // 价格和付款
  ['pay', 'price'],
  ['travel', 'price'],
  ['night', 'price'],
  ['same', 'price'],
  ['tips', 'price'],
  ['addon', 'price'],
  // 技师和安全
  ['verified', 'therapist'],
  ['choose', 'therapist'],
  ['bring', 'therapist'],
  ['pro', 'therapist'],
  ['review', 'therapist'],
  // 去哪里
  ['areas', 'area'],
  ['condo', 'area'],
  ['hotel', 'area'],
  ['outside', 'area'],
]

/** 全站同一份问答；每句都照 App 里的规矩写，数字来自 App 的价格规则 */
export function buildFaqs(pricing: Pricing, lang: Lang = 'en'): Faq[] {
  const t = getT(lang)
  const maxKm = pricing.travelTiers[pricing.travelTiers.length - 1].maxKm
  const items = t.faq.items({
    nightWindow: t.nightWindow(pricing.nightFrom, pricing.nightTo),
    nightFee: peso(pricing.nightFee),
    travelLine: t.travelLine(pricing.travelTiers),
    maxKm,
    areaList: t.areaList(AREAS.map((a) => areaWords(lang, a).name)),
  })
  return FAQ_ORDER.map(([id, group]) => ({ id, group, ...items[id] }))
}

/** 首页那 8 条 */
export const HOME_FAQ_IDS = ['pay', 'book', 'hours', 'verified', 'condo', 'travel', 'night', 'later']

export const pickFaqs = (all: Faq[], ids: string[]) => ids.map((id) => all.find((f) => f.id === id)).filter((f): f is Faq => Boolean(f))
