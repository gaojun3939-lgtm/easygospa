import Link from 'next/link'
import { getT, rich, serviceWords } from '@/customer-lp/i18n'
import { type Lang, lp } from '@/customer-lp/i18n/core'
import type { Service } from '@/customer-lp/lib/appData'
import type { Faq } from '@/customer-lp/lib/faq'
import { peso } from '@/customer-lp/lib/format'
import BandWatch from '@/customer-lp/components/site/BandWatch'
import BrandMark from '@/customer-lp/components/site/BrandMark'

// 子页面共用的几块（都是服务器组件，没有交互）。样式沿用首页那套类名，再加 globals.css 里「子页面」那段。

/** items 里的 path 要已经带好语言前缀 */
export function Breadcrumbs({ items, lang = 'en' }: { items: { name: string; path: string }[]; lang?: Lang }) {
  return (
    <nav className="crumbs" aria-label={getT(lang).blocks.crumbAria}>
      <Link href={lp(lang, '/')}>EasyGoSpa</Link>
      {items.map((it, i) => (
        <span key={it.path}>
          <span aria-hidden="true"> / </span>
          {i === items.length - 1 ? <span aria-current="page">{it.name}</span> : <Link href={it.path}>{it.name}</Link>}
        </span>
      ))}
    </nav>
  )
}

export function PageHero({
  eyebrow,
  kicker,
  title,
  lead,
  children,
  aside,
  crumbs,
  image = '/images/lpc1218/still/band-living.webp',
  lang = 'en',
}: {
  lang?: Lang
  eyebrow?: string
  /** 换掉标题上面那个小胶囊的一行（招技师页的「正在招募」），给了就不画小胶囊 */
  kicker?: React.ReactNode
  title: React.ReactNode
  lead: React.ReactNode
  children?: React.ReactNode
  /** 标题下面另放的东西（区页的小地图） */
  aside?: React.ReactNode
  /** 给空数组就不画路径（客人广告页 /book：一页只让人下载，不放去别处的链接） */
  crumbs: { name: string; path: string }[]
  /** 顶上那条深色图用哪张静物图 */
  image?: string
}) {
  // 照 easygospa.com 内页（模版 serinity 的 PageShell）：顶上一条压暗的静物图垫在顶栏下面，
  // 下面米色渐变底上居中放：路径、小胶囊、大标题、一段话，再下面是这一页自己的按钮 / 小地图
  return (
    <section className="eg-page-hero">
      <div className="eg-band" style={{ backgroundImage: `url(${image})` }} aria-hidden="true">
        <BandWatch />
      </div>
      <div className="wrap eg-page-head">
        {crumbs.length ? <Breadcrumbs items={crumbs} lang={lang} /> : null}
        {kicker ??
          (eyebrow ? (
            <div className="eg-pill-sm">
              <BrandMark size={26} />
              <span>{eyebrow}</span>
            </div>
          ) : null)}
        <h1 className="eg-h1">{title}</h1>
        <p className="lead">{lead}</p>
        {children ? <div className="eg-page-hero-cta">{children}</div> : null}
        {aside ? <div className="eg-page-hero-aside">{aside}</div> : null}
      </div>
    </section>
  )
}

// plus：大字后面另起一行的小一号字（招技师页第一格「₱600 / + travel allowance」，12-17 不再写合起来的 ₱650）
export function Facts({ items, lang = 'en' }: { items: { big: string; plus?: string; small: string }[]; lang?: Lang }) {
  return (
    <section className="facts" aria-label={getT(lang).blocks.glanceAria}>
      <ul className="wrap">
        {items.map((f) => (
          <li key={f.big} data-reveal>
            <strong>
              {f.big}
              {f.plus ? <small>{f.plus}</small> : null}
            </strong>
            <span>{f.small}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function FaqList({ faqs, openFirst = true }: { faqs: Faq[]; openFirst?: boolean }) {
  return (
    <div className="faq">
      {faqs.map((f, i) => (
        <details key={f.id} open={openFirst && i === 0} data-reveal>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  )
}

export function Chips({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <nav className="chips" aria-label={title}>
      <h2>{title}</h2>
      <ul>
        {items.map((it) => (
          <li key={it.href}>
            <Link href={it.href}>{it.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** 全部项目 × 时长的价目表；数字全部来自 App */
export function PriceTable({ services, highlight, lang = 'en' }: { services: Service[]; highlight?: string; lang?: Lang }) {
  const t = getT(lang)
  const minutes = Array.from(new Set(services.flatMap((s) => s.prices.map((p) => p.minutes)))).sort((a, b) => a - b)
  return (
    <table className="price-table" data-reveal>
      <thead>
        <tr>
          <th scope="col">{t.blocks.massage}</th>
          {minutes.map((m) => (
            <th key={m} scope="col">
              {t.min(m)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {services.map((s) => (
          <tr key={s.id} data-on={s.id === highlight ? '1' : '0'}>
            <th scope="row">{serviceWords(lang, s).name}</th>
            {minutes.map((m) => {
              const p = s.prices.find((x) => x.minutes === m)
              return (
                <td key={m} data-label={t.min(m)}>
                  {p ? peso(p.price) : '—'}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="timeline">
      {items.map((s, i) => (
        <li key={s.title} data-reveal>
          <span className="step-no">{i + 1}</span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function SectionHead({ title, text, center = false, lang = 'en' }: { title: React.ReactNode; text?: string; center?: boolean; lang?: Lang }) {
  return (
    <div className={`sec-head${center ? ' center' : ''}`} data-reveal>
      <h2 className="h2">{typeof title === 'string' ? rich(title, lang) : title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  )
}
