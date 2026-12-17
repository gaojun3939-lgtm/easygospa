// 全站网址的写法只定义在这一处；改网址结构只改这里
export const servicePath = (serviceId: string) => `/massage/${serviceId}`
export const areaPath = (slug: string) => `/home-service-massage/${slug}`
export const AREAS_INDEX = '/home-service-massage'
export const SERVICES_INDEX = '/massage'
// 以后做片区页放在区页下面一级：/home-service-massage/manila/malate，不平铺

/** 文案或价格规则改了才改这个日期；站点地图的 lastmod 用它（谷歌只认一直准确的 lastmod） */
export const CONTENT_UPDATED = '2026-11-30'

/** 招技师：6 个主区招聘页 + 3 篇文章（12-15 加），站点地图和「找工作」标记里的发布日。上正式站那天改成上线日 */
export const JOIN_MORE_ADDED = '2026-12-15'
/** 招技师页 /join、/tl/join 整版换新上线那天（12-16：信封、计算器、信纸、第一屏招人标题），站点地图日期和英文页「找工作」标记的发布日都用它 */
export const JOIN_REDO_ADDED = '2026-12-16'

/** 外语页（中韩日越泰）的文案改了才改这个日期 */
export const INTL_UPDATED = '2026-11-30'

/** 单独改过的英文区页（12-07 主区加厚、12-10 其余 11 区加厚）：站点地图里只这几页换日期，别的页不跟着变。上正式站那天改成上线日 */
/** 其他六种语言的区页（12-11 照英文加厚）：17 个区一起换日期。上正式站那天改成上线日 */
export const AREA_INTL_UPDATED = '2026-12-11'
/** 繁体版整站（12-11 新加）：所有 /zh-tw 页用这个日期。上正式站那天改成上线日 */
export const ZHTW_ADDED = '2026-12-11'

export const AREA_EN_UPDATED: Record<string, string> = {
  makati: '2026-12-07',
  'bgc-taguig': '2026-12-07',
  pasay: '2026-12-07',
  manila: '2026-12-07',
  'quezon-city': '2026-12-07',
  pasig: '2026-12-07',
  mandaluyong: '2026-12-10',
  paranaque: '2026-12-10',
  'san-juan': '2026-12-10',
  pateros: '2026-12-10',
  marikina: '2026-12-10',
  'las-pinas': '2026-12-10',
  muntinlupa: '2026-12-10',
  caloocan: '2026-12-10',
  malabon: '2026-12-10',
  navotas: '2026-12-10',
  valenzuela: '2026-12-10',
}
