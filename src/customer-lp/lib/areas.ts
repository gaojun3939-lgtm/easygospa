import places from './areaPlaces.json'
import { areaPath } from './paths'

// 网站上有单独页面的 17 个区（大马尼拉 16 个市 + 帕特罗斯镇；11-04 先做 8 个，11-13 老板「9 个一起做」补齐）。
// mapKey 对应 metroManilaMap.ts 里的边界（卡洛奥坎只算南边，见 mapShape.ts）；
// places 是 OpenStreetMap 上这个区里的地名（生成文件 areaPlaces.json，不手改）。
// 文字只写地理上站得住的话，不写技师人数这类没有实时数据的数字。
export type Area = {
  slug: string
  name: string
  short: string
  mapKey: string
  path: string
  // 标题和网址里用的叫法
  keyword: string
  // 跟它挨着、我们也覆盖的区（slug）
  neighbours: string[]
  // 这一区客人最常见的住处，决定页面上举哪些例子
  kind: 'condo-hotel' | 'condo-house' | 'house-condo'
  intro: string
  places: string[]
  /** 分享预览图用哪类底图（高楼公寓 / 海边 / 独栋住宅），字按语言压在左边，见 lib/ogCard.tsx */
  scene: 'tower' | 'bay' | 'house'
  /** 区中心的经纬度：技师页「谁能到这一区」按技师上门半径算（只在服务器上算，网页上不出现任何技师位置） */
  center: [number, number]
  /** 在服务范围边上的区（离马卡蒂 12 公里以上）：页面多说一句实话——先在 App 里输地址，有人能到才让下单 */
  edge?: boolean
}

const P = places as Record<string, string[]>

const list: Omit<Area, 'path' | 'places'>[] = [
  {
    slug: 'makati',
    name: 'Makati',
    short: 'Makati',
    keyword: 'Home Service Massage Makati',
    mapKey: 'Makati',
    neighbours: ['bgc-taguig', 'pasay', 'manila', 'mandaluyong', 'pasig'],
    kind: 'condo-hotel',
    intro: 'Condos and hotels around Ayala, Poblacion, Legazpi and Salcedo Village and the Rockwell area, plus the quieter residential villages further out.',
    scene: 'tower',
    center: [14.5547, 121.0244],
  },
  {
    slug: 'bgc-taguig',
    name: 'BGC, Taguig',
    short: 'BGC',
    keyword: 'Home Service Massage BGC, Taguig',
    mapKey: 'Taguig',
    neighbours: ['makati', 'pasig', 'pateros', 'pasay', 'paranaque', 'muntinlupa'],
    kind: 'condo-hotel',
    intro: 'Bonifacio Global City and McKinley Hill, the condos along the fort, and the rest of Taguig towards Lower Bicutan.',
    scene: 'tower',
    center: [14.5300, 121.0500],
  },
  {
    slug: 'pasay',
    name: 'Pasay',
    short: 'Pasay',
    keyword: 'Home Service Massage Pasay',
    mapKey: 'Pasay',
    neighbours: ['makati', 'manila', 'bgc-taguig', 'paranaque'],
    kind: 'condo-hotel',
    intro: 'Hotels and condos by the bay around Mall of Asia and Newport City near the airport, plus the neighbourhoods along Taft and EDSA.',
    scene: 'bay',
    center: [14.5378, 121.0014],
  },
  {
    slug: 'manila',
    name: 'Manila',
    short: 'Manila',
    keyword: 'Home Service Massage Manila',
    mapKey: 'Manila',
    neighbours: ['makati', 'pasay', 'mandaluyong', 'san-juan', 'quezon-city', 'caloocan', 'navotas'],
    kind: 'condo-house',
    intro: 'The City of Manila: Malate and Ermita by the bay, Binondo and Intramuros, Sampaloc and Santa Mesa near the universities, and the districts in between.',
    scene: 'bay',
    center: [14.5995, 120.9842],
  },
  {
    slug: 'mandaluyong',
    name: 'Mandaluyong',
    short: 'Mandaluyong',
    keyword: 'Home Service Massage Mandaluyong',
    mapKey: 'Mandaluyong',
    neighbours: ['makati', 'manila', 'pasig', 'san-juan', 'quezon-city'],
    kind: 'condo-house',
    intro: 'The Ortigas side along Shaw Boulevard and EDSA, the condos around Boni and Pioneer, and the residential streets behind them.',
    scene: 'tower',
    center: [14.5794, 121.0359],
  },
  {
    slug: 'pasig',
    name: 'Pasig',
    short: 'Pasig',
    keyword: 'Home Service Massage Pasig',
    mapKey: 'Pasig',
    neighbours: ['mandaluyong', 'makati', 'bgc-taguig', 'pateros', 'san-juan', 'marikina', 'quezon-city'],
    kind: 'condo-house',
    intro: 'Ortigas Center and Kapitolyo, the condos along C-5 and Ugong, and the villages out towards Rosario and Santolan.',
    scene: 'tower',
    center: [14.5764, 121.0851],
  },
  {
    slug: 'quezon-city',
    name: 'Quezon City',
    short: 'Quezon City',
    keyword: 'Home Service Massage Quezon City',
    mapKey: 'Quezon City',
    neighbours: ['manila', 'san-juan', 'mandaluyong', 'pasig', 'marikina', 'caloocan', 'valenzuela'],
    kind: 'house-condo',
    intro: 'The biggest city in the metro: Diliman and Katipunan, Cubao and Eastwood, Tomas Morato and Timog, out to Fairview and Novaliches.',
    scene: 'house',
    center: [14.6760, 121.0437],
  },
  {
    slug: 'paranaque',
    name: 'Parañaque',
    short: 'Parañaque',
    keyword: 'Home Service Massage Parañaque',
    mapKey: 'Parañaque',
    neighbours: ['pasay', 'bgc-taguig', 'las-pinas', 'muntinlupa'],
    kind: 'house-condo',
    intro: 'BF Homes and the villages along Sucat and Doña Soledad, Baclaran and the bay-side hotels at Entertainment City, and the condos near the airport.',
    scene: 'bay',
    center: [14.4793, 121.0198],
  },
  // ── 11-13 补的 9 个：前 4 个挨着已有的区；后 5 个离马卡蒂 12 公里以上，标 edge ──
  {
    slug: 'san-juan',
    name: 'San Juan',
    short: 'San Juan',
    keyword: 'Home Service Massage San Juan',
    mapKey: 'San Juan',
    neighbours: ['mandaluyong', 'quezon-city', 'manila', 'pasig'],
    kind: 'condo-house',
    intro: 'Greenhills and the condos around the shopping centre, the villages of West Crame and Little Baguio, and the residential streets around Pinaglabanan.',
    scene: 'tower',
    center: [14.6044, 121.0299],
  },
  {
    slug: 'pateros',
    name: 'Pateros',
    short: 'Pateros',
    keyword: 'Home Service Massage Pateros',
    mapKey: 'Pateros',
    neighbours: ['bgc-taguig', 'pasig', 'makati'],
    kind: 'house-condo',
    intro: 'The only town in the metro, between Pasig and Taguig: the old poblacion by the river, the residential streets of Santa Ana and Santo Rosario, and the subdivisions towards Taguig.',
    scene: 'house',
    center: [14.5448, 121.0671],
  },
  {
    slug: 'marikina',
    name: 'Marikina',
    short: 'Marikina',
    keyword: 'Home Service Massage Marikina',
    mapKey: 'Marikina',
    neighbours: ['pasig', 'quezon-city'],
    kind: 'house-condo',
    intro: 'The villages of Marikina Heights, Concepcion and Parang, the old town around San Roque and Santa Elena by the river, and the condos along Marcos Highway.',
    scene: 'house',
    center: [14.6331, 121.0994],
  },
  {
    slug: 'las-pinas',
    name: 'Las Piñas',
    short: 'Las Piñas',
    keyword: 'Home Service Massage Las Piñas',
    mapKey: 'Las Piñas',
    neighbours: ['paranaque', 'muntinlupa'],
    kind: 'house-condo',
    intro: 'BF Resort and the villages off Alabang–Zapote Road, Pamplona, Talon and Almanza, and the old town around the Bamboo Organ church.',
    scene: 'house',
    center: [14.4809, 120.9818],
  },
  {
    slug: 'muntinlupa',
    name: 'Muntinlupa',
    short: 'Muntinlupa',
    keyword: 'Home Service Massage Muntinlupa, Alabang',
    mapKey: 'Muntinlupa',
    neighbours: ['las-pinas', 'paranaque', 'bgc-taguig'],
    kind: 'house-condo',
    intro: 'Alabang: the Ayala Alabang villages, the condos and hotels of Filinvest City, and the neighbourhoods further south in Cupang, Putatan and Tunasan.',
    scene: 'house',
    center: [14.4235, 121.0355],
    edge: true,
  },
  {
    slug: 'caloocan',
    name: 'Caloocan',
    short: 'Caloocan',
    keyword: 'Home Service Massage Caloocan',
    mapKey: 'Caloocan',
    neighbours: ['manila', 'quezon-city', 'malabon', 'navotas', 'valenzuela'],
    kind: 'house-condo',
    intro: 'South Caloocan around Monumento: Grace Park, Sangandaan and Maypajo, Bagong Barrio and Balintawak. North Caloocan, around Bagong Silang and Camarin, is too far for our therapists for now.',
    scene: 'house',
    center: [14.6513, 120.9722],
    edge: true,
  },
  {
    slug: 'malabon',
    name: 'Malabon',
    short: 'Malabon',
    keyword: 'Home Service Massage Malabon',
    mapKey: 'Malabon',
    neighbours: ['navotas', 'caloocan', 'valenzuela'],
    kind: 'house-condo',
    intro: 'The old river town: Concepcion and San Agustin, Tugatog and Potrero, and the neighbourhoods out to Tinajeros and Longos.',
    scene: 'house',
    center: [14.6579, 120.9511],
    edge: true,
  },
  {
    slug: 'navotas',
    name: 'Navotas',
    short: 'Navotas',
    keyword: 'Home Service Massage Navotas',
    mapKey: 'Navotas',
    neighbours: ['malabon', 'caloocan', 'manila'],
    kind: 'house-condo',
    intro: 'The fishing port city on the bay: Navotas East and West, San Jose and San Roque, and the neighbourhoods of Tangos and Tanza.',
    scene: 'bay',
    center: [14.6572, 120.948],
    edge: true,
  },
  {
    slug: 'valenzuela',
    name: 'Valenzuela',
    short: 'Valenzuela',
    keyword: 'Home Service Massage Valenzuela',
    mapKey: 'Valenzuela',
    neighbours: ['caloocan', 'malabon', 'quezon-city'],
    kind: 'house-condo',
    intro: 'The northern city along MacArthur Highway and the NLEX: Malinta and Karuhatan, Dalandanan and Marulas, and the neighbourhoods out to Canumay and Lawang Bato.',
    scene: 'house',
    center: [14.6915, 120.9699],
    edge: true,
  },
]

export const AREAS: Area[] = list.map((a) => ({ ...a, path: areaPath(a.slug), places: P[a.slug] ?? [] }))

export const AREA_NAMES = AREAS.map((a) => a.name)

export const areaBySlug = (slug: string) => AREAS.find((a) => a.slug === slug)
