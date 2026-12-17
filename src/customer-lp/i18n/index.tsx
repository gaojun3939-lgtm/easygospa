// 按语言拿字典，和几个「英文用现成的、别的语言用字典」的取字办法
import type { Service } from '@/customer-lp/lib/appData'
import type { Area } from '@/customer-lp/lib/areas'
import { FALLBACK_COPY, SERVICE_COPY } from '@/customer-lp/lib/serviceCopy'
import { serviceStill } from '@/customer-lp/lib/stills'
import type { Lang } from './core'
import en, { type AreaWords, type Dict, type ServiceCopyWords, type ServiceWords } from './en'
import ja from './ja'
import ko from './ko'
import th from './th'
import tl from './tl'
import vi from './vi'
import zh from './zh'
import zhTW from './zhTW'

const DICTS: Record<Lang, Dict> = { en, zh, 'zh-tw': zhTW, ko, ja, vi, th, tl }

/** 不认识的语言回落英文（那种网址布局已经回 404，这里只防页面先渲染时出错） */
export const getT = (lang: Lang): Dict => DICTS[lang] ?? en

/** 区名、简称、介绍、网页标题：英文用 lib/areas.ts，别的语言必须在字典里写全，缺了打包直接失败 */
export function areaWords(lang: Lang, a: Area): AreaWords {
  if (lang === 'en') return { name: a.name, short: a.short, intro: a.intro, keyword: a.keyword }
  const w = DICTS[lang].areas[a.slug]
  if (!w) throw new Error(`字典缺区：${lang} ${a.slug}`)
  return w
}

/** 项目名和介绍：英文用 App 库，别的语言用字典（照 App 里的翻译）；App 新加了项目还没翻，先用英文 */
export function serviceWords(lang: Lang, s: Service): ServiceWords {
  if (lang !== 'en') {
    const w = DICTS[lang].services[s.id]
    if (w) return w
  }
  return { name: s.name, short: s.name.replace(/ Massage$/, ''), description: s.description }
}

/** 项目页的说明（什么感觉 / 适合谁 / 要准备什么）和配图 */
export function serviceCopyWords(lang: Lang, id: string): ServiceCopyWords & { photo: string } {
  const photo = serviceStill(id)
  if (lang === 'en') return { ...(SERVICE_COPY[id] ?? FALLBACK_COPY), photo }
  const t = DICTS[lang]
  const w = t.serviceCopy[id] ?? t.serviceCopyFallback
  if (!w) throw new Error(`字典缺项目说明：${lang} ${id}`)
  return { ...w, photo }
}

/** 中文、日文标题按词分块：块内不断行，块和块之间才能换行，免得「マカティの出 / 張マッサージ」这样从词中间断开。
 *  日文的助词（の、を、に…这类全是平假名的小段）和标点粘到前一块；中文的标点和「的了吗呢吧」粘到前一块 */
function phrases(text: string, lang: Lang): React.ReactNode[] {
  const seg = new Intl.Segmenter(lang === 'zh' ? 'zh-Hans' : lang === 'zh-tw' ? 'zh-Hant' : 'ja', { granularity: 'word' })
  const glue = lang === 'ja' ? /^[\p{Script=Hiragana}ー\p{P}\s]+$/u : /^([\p{P}\s]+|[的了吗呢吧着过嗎著過])$/u
  const out: string[] = []
  let prevSingle = false
  let prefix = ''
  for (const { segment: raw } of seg.segment(text)) {
    // 日文敬语前缀「ご」「お」跟后面的词连成一块（「ご予約」不拆成「ご / 予約」）
    if (lang === 'ja' && (raw === 'ご' || raw === 'お')) {
      prefix += raw
      continue
    }
    const segment = prefix + raw
    prefix = ''
    const last = out[out.length - 1]
    // 中文分词分不出的地名会拆成单字（马|卡|蒂），连着的单字并成一块；日文片假名词被拆开（デ|ィ|ー|プ）的也并回去
    const single = (lang === 'zh' || lang === 'zh-tw') && /^\p{Script=Han}$/u.test(segment)
    const kana = lang === 'ja' && last !== undefined && /[\p{Script=Katakana}ー]$/u.test(last) && /^[\p{Script=Katakana}ー]/u.test(segment)
    // 日文前一块只有一个汉字（安｜心して、全｜メニュー、夜｜遅く）就跟这一块并起来
    const kanji1 = lang === 'ja' && last !== undefined && /^\p{Script=Han}$/u.test(last)
    if (last !== undefined && (glue.test(segment) || kana || kanji1 || (single && prevSingle))) out[out.length - 1] += segment
    else out.push(segment)
    prevSingle = single
  }
  if (prefix) out.push(prefix)
  return out.map((w, i) => (
    <span key={i} className="w">
      {numify(w)}
    </span>
  ))
}

/** 标题字体 Playfair 的数字是老式写法（0 像小写 o、4 和 7 往下掉），标题里的数字和 ₱ 包成 .eg-n 用正文字体（跟 easygospa.com 一样） */
const NUM = /(₱?\d[\d,.:/]*)/g
export function numify(text: string): React.ReactNode {
  if (!/\d/.test(text)) return text
  return text.split(NUM).map((p, i) =>
    i % 2 ? (
      <span key={i} className="eg-n">
        {p}
      </span>
    ) : (
      p
    ),
  )
}

/** 标题文字：「Not your *usual* spa trip」→ 星号里的字包成 <em>（显示成橄榄绿，照 easygospa.com 标题第二行的绿色）；
 *  中文、日文再按词分块（见 phrases）；数字换成正文字体（见 numify） */
export function rich(s: string, lang: Lang = 'en'): React.ReactNode {
  const wrap = (t: string) => (lang === 'zh' || lang === 'zh-tw' || lang === 'ja' ? phrases(t, lang) : numify(t))
  if (!s.includes('*')) return wrap(s)
  const out: React.ReactNode[] = []
  s.split('*').forEach((p, i) => {
    if (i % 2 === 1) out.push(<em key={i}>{wrap(p)}</em>)
    else if (p) out.push(<span key={i}>{wrap(p)}</span>)
  })
  return out
}
