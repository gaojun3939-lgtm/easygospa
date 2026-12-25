// 首页的样式：打包前算好，直接写进网页里（12-26 老板「首页接着做」，首页要更快出来；广告页是 build-book-css.mjs，同一个道理）。
//
// 为什么：信号差的手机上，样式文件排在字体、封面图后面，第 3 秒多才到，没到之前整页空白。写进网页就跟字一起到。
// 怎么做：全站样式整份（一条不删，免得漏了菜单、弹窗用的）压小，存成 src/components/site/home/homeCss.generated.ts，
//        HomeCss.jsx 把它写进首页开头。别的页照旧用单独的样式文件（app/[locale]/(inner)/layout.tsx）。改样式照旧改源文件。
//        大标题的字体：英文、越南文下整份 Newsreader；中日韩泰用切好的那几个字（src/fonts/hero-title.json，cut-hero-title.py 切的）。
// 什么时候跑：npm run build、npm run dev 会先跑它；生成的文件不提交（.gitignore）。
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import postcss from 'postcss'
import tailwind from '@tailwindcss/postcss'
import { transform } from 'lightningcss'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (f) => readFileSync(join(ROOT, f), 'utf8')
const OUT = 'src/components/site/home/homeCss.generated.ts'
const v = (major) => major << 16
// 写法照顾的旧手机跟 Next 打包一样（next/dist/shared/lib/modern-browserslist-target.js）
const small = (css) => transform({ filename: 'home.css', code: Buffer.from(css), minify: true, targets: { chrome: v(64), edge: v(79), firefox: v(67), opera: v(51), safari: v(12), ios_saf: v(12) } }).code.toString()

// 一、全站样式。先后不能换：跟 (inner)/layout.tsx 里 import 的先后一样，后面的压过前面的
const built = await postcss([tailwind({ base: ROOT, optimize: { minify: true } })]).process(read('src/app/globals.css'), { from: join(ROOT, 'src/app/globals.css') })
const heroLatin = read('src/fonts/hero-latin.css')
const latinFaces = heroLatin.match(/@font-face\{[^}]*\}/g)
const heroNames = heroLatin.replace(/@font-face\{[^}]*\}/g, '') // .eg-hero-fonts 那几个名字：跟着字体走，不放进整份样式——从别的页点回首页时整份样式是不带的
const css = small([read('src/fonts/site.css'), built.css, read('src/app/site.css')].join('\n'))
if (/<\/style/i.test(css)) throw new Error('样式里有 </style，写进网页会断开')
for (const must of ['.eg-hero-title', '.eg-footer-bottom', '--font-ga-serif']) if (!css.includes(must)) throw new Error(`算出来的首页样式里没有 ${must}`)

// 二、大标题的字体，每种语言一份
const LISTS = { 'zh-Hans': 'sc', 'zh-Hant': 'tc', ja: 'jp', ko: 'kr', th: 'th' }
const fontFiles = readdirSync(join(ROOT, 'public/fonts'))
const cut = JSON.parse(read('src/fonts/hero-title.json'))
const isFallback = (f) => /font-family:[^;]*Fallback/.test(f)
const faces = {}, cutOk = []
for (const locale of readdirSync(join(ROOT, 'src/messages'))) {
  const short = LISTS[locale]
  if (!short) { faces[locale] = small([...latinFaces, heroNames].join('\n')); continue }
  const { title1, title2 } = JSON.parse(read(`src/messages/${locale}/home.json`)).hero
  const list = read(`public/fonts/${fontFiles.find((f) => f.startsWith(`hero-${short}-`))}`).match(/@font-face\{[^}]*\}/g)
  if ([...title1 + title2].every((c) => cut[locale]?.chars.includes(c))) {
    cutOk.push(locale)
    const mine = cut[locale].faces.map((f) => `@font-face{font-family:${f.family};font-style:normal;font-weight:400;font-display:swap;src:url(data:font/woff2;base64,${f.woff2}) format("woff2");unicode-range:${f.range}}`)
    faces[locale] = small([...mine, ...latinFaces.filter(isFallback), ...list.filter(isFallback), heroNames].join('\n'))
  } else { // 大标题的字改了、还没重切：退回去下整块的字体文件，只留用得到的那几条
    console.warn(`⚠ ${locale} 大标题的字跟 src/fonts/hero-title.json 对不上，先下整块字体；要更快就跑一遍 scripts/cut-hero-title.py`)
    const hit = (f) => isFallback(f) || f.match(/unicode-range:([^;}]+)/)[1].split(',').some((r) => { const [a, b] = r.trim().slice(2).split('-'); const lo = parseInt(a.replaceAll('?', '0'), 16), hi = parseInt((b || a).replaceAll('?', 'F'), 16); return [...title1 + title2].some((c) => c.codePointAt(0) >= lo && c.codePointAt(0) <= hi) })
    faces[locale] = small([...latinFaces, ...list.filter(hit), heroNames].join('\n'))
  }
}
for (const [k, f] of Object.entries(faces)) if (!f.includes('.eg-hero-fonts')) throw new Error(`${k} 大标题字体里没有 .eg-hero-fonts`)

// 三、招牌旁边的莲花（12-26 老板「提前」，跟广告页同一份小图）：每一页的外框都带，跟字一起出来。换莲花时跟 public/brand/lotus-mark.png 一起换
const lotus = `:root{--eg-lotus:url(data:image/png;base64,${readFileSync(join(ROOT, 'src/customer-lp/lotus-mark-256.png')).toString('base64')})}`

writeFileSync(join(ROOT, OUT), `// 由 scripts/build-home-css.mjs 生成，别手改\nexport const HOME_CSS = ${JSON.stringify(css)}\nexport const HERO_FACES: Record<string, string> = ${JSON.stringify(faces)}\n/** 大标题用切好的字、不用另外下字体的语言 */\nexport const HERO_CUT: string[] = ${JSON.stringify(cutOk)}\nexport const LOTUS_CSS = ${JSON.stringify(lotus)}\n`)
console.log(`首页样式：${Math.round(css.length / 1024)} KB；大标题字体：${Object.entries(faces).map(([k, f]) => `${k} ${Math.round(f.length / 1024)} KB`).join('、')}`)
