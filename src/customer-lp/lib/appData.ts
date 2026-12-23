// 网站上的项目、价格、车费、夜间费全部从 App 的库里读（游客能读的那几张表），
// App 后台改价，网站最多一小时后自动跟上。读不到就报错：部署时会失败、线上留旧版，
// 绝不显示写死的假价。

const URL_BASE = process.env.APP_SUPABASE_URL
const KEY = process.env.APP_SUPABASE_PUBLISHABLE_KEY
const TENANT = 'brand-a'
const REVALIDATE_SECONDS = 3600

export type Service = {
  id: string
  name: string
  description: string
  prices: { minutes: number; price: number }[]
}

export type Pricing = {
  travelTiers: { maxKm: number; fee: number }[]
  /** 平台费占项目价的百分比（技师拿剩下的）；网页字里不写这个比例，只拿来算「一单最少能拿多少」 */
  platformFeePercent: number
  nightFee: number
  nightFrom: number
  nightTo: number
}

// 每次打包一个新编号（next.config 里生成）。服务器存读过的 App 数据是按请求来认的，带上它，新打的包就不会拿到上一个包存下的老数据：
// 11-15 App 加了三个项目，测试网址打包时一部分项目页拿到的还是老名单，新项目页成了 404。一个包里照旧按 REVALIDATE_SECONDS 定时刷新
// 官网版：.ph 在 next.config 里生成打包编号，官网没有，用 Vercel 每次部署自带的编号
const BUILD = process.env.VERCEL_DEPLOYMENT_ID ?? process.env.VERCEL_GIT_COMMIT_SHA ?? ''

async function rest<T>(path: string, init?: RequestInit): Promise<T> {
  if (!URL_BASE || !KEY) throw new Error('缺 APP_SUPABASE_URL / APP_SUPABASE_PUBLISHABLE_KEY')
  const res = await fetch(`${URL_BASE}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json', 'x-eg-build': BUILD },
    next: { revalidate: REVALIDATE_SECONDS },
  })
  if (!res.ok) throw new Error(`读 App 数据失败 ${path}: ${res.status}`)
  return res.json() as Promise<T>
}

export async function getServices(): Promise<Service[]> {
  const [rows, priceRows] = await Promise.all([
    rest<{ service_id: string; service_name: string; description: string | null; sort_order: number; category: string | null }[]>(
      `app_services?select=service_id,service_name,description,sort_order,category&tenant_id=eq.${TENANT}&order=sort_order`,
    ),
    rest<{ service_id: string; duration_minutes: number; price: number }[]>(
      `app_service_prices?select=service_id,duration_minutes,price&tenant_id=eq.${TENANT}&order=sort_order`,
    ),
  ])
  // 只取按摩（跟 .ph 这页一样）：12-22 App 同一张表加了美容美甲、造型 15 项，不挡就会没图没介绍地混进这页的按摩列表
  const services = rows
    .filter((r) => (r.category ?? 'Massage').trim().toLowerCase() === 'massage')
    .map((r) => ({
      id: r.service_id,
      name: r.service_name,
      description: r.description ?? '',
      prices: priceRows
        .filter((p) => p.service_id === r.service_id && Number.isFinite(Number(p.price)))
        .map((p) => ({ minutes: p.duration_minutes, price: Number(p.price) }))
        .sort((a, b) => a.minutes - b.minutes),
    }))
    .filter((s) => s.prices.length > 0)
  if (!services.length) throw new Error('App 价目表是空的')
  return services
}

export async function getPricing(): Promise<Pricing> {
  const raw = await rest<{ pricing?: Record<string, unknown> }>('rpc/app_public_settings', { method: 'POST', body: '{}' })
  const p = raw.pricing ?? {}
  const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : NaN)
  const travelTiers = (Array.isArray(p.travelTiers) ? p.travelTiers : [])
    .map((t: Record<string, unknown>) => ({ maxKm: num(t?.maxKm), fee: num(t?.fee) }))
    .filter((t) => Number.isFinite(t.maxKm) && Number.isFinite(t.fee))
    .sort((a, b) => a.maxKm - b.maxKm)
  const pricing = { travelTiers, nightFee: num(p.nightFee), nightFrom: num(p.nightFrom), nightTo: num(p.nightTo), platformFeePercent: num(p.platformFeePercent) }
  if (!travelTiers.length || ![pricing.nightFee, pricing.nightFrom, pricing.nightTo, pricing.platformFeePercent].every(Number.isFinite)) {
    throw new Error('App 价格规则读不全')
  }
  return pricing
}

/** 技师墙上的一个技师（App 库视图 app_therapist_wall，游客能读的那份：只有审核通过、能接单的真技师，测试号自动排除） */
export type Therapist = {
  id: string
  name: string
  area: string | null
  city: string | null
  /** gold / silver / standard（信用分不够的已经被库里降成 standard） */
  level: string
  /** 会做的项目（app_services 的 service_id） */
  skills: string[]
  photoUrl: string | null
  introduction: string
  doneOrders: number
  joinedAt: string | null
  radiusKm: number
  /** 没评价 = null（网站不显示分数，显示「新技师」） */
  rating: number | null
  reviewCount: number
  /** 只在服务器上算「能到哪一区」用，库里已经取整到约 1 公里，网页上不出现 */
  lat: number | null
  lng: number | null
}

export type TherapistReview = { id: string; stars: number; comment: string; tags: string[]; createdAt: string; initial: string }

/** 本机看排版用的示例技师（JSON 文件路径）；Vercel 上一律不读，线上只会有 App 库里的真技师 */
const FIXTURE = !process.env.VERCEL ? process.env.PH_THERAPIST_FIXTURE : undefined

export async function getTherapists(): Promise<Therapist[]> {
  type Row = {
    id: string; name: string | null; area: string | null; city: string | null; level: string | null; skills: string[] | null; photo_url: string | null
    introduction: string | null; done_orders: number | null; joined_at: string | null; service_radius_km: number | null; rating: number | string | null; review_count: number | null; lat: number | string | null; lng: number | string | null
  }
  let rows: Row[]
  if (FIXTURE) {
    const fs = await import('node:fs/promises')
    rows = JSON.parse(await fs.readFile(FIXTURE, 'utf8'))
  } else {
    rows = await rest<Row[]>(
      `app_therapist_wall?select=id,name,area,city,level,skills,photo_url,introduction,done_orders,joined_at,service_radius_km,rating,review_count,lat,lng&tenant_id=eq.${TENANT}`,
    )
  }
  const num = (v: unknown) => (v === null || v === undefined || v === '' ? null : Number.isFinite(Number(v)) ? Number(v) : null)
  return rows
    .filter((r) => r.id && r.name && r.name.trim() && r.photo_url)
    .map((r) => ({
      id: r.id,
      name: r.name!.trim(),
      area: r.area?.trim() || null,
      city: r.city?.trim() || null,
      level: r.level || 'standard',
      skills: r.skills ?? [],
      photoUrl: r.photo_url,
      introduction: (r.introduction ?? '').trim(),
      doneOrders: Number(r.done_orders ?? 0) || 0,
      joinedAt: r.joined_at,
      radiusKm: Number(r.service_radius_km ?? 15) || 15,
      rating: (r.review_count ?? 0) > 0 ? num(r.rating) : null,
      reviewCount: Number(r.review_count ?? 0) || 0,
      lat: num(r.lat),
      lng: num(r.lng),
    }))
}

/** 区页、页脚、站点地图用：技师接口一时出错就当没有技师，不拖垮整站（技师自己的页用 getTherapists，出错就报错） */
export async function getTherapistsSafe(): Promise<Therapist[]> {
  try {
    return await getTherapists()
  } catch {
    return []
  }
}

/** 一个技师最近 20 条评价（App 的 app_therapist_reviews，隐藏的不算）；客人名字只留首字母，跟 App 一样写成 M*** */
export async function getTherapistReviews(id: string): Promise<TherapistReview[]> {
  if (FIXTURE) {
    const fs = await import('node:fs/promises')
    const rows: { id: string; _reviews?: TherapistReview[] }[] = JSON.parse(await fs.readFile(FIXTURE, 'utf8'))
    return rows.find((r) => r.id === id)?._reviews ?? []
  }
  type R = { items?: { id: string; rating: number; comment: string | null; tags: string[] | null; createdAt: string; customerName: string | null }[] }
  const raw = await rest<R>('rpc/app_therapist_reviews', { method: 'POST', body: JSON.stringify({ p_therapist_id: id }) })
  return (raw.items ?? []).map((x) => ({
    id: String(x.id),
    stars: Number(x.rating) || 0,
    comment: (x.comment ?? '').trim(),
    tags: x.tags ?? [],
    createdAt: x.createdAt,
    initial: (x.customerName ?? '').trim().charAt(0).toUpperCase(),
  }))
}

export { hourLabel, peso } from './format'

/** 技师一单最少能拿多少：最便宜那档（60 分钟）项目价扣掉平台费，加最低一档车费；全从 App 库算（首页招人区、招聘页都用这一个） */
// App「服务范围」里最远去多远最少能选几公里（12-16 老板定 5 → 2，2 到 15 公里技师自己选；最远 15 跟最远一档路费补贴一样）
export const RANGE_MIN_KM = 2

export function minEarning(services: Service[], pricing: Pricing) {
  const cheapest = Math.min(...services.flatMap((s) => s.prices.map((p) => p.price)))
  return Math.round((cheapest * (100 - pricing.platformFeePercent)) / 100) + pricing.travelTiers[0].fee
}

/** 每个时长技师一单到手多少、客人加钟多拿多少（12-15 招聘页第二轮）：该时长最便宜的项目价扣平台费；
 *  到手再加最低一档车费；加钟按新的一单算、不再收车费。全从 App 库算。
 *  12-16 老板「一定要有个总价格啊 你知道价格 技师不一定知道啊」：凡写到手数的地方都先写客人付的总价，
 *  所以一起给出 price（客人付的项目价）、fee（平台费，只按项目价算）、travel（最低一档车费，客人付、全归她） */
export function earningsByDuration(services: Service[], pricing: Pricing) {
  const durations = [...new Set(services.flatMap((s) => s.prices.map((p) => p.minutes)))].sort((a, b) => a - b)
  const travel = pricing.travelTiers[0].fee
  return durations.map((minutes) => {
    const cheapest = Math.min(...services.flatMap((s) => s.prices.filter((p) => p.minutes === minutes).map((p) => p.price)))
    const share = Math.round((cheapest * (100 - pricing.platformFeePercent)) / 100)
    return { minutes, price: cheapest, fee: cheapest - share, travel, takeHome: share + travel, addOn: share }
  })
}

/** 信用分加分和金银牌门槛（App 公开设置 tiers / credit.points）；读不全就返回 null，页面那块整块不显示 */
export type GrowthRules = { pointsDone: number; pointsFiveStar: number; silverOrders: number; goldOrders: number; goldRate: number; goldWindow: number; goldCredit: number }
export async function getGrowthRules(): Promise<GrowthRules | null> {
  const raw = await rest<{ tiers?: Record<string, unknown>; credit?: Record<string, unknown> }>('rpc/app_public_settings', { method: 'POST', body: '{}' }).catch(() => null)
  const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : NaN)
  const t = (raw?.tiers ?? {}) as Record<string, Record<string, unknown> | unknown>
  const points = ((raw?.credit ?? {}) as Record<string, unknown>).points as Record<string, unknown> | undefined
  const rules = {
    pointsDone: num(points?.done),
    pointsFiveStar: num(points?.five_star),
    silverOrders: num((t.silver as Record<string, unknown> | undefined)?.orders),
    goldOrders: num((t.gold as Record<string, unknown> | undefined)?.orders),
    goldRate: num(t.rate),
    goldWindow: num(t.reviewWindow),
    goldCredit: num(t.credit),
  }
  return Object.values(rules).every(Number.isFinite) ? rules : null
}
