import { preload } from 'react-dom'

// 官网的字体存在自己的 public/fonts 里（12-25 老板「做」）：以前每次更新都现去谷歌取，谷歌偶尔换一种写法，整次更新就失败。
// 文件名带内容的指纹，换了字体名字就会变，所以让浏览器一直存着（next.config.ts）。授权书在 public/fonts/licenses。
// 下面是要提前加载的那几个，只放一打开就要用的；别的等页面用到那些字才下载。
// 12-25 拿掉了斜体（只有首页靠下「Good to Know」那个标题用，到时自己会下）和 Geist（页面上没用到），每页少下 110 多 KB。

// 12-25 晚：「₱」原来要为它下整份「拉丁扩展」（Inter 那份 82 KB），现在单独切出来写在样式里（site.module.css、book.css 里 data: 那几段，工具 cut-peso.md）。
// 所以越南文以外的语言只提前下拉丁那份；越南文的带调字母在另外两份里，照旧一起提前下。

const byLang = (latin: string[], vietnamese: string[]) => (locale: string) => (locale === 'vi' ? [...latin, ...vietnamese] : latin)

/** 全站每一页 */
export const siteFonts = byLang(
  ['playfair-display-5d91eb5d52.woff2', 'inter-b7d69bafd0.woff2'],
  ['playfair-display-5628567856.woff2', 'inter-aa031584c2.woff2', 'inter-67278d9f80.woff2'],
)

/** 首页首屏大标题 */
export const homeFonts = byLang(['newsreader-2836743090.woff2'], ['newsreader-47ca1e1652.woff2', 'newsreader-e051076693.woff2'])

/** 客人广告页 */
export const bookFonts = byLang(
  ['newsreader-2a69ec1c0f.woff2'],
  ['playfair-display-8fa67d5f0a.woff2', 'newsreader-a61f9c4ae3.woff2', 'newsreader-fe52554ab1.woff2'],
)

/** 首页首屏大标题：中日韩泰各自的字体清单，只带当前语言那一份（英文、越南文用 Newsreader，不用带） */
export const HERO_CSS: Record<string, string> = {
  'zh-Hans': '/fonts/hero-sc-d20b4534ed.css',
  'zh-Hant': '/fonts/hero-tc-600ea755a9.css',
  'ja': '/fonts/hero-jp-c50f007f81.css',
  'ko': '/fonts/hero-kr-de7a97a8c5.css',
  'th': '/fonts/hero-th-6b9ce7f4c0.css',
}

export function preloadFonts(files: string[]) {
  for (const f of files) preload(`/fonts/${f}`, { as: 'font', type: 'font/woff2', crossOrigin: '' })
}
