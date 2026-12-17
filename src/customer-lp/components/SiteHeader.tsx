import type { ReactNode } from 'react'
import Link from 'next/link'
import { Globe } from 'lucide-react'
import LangMenu from '@/customer-lp/components/LangMenu'
import MobileMenu from '@/customer-lp/components/site/MobileMenu'
import { getT } from '@/customer-lp/i18n'
import { HREFLANG, LANGS, LANG_NAME, type Lang, lp } from '@/customer-lp/i18n/core'
import { AREAS_INDEX, SERVICES_INDEX } from '@/customer-lp/lib/paths'

// 全站顶栏（11-15 照 easygospa.com 的模版顶栏：莲花 + 两行名字、菜单、语言、橄榄绿「下载 App」）。
// 首页首屏短片、内页顶上那条深色图上：顶栏透明白字；往下滑过了就变成米色毛玻璃（html[data-hero] 那套样式）。
// solid = 这一页顶上没有深色图，顶栏一直是实底。
// 手机上（窄于 1100）栏目收进右上角三条横线的菜单（MobileMenu），跟 .com 一样。
// path：这一页的英文网址（/prices），给语言切换用；只有部分语言的页（招技师）不传，就不显示切换。
// langSwitch：只有两种语言的页（招技师 /join ↔ /tl/join）在顶栏放一个换语言的小按钮（12-17 招技师页第三轮从第一屏挪上来）；
// 手机上顶栏放不下三样，这时收起「下载 App」小按钮（屏幕下面那条一直有「下载 App」，第一屏也有两个商店按钮）
// bare：客人广告页 /book（12-17 老板「就跟招聘技师一样」，一页只让人下载）：只留莲花 + 名字（不能点）和换语言小按钮，
// 不放菜单、不放「下载 App」小按钮（第一屏有两个商店按钮，往下滑屏幕底下有固定的下载按钮）
// langPick：客人广告页 /book 右上角的八种语言菜单（12-18，BookLangMenu），放在换语言小按钮那个位置；别的页不传
export default function SiteHeader({
  solid = false,
  lang = 'en',
  path,
  langSwitch,
  bare = false,
  langPick,
}: {
  solid?: boolean
  lang?: Lang
  path?: string
  langSwitch?: { href: string; label: string; title: string; lang: string }
  bare?: boolean
  langPick?: ReactNode
}) {
  const t = getT(lang).header
  // 招技师：只有英文、他加禄语有这一项（技师是菲律宾人，招技师页只有这两版），别的语言 recruit 是 null 不放
  const r = getT(lang).recruit
  const home = path === '/'
  const links = [
    { href: home ? '#massage' : lp(lang, SERVICES_INDEX), label: t.services },
    { href: lp(lang, '/prices'), label: t.prices },
    { href: home ? '#how' : lp(lang, '/#how'), label: t.how },
    { href: home ? '#areas' : lp(lang, AREAS_INDEX), label: t.areas },
    { href: lp(lang, '/faq'), label: t.faq },
    ...(r ? [{ href: r.path, label: r.navLabel }] : []),
  ]
  // 菜单字加起来太长（他加禄语加了「Mag-apply bilang therapist」）：1100–1279 宽也收进右上角菜单，免得「下载 App」被挤出屏幕
  const navLong = links.reduce((n, l) => n + l.label.length, 0) > 64
  // 手机菜单里的语言：只有这一页有各语言版本（传了 path）才放
  const langs = path ? LANGS.map((l) => ({ code: HREFLANG[l], href: lp(l, path), label: LANG_NAME[l], current: l === lang })) : []
  return (
    <header className="header" data-solid={solid ? '1' : '0'} data-navlong={navLong ? '1' : undefined} data-switch={langSwitch || langPick ? '1' : undefined} data-bare={bare ? '1' : undefined}>
      <div className="wrap">
        {bare ? (
          <span className="brand">
            <span className="lotus" aria-hidden="true" />
            <span className="brand-text">
              <span className="brand-name">EasyGoSpa</span>
              <span className="brand-tag">{t.tagline}</span>
            </span>
          </span>
        ) : (
          <Link className="brand" href={lp(lang, '/')} aria-label={t.homeAria}>
            <span className="lotus" aria-hidden="true" />
            <span className="brand-text">
              <span className="brand-name">EasyGoSpa</span>
              <span className="brand-tag">{t.tagline}</span>
            </span>
          </Link>
        )}
        {bare ? null : (
          <nav className="site-nav" aria-label={t.navAria}>
            {links.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
        )}
        {path && !bare ? <LangMenu lang={lang} path={path} label={t.langAria} /> : null}
        {langSwitch ? (
          <Link className="lang-pill" href={langSwitch.href} hrefLang={langSwitch.lang} lang={langSwitch.lang} title={langSwitch.title} aria-label={langSwitch.title}>
            <Globe size={16} strokeWidth={1.8} aria-hidden="true" />
            <span>{langSwitch.label}</span>
          </Link>
        ) : null}
        {langPick}
        {bare ? null : (
          <>
            <a className="get-pill" href="#get">
              {t.getApp}
            </a>
            <MobileMenu links={links} langs={langs} langLabel={t.langAria} getApp={t.getApp} openLabel={t.openMenu} closeLabel={t.closeMenu} />
          </>
        )}
      </div>
    </header>
  )
}
