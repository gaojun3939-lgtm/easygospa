import { preload } from 'react-dom'

// 官网的字体存在自己的 public/fonts 里（12-25 老板「做」）：以前每次更新都现去谷歌取，谷歌偶尔换一种写法，整次更新就失败。
// 文件名带内容的指纹，换了字体名字就会变，所以让浏览器一直存着（next.config.ts）。授权书在 public/fonts/licenses。
// 下面是要提前加载的那几个，跟以前谷歌那套提前加载的一样；别的等页面用到那些字才下载。

/** 全站每一页 */
export const SITE_FONTS = [
  'playfair-display-4d6a561685.woff2',
  'playfair-display-c68530044e.woff2',
  'playfair-display-5628567856.woff2',
  'playfair-display-5d91eb5d52.woff2',
  'inter-aa031584c2.woff2',
  'inter-67278d9f80.woff2',
  'inter-b7d69bafd0.woff2',
  'geist-9b6f5ff45b.woff2',
  'geist-mono-5f3d6ad60f.woff2',
]

/** 首页首屏大标题 */
export const HOME_FONTS = [
  'newsreader-47ca1e1652.woff2',
  'newsreader-e051076693.woff2',
  'newsreader-2836743090.woff2',
]

/** 客人广告页 */
export const BOOK_FONTS = [
  'playfair-display-35a2bab58d.woff2',
  'playfair-display-8fa67d5f0a.woff2',
  'newsreader-a61f9c4ae3.woff2',
  'newsreader-fe52554ab1.woff2',
  'newsreader-2a69ec1c0f.woff2',
]

export function preloadFonts(files: string[]) {
  for (const f of files) preload(`/fonts/${f}`, { as: 'font', type: 'font/woff2', crossOrigin: '' })
}
