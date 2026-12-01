// 找朋友付（2026-12-01 老板「开始做」，窗口 3 迁移 354 + 函数 friend-pay；做法在共享笔记夹 窗口3-给窗口5-找朋友付官网付款页-2026-12-01.md）。
// 客人在 App 里把 https://www.easygospa.com/pay/<链接号> 发给朋友，朋友用手机浏览器在这里付（跳 GCash / Maya…，不装 App、不登录）。
// 接口是 App 那个 Supabase 项目的公开函数（不验票、不带钥匙，CORS 放开；地址 App 安装包里也是明文，不是钥匙）。
// 官网自己的库（fpxcib）跟这个不是一个，别混。链接号不进统计、不进日志（MetaPixel / 加载画面在 /pay/<号> 都不跑）。
export const FRIEND_PAY_API = process.env.NEXT_PUBLIC_FRIEND_PAY_API_URL || 'https://lphlizdiiusomhhctrmx.supabase.co/functions/v1/friend-pay'

/** 链接号：12 位字母数字和 - _（函数那边认 8–32 位） */
export const FRIEND_TOKEN = /^[A-Za-z0-9_-]{8,32}$/

/** 付法顺序（效果图 ⑩）：GCash、Maya、GrabPay、ShopeePay、BPI 网银、其他银行 · 扫码付 */
export const CHANNEL_ORDER = ['gcash', 'maya', 'grabpay', 'shopeepay', 'bpi', 'qrph']

/** /pay/<链接号> 是付款页（/pay/ok 是旧版 App 付完回来的那页，不算） */
export const isFriendPayPath = (pathname = '') => /^\/pay\/(?!ok$)[^/]+$/.test(String(pathname))

export async function callFriendPay(body, init = {}) {
  try {
    const response = await fetch(FRIEND_PAY_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      cache: 'no-store',
      ...init,
    })
    const json = await response.json().catch(() => ({}))
    return { ok: response.ok, status: response.status, json: json || {} }
  } catch {
    return { ok: false, status: 0, json: {} }
  }
}

/** 朋友手机 / 浏览器的语言 → 官网七种之一（他加禄语等没有的按英文） */
export function pickLang(acceptLanguage = '') {
  const tags = String(acceptLanguage)
    .split(',')
    .map((part) => {
      const [tag, ...rest] = part.trim().split(';')
      const q = rest.find((r) => r.trim().startsWith('q='))
      return { tag: tag.toLowerCase(), q: q ? Number(q.split('=')[1]) || 0 : 1 }
    })
    .filter((t) => t.tag)
    .sort((a, b) => b.q - a.q)
  for (const { tag } of tags) {
    if (/^zh-(tw|hk|mo|hant)/.test(tag)) return 'zh-Hant'
    if (tag.startsWith('zh')) return 'zh-Hans'
    for (const l of ['ja', 'ko', 'vi', 'th', 'en']) if (tag === l || tag.startsWith(`${l}-`)) return l
  }
  return 'en'
}

export const peso = (amount) => `₱${Number(amount || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })}`
