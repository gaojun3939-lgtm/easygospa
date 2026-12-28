// 每一页的字最近哪天改过，写进给搜索引擎看的清单（/sitemap.xml），它才知道该回来重读哪几页。
// 打包时自动比：哪页的文字文件（七种语言任一种）变了，日期就换成今天（菲律宾时间），改完的 src/lib/pageDates.json 要跟着提交。
// 只看字，不看图片大小、样式这些；服务器上打包只读不写。
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
const FILE = new URL('../src/lib/pageDates.json', import.meta.url)
const LANGS = ['en', 'zh-Hans', 'zh-Hant', 'ja', 'ko', 'vi', 'th']
// 页 → 用到的文字文件；「meta.x」= meta.json 里那一段（网页标题和简介）
const USES = {
  '/': ['home', 'beauty', 'meta.site'], '/services': ['services', 'serviceInfo', 'serviceNames', 'beauty', 'meta.services'], '/pricing': ['pricing', 'serviceNames', 'beauty', 'meta.pricing'],
  '/stores': ['stores'], '/gallery': ['gallery'], '/team': ['team'], '/coverage': ['coverage', 'meta.coverage'], '/contact': ['contact', 'meta.contact'], '/sitemap': ['sitemapPage', 'meta.sitemap'],
  '/terms-of-service': ['terms'], '/privacy-policy': ['privacy'],
}
const read = (lang, name) => { const [file, part] = name.split('.'), json = JSON.parse(readFileSync(new URL(`../src/messages/${lang}/${file}.json`, import.meta.url), 'utf8')); return JSON.stringify(part ? json[part] : json) }
const today = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10)
const dates = JSON.parse(readFileSync(FILE, 'utf8')), changed = []
for (const [page, names] of Object.entries(USES)) {
  const hash = createHash('sha1').update(names.flatMap((n) => LANGS.map((l) => read(l, n))).join('\n')).digest('hex').slice(0, 12)
  if (dates[page]?.hash === hash) continue
  dates[page] = { date: dates[page]?.hash ? today : dates[page]?.date ?? today, hash }; changed.push(page)
}
if (changed.length && process.env.VERCEL) console.warn('网页清单的日期没跟着提交（不影响打开）：', changed.join(' '))
else if (changed.length) { writeFileSync(FILE, JSON.stringify(dates, null, 1) + '\n'); console.log('网页清单日期已更新：', changed.join(' ')) }
