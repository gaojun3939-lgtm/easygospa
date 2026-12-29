import SIZES from './photoSizes.json'

// 同一张照片备了几档大小（scripts/make-photo-sizes.mjs），浏览器按格子大小和屏幕清晰度自己挑。
// cover(r) 回照片铺满格子时有多宽，r = 照片的宽比高（格子比照片瘦时，照片按高度铺，比格子宽）。没备小图的照片照旧用原图。
// 用的时候放在 src 前面：<img {...photoSet(src, cover)} src={src} />，不然苹果手机会先去下原图
export function photoSet(src, cover) {
  const photo = SIZES[src]
  if (!photo) return {}
  return { sizes: cover(photo.w / photo.h), srcSet: [...photo.widths.map((w) => `${photo.base}-${w}.webp ${w}w`), `${src} ${photo.w}w`].join(', ') }
}
// 打开就看得到的那几张图先下，排在网页程序前面；其余的滑到附近才下
export const photoLoad = (first) => (first ? { fetchPriority: 'high' } : { loading: 'lazy' })
export const COVER = {
  small: (r) => `${Math.round(56 * r)}px`, // 价目表小圆图
  tab: (r) => `(max-width: 767px) ${Math.round(132 * r)}px, 395px`, // 三个入口
  card: () => '384px', // 项目卡
  row: (r) => `(max-width: 767px) ${Math.round(54 * r)}px, 384px`, // 首页的项目：手机上是一行一个小图
  join: () => '(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 48px), 712px', // 首页招技师
  gallery: () => '(max-width: 413px) 385px, 436px', // 图集
}
