import { cache } from 'react'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { OG_IMAGE, TWITTER_IMAGE } from '@/lib/shareImage'
import { CHANNEL_ORDER, FRIEND_TOKEN, callFriendPay, peso } from '@/lib/friendPay.mjs'
import { niceName } from '@/components/site/serviceText'
import FriendPay from './FriendPay'

// 找朋友付付款页 /pay/<链接号>（2026-12-01 老板「开始做」，效果图 ai-office-admin/artifacts/找朋友付-效果图.png ⑨–⑭，
// 做法在共享笔记夹 窗口3-给窗口5-找朋友付官网付款页-2026-12-01.md）。朋友不装 App、不登录，在这里付整单。
// 语言跟朋友的手机 / 浏览器走（链接本身不带语言）：src/middleware.js 按手机语言在里面换成那种语言的页，网址带了语言前缀就按前缀。不进搜索、不进网站地图；
// 菜单、页脚、底栏、加载画面、统计在这一页都不出现（ChromeGate / LoadingScreen / TabBar / MetaPixel 认 isFriendPayPath）。
// 只给朋友看名字、项目、技师、上门时间、地区、金额——没有门牌、电话、订单号，也不去别处拿。
export const dynamic = 'force-dynamic'

const view = cache(async (token) => (FRIEND_TOKEN.test(token) ? callFriendPay({ action: 'view', token }) : { ok: true, json: { state: 'void' } }))
// 分享卡片和页面各要一次，同一次打开只真问一次
const status = cache(async (token) => (await callFriendPay({ action: 'status', token })).json || {})

// App 的项目键 / 名字 → 官网项目名（项目和名字以官网为准，老板 11-15）；对不上的照 App 给的名字
const SITE_NAMES = [
  [/deep/i, 'Deep tissue'],
  [/stone/i, 'Hot Stone Massage'],
  [/aroma/i, 'Relaxing Premium Aromatherapy Body Massage'],
  [/shiatsu/i, 'Shiatsu Massage(without Oil)'],
  [/swedish/i, 'Swedish Massage'],
  [/thai/i, 'Thai Body Massage'],
]
function serviceLabel(key, name, names = {}) {
  const raw = SITE_NAMES.find(([re]) => re.test(String(key || '')) || re.test(String(name || '')))?.[1]
  if (raw) return names[raw] || niceName(raw)
  return String(name || key || '')
}

const MANILA = 'Asia/Manila'
const hm = (date) => new Intl.DateTimeFormat('en-GB', { timeZone: MANILA, hour: '2-digit', minute: '2-digit', hour12: false }).format(date)
const dayKey = (date) => new Intl.DateTimeFormat('en-CA', { timeZone: MANILA }).format(date)
const monthDay = (date, lang) => new Intl.DateTimeFormat(lang, { timeZone: MANILA, month: 'short', day: 'numeric' }).format(date)

/** 上门时间：null = 尽快上门；今天 15:30 / 明天 15:30 / 12月3日 15:30（马尼拉时间） */
function whenText(iso, m, lang) {
  if (!iso) return m.asap
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return m.asap
  const now = new Date()
  const time = hm(date)
  if (dayKey(date) === dayKey(now)) return m.today.replace('{time}', time)
  if (dayKey(date) === dayKey(new Date(now.getTime() + 86400000))) return m.tomorrow.replace('{time}', time)
  return `${monthDay(date, lang)} ${time}`
}

function display(v, m, names, minutesOf, lang) {
  // 立即上门：上门时间早于付款截止的一定是立即上门（约时间的一定晚于），一律写「尽快上门」。
  //   迁移 355 之前 view 对立即上门回的是下单那一刻，真机写成了「今天 14:02」（窗口 3 12-01：后端改回 null，官网也兜底）
  // 付的是加钟（迁移 363，老板 12-03「加钟支持线上付」）：人已经在做，不写「上门」那行；项目写「加钟 · 深层按摩 · +60 分钟」
  const addon = v.addon === true
  const asap = !v.scheduledAt || (typeof v.expiresAt === 'string' && Date.parse(v.scheduledAt) <= Date.parse(v.expiresAt))
  const items = Array.isArray(v.items) ? v.items : []
  const lines = (items.length ? items : [{ serviceId: v.serviceKey, serviceName: v.serviceName, durationMinutes: v.durationMinutes }])
    .map((it) => [addon ? m.addon : '', serviceLabel(it.serviceId ?? it.serviceKey, it.serviceName, names), it.durationMinutes ? `${addon ? '+' : ''}${minutesOf(it.durationMinutes)}` : ''].filter(Boolean).join(' · '))
    .filter(Boolean)
  const open = new Set(Array.isArray(v.channels) ? v.channels : [])
  return {
    name: String(v.name || '').trim(),
    amount: Number(v.amount || 0),
    amountText: peso(v.amount),
    lines,
    therapist: String(v.therapist || '').trim(),
    when: addon ? '' : whenText(asap ? null : v.scheduledAt, m, lang),
    area: String(v.area || '').trim(),
    expiresAt: typeof v.expiresAt === 'string' ? v.expiresAt : null,
    channels: CHANNEL_ORDER.filter((c) => open.has(c)),
    test: v.test === true,
  }
}

async function load(locale, token) {
  const lang = locale
  const all = await getMessages({ locale: lang })
  const m = all.friendPay
  const minutes = all.common?.minutes || '{count} min'
  const minutesOf = (count) => minutes.replace('{count}', String(count))
  const res = await view(token)
  const v = res.json || {}
  let state = !res.ok && !v.state ? 'error' : String(v.state || 'void')
  let addon = v.addon === true
  // ⑮ 朋友晚付了、没回到这页，过后再点开（不带 ?r=1）：单子已不能付时悄悄问一次 status，钱到了就出「订单已失效 · 已付的钱原路退回」；
  //   单子是被取消的（朋友付完客人又取消）出「订单已取消 · 退款原路退回」（可能扣了取消费，不说全额）
  if (['expired', 'cancelled', 'void'].includes(state) && FRIEND_TOKEN.test(token)) {
    const st = await status(token)
    addon = addon || st.addon === true
    if (st.payment === 'paid' && st.state !== 'paid') state = (st.state || state) === 'cancelled' ? 'cancelledRefund' : 'refunding'
  }
  return { lang, m, state, addon, info: state === 'open' ? display(v, m, all.serviceNames || {}, minutesOf, lang) : null }
}

export async function generateMetadata({ params }) {
  const { locale, token } = await params
  const { m, state, info } = await load(locale, token)
  // 分享卡片（Messenger / Viber）：「Anna 请您帮忙付款 ₱1,050」+「深层按摩 · 60 分钟」；不能付的只写 EasyGoSpa。标签页标题一律 EasyGoSpa
  const title = state === 'open' && info ? (info.name ? m.share.replace('{name}', info.name) : m.shareNoName).replace('{amount}', info.amountText) : 'EasyGoSpa'
  const description = state === 'open' && info ? info.lines.join(' + ') : ''
  return {
    title: { absolute: 'EasyGoSpa' },
    ...(description ? { description } : {}),
    robots: { index: false, follow: false },
    openGraph: { type: 'website', siteName: 'EasyGoSpa', title, ...(description ? { description } : {}), images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, ...(description ? { description } : {}), images: [TWITTER_IMAGE] },
  }
}

export default async function FriendPayPage({ params, searchParams }) {
  const { locale, token } = await params
  setRequestLocale(locale)
  const { lang, m, state, addon, info } = await load(locale, token)
  const returned = (await searchParams)?.r === '1'
  return <FriendPay token={token} lang={lang} m={m} initialState={state} info={info} addon={addon} returned={returned} />
}
