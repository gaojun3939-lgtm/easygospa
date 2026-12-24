import hero from '@/fonts/hero-latin.module.css'

// 首屏大标题的字（11-11 老板拿 easygospa.ph 比：「字体 排列 你看看官网的」）：
// 英文、越南文跟 .ph 同一款细衬线 Newsreader 常规体；中文、日文、韩文、泰文配同一系列的宋体（思源宋体 / Noto Serif）。
// 中日韩泰的字体很大，按字切成很多小块，页面只下载标题里用到的那几块；不提前加载。
// 每种语言的字体清单单独一份，首页只带当前语言那一份（app/[locale]/page.tsx，名单在 src/fonts/preload.ts）。
export const heroFontVars = hero.font
