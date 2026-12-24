import latin from '@/fonts/hero-latin.module.css'
import sc from '@/fonts/hero-sc.module.css'
import tc from '@/fonts/hero-tc.module.css'
import jp from '@/fonts/hero-jp.module.css'
import kr from '@/fonts/hero-kr.module.css'
import th from '@/fonts/hero-th.module.css'

// 首屏大标题的字（11-11 老板拿 easygospa.ph 比：「字体 排列 你看看官网的」）：
// 英文、越南文跟 .ph 同一款细衬线 Newsreader 常规体；中文、日文、韩文、泰文配同一系列的宋体（思源宋体 / Noto Serif）。
// 中日韩泰的字体很大，按字切成很多小块，页面只下载标题里用到的那几块；不提前加载。
// 字体文件存在官网自己的 public/fonts（见 src/fonts/preload.ts）。
export const heroFontVars = [latin, sc, tc, jp, kr, th].map((f) => f.font).join(' ')
