// 客人广告页（/book）的样式：打包前算好，直接写进网页里（12-25 老板「接着做」，广告页要更快出来）。
//
// 为什么：信号差的手机上，样式原来是三份单独的文件（55 KB），要跟字体、十几个程序抢着下，第 2～4 秒才到，没到之前整页空白。
// 怎么做：把这一页原来用的五份样式按原来的先后接在一起，去掉这一页用不到的，压小，存成 src/customer-lp/bookCss.generated.ts，
//        (book)/[locale]/layout.tsx 把它写进网页开头。源文件一个字不动，改样式照旧改源文件。
// 什么时候跑：npm run build、npm run dev 会先跑它；生成的文件不提交（.gitignore）。
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import postcss from 'postcss'
import tailwind from '@tailwindcss/postcss'
import { transform } from 'lightningcss'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (f) => readFileSync(join(ROOT, f), 'utf8')
const OUT = 'src/customer-lp/bookCss.generated.ts'
const LAYOUT = 'src/app/(book)/[locale]/layout.tsx'

// 一、先后不能换：跟原来网页里的先后一样，后面的压过前面的
const globals = read('src/app/globals.css')
const TW = '@import "tailwindcss";'
if (!globals.includes(TW)) throw new Error(`globals.css 里找不到 ${TW}，这个脚本要跟着改`)
const input = [
  globals.replace(TW, '@import "tailwindcss" source(none);\n@source "../customer-lp";\n@source "./(book)";'), // 只给这一页用到的 Tailwind 名字
  read('src/app/site.css'),
  read('src/fonts/book.css'),
  read('src/customer-lp/lp.css'),
].join('\n')
const { css: built } = await postcss([tailwind({ base: ROOT, optimize: false })]).process(input, { from: join(ROOT, 'src/app/globals.css') })
const root = postcss.parse(read('src/fonts/site.module.css') + '\n' + built)

// 二、这一页的代码里出现过的字：样式名不在里面、也不是拼出来的，就用不到
const files = (dir) => readdirSync(join(ROOT, dir), { withFileTypes: true, recursive: true }).filter((e) => e.isFile() && /\.(tsx?|jsx?|json)$/.test(e.name) && e.name !== 'bookCss.generated.ts').map((e) => readFileSync(join(e.parentPath, e.name), 'utf8'))
const source = [...files('src/customer-lp'), read(LAYOUT)].join('\n')
const words = new Set(source.match(/[A-Za-z_][\w-]*/g))
const prefixes = [...new Set([...source.matchAll(/(?<![\w-])([A-Za-z_][\w-]*)(?=\$\{)|(?<![\w-])([A-Za-z_][\w-]*-)(?=['"`]\s*\+)/g)].map((m) => m[1] || m[2]))] // 像 bk5-ph-${n}、n${几张}
const used = (name) => words.has(name) || prefixes.some((p) => name.startsWith(p))
// Tailwind 的名字里有冒号、斜杠、方括号，前面只扫过这一页，出来的都要留，只管普通名字
const classesOf = (sel) => [...sel.replace(/:not\((?:[^()]|\([^()]*\))*\)/g, '').matchAll(/\.((?:\\.|[\w-])+)/g)].map((m) => m[1]).filter((c) => !c.includes('\\'))
const alive = (sel) => /:(is|where|has)\(/.test(sel) || classesOf(sel).every(used)

root.walkComments((c) => c.remove())
root.walkRules((rule) => {
  if (rule.parent?.type === 'atrule' && /keyframes$/.test(rule.parent.name)) return
  const keep = rule.selectors.filter(alive)
  if (!keep.length) rule.remove()
  else if (keep.length < rule.selectors.length) rule.selectors = keep
})
// 没人用的动作、这一页不出现的字体（Geist 两种只给官网别的页）
const text = () => root.toString().replace(/@keyframes\s+[\w-]+/g, '')
const rest = text() + source
root.walkAtRules(/keyframes$/, (a) => { if (!new RegExp(`(?<![\\w-])${a.params}(?![\\w-])`).test(rest)) a.remove() })
root.walkAtRules('font-face', (a) => { if (/font-family:\s*Geist/.test(a.toString())) a.remove() })
for (let again = true; again; ) { again = false; root.walkAtRules((a) => { if (/^(media|supports|layer|container)$/.test(a.name) && a.nodes && !a.nodes.length) { a.remove(); again = true } }) }

// 三、招牌旁边和页脚的莲花直接写进来，跟字一起出现（12-26 老板「提前」）：单独下要排在字体、大图、程序后面，第 3～4 秒才到。
// 用的是定稿莲花 public/images/lpc1218/lotus-mark.png 缩一半的那份（页面上最宽 48 像素，够清楚）；换莲花时两份一起换。
const LOTUS = 'url(/images/lpc1218/lotus-mark.png)'
const lotus = `url(data:image/png;base64,${readFileSync(join(ROOT, 'src/customer-lp/lotus-mark-256.png')).toString('base64')})`
let lotusDone = 0
root.walkRules('.lotus', (rule) => {
  if (!rule.toString().includes(LOTUS)) return
  rule.walkDecls(/mask$/, (d) => { d.value = d.value.replace(LOTUS, 'var(--lotus)'); lotusDone++ })
  rule.prepend({ prop: '--lotus', value: lotus }) // 只写一遍，两种写法共用
})
if (!lotusDone) throw new Error('lp.css 里 .lotus 的写法变了，莲花没写进去，这个脚本要跟着改')

// 四、压小，写法照顾的旧手机跟 Next 打包一样（next/dist/shared/lib/modern-browserslist-target.js）
const v = (major) => major << 16
const { code } = transform({ filename: 'book.css', code: Buffer.from(root.toString()), minify: true, targets: { chrome: v(64), edge: v(79), firefox: v(67), opera: v(51), safari: v(12), ios_saf: v(12) } })
const css = code.toString()
if (/<\/style/i.test(css)) throw new Error('样式里有 </style，写进网页会断开')
if (css.length < 30000 || !css.includes('.bk5-')) throw new Error(`算出来的样式不对（${css.length} 字）`)
writeFileSync(join(ROOT, OUT), `// 由 scripts/build-book-css.mjs 生成，别手改\nexport const BOOK_CSS = ${JSON.stringify(css)}\n`)
console.log(`广告页样式：${Math.round(input.length / 1024)} KB → ${Math.round(css.length / 1024)} KB`)
