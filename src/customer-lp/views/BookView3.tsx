import Image from 'next/image'
import { BadgeCheck, CalendarX, GraduationCap, IdCard, Medal, ReceiptText, ShieldCheck, Star, UserRoundCheck } from 'lucide-react'
import AppPhone from '@/customer-lp/components/AppPhone'
import { ReferCalc, type ReferLabels } from '@/customer-lp/components/JoinCalcs'
import { Chips, FaqList, SectionHead } from '@/customer-lp/components/Blocks'
import BookLangMenu from '@/customer-lp/components/BookLangMenu'
import BookTabBar from '@/customer-lp/components/BookTabBar'
import GetApp from '@/customer-lp/components/GetApp'
import Motion from '@/customer-lp/components/Motion'
import SiteHeader from '@/customer-lp/components/SiteHeader'
import StoreBadges from '@/customer-lp/components/StoreBadges'
import { thisYear } from '@/lib/thisYear.mjs'
import { areaWords, getT, serviceCopyWords, serviceWords } from '@/customer-lp/i18n'
import { lp, type Lang } from '@/customer-lp/i18n/core'
import { getGrowthRules, getPricing, getServices, peso, type Pricing } from '@/customer-lp/lib/appData'
import { AREAS } from '@/customer-lp/lib/areas'
import { COMPANY, COMPANY_ADDRESS } from '@/customer-lp/lib/company'
import type { Faq } from '@/customer-lp/lib/faq'
import { serviceStill } from '@/customer-lp/lib/stills'
import { PH_SITE_URL, appHref } from '@/customer-lp/lib/site'

// 官网版（12-18 窗口 5 从 .ph 窗口 8 的 d7569cc 搬来，主窗口转老板「放在官网跟ph里面」）：字、图、顺序跟 .ph 一模一样，只改三样——
// ① 下载记号 lp-customer-com-<语言>（.ph 是 lp-customer-<语言>），走官网自己的 /app；② 右上角语言菜单跳官网的网址（/zh-hans/book……）；
// ③ 底部那排区名链到 easygospa.ph 的各区页（官网没有各区页）。图都放在 /images/lpc1218/ 新文件名下。
const bookVia = (lang: string) => `lp-customer-com-${lang}`

// 客人广告页第七版（八种语言共用这个样子；简体 /zh/book 是母版）。老板说「推」之前只在测试分支 join-zh-check、只上测试网址；noindex。
// 第三版（12-17 晚）：颜色照招技师页 /join，截图换简体中文 App 真画面不打码。
// 第四版（12-17 深夜）：第一屏三部手机叠放；加怎么挑技师、还能做什么、推荐有奖。
// 第五版（12-17 深夜，老板「照这个方向」「如何打动客户 才是真的」「要讲一个故事」）：照大厂（Zeel、Blys、Urban Company）的路子
//   先打动（第一屏真实上门按摩大图 + 一句放松的话，不放手机）→ 再打消顾虑（你担心的 5 问 5 答）→ 再讲一晚上怎么约（今晚 9 点，9 步，
//   每步一张真截图，截图状态栏时间就是故事时间）。旧的四步、怎么挑技师、还能做什么、每一单保证都并进去了，别再加回来。
// 全页不用「她」指技师（有男技师）。不写优惠、折扣、促销、假评价、评分人数；不写车费规则（还没定，确认页截图上本来就有的照原样）。
// 旧 partner.png 露着测试号邀请码，已删；推荐那块用 story-partner.png（邀请链接那行主窗口已盖掉）。
// 第六版（12-18 老板「改」）：去掉「你担心的」5 张卡（「这个 去掉 什么玩意 乱七八糟的」）；「今晚 9 点」故事改成「如何预约」五步功能介绍（不写时间）；
//   推荐那块照正式站招技师页 /join 的样子重做（深橄榄整块、金边算账卡、推荐计算器、七步示例截图、规则小字）。
// 这页只让人下载：顶栏不放菜单，底栏三个小格只在本页里跳；底部一排各区链接照 /join。
// 12-18 老板「这个要做 我们的7种语言懂吗？」：这个样子各语言共用，字在 views/book3/（简体 zh.ts 是母版）；
//   12-18 又定：右上角改成八种语言的菜单（BookLangMenu）；「客人跟技师不一样」——简体客人页跟别的语言一样是正式语言页。
//   老板在窗口 8 亲口说「推」之前只在测试部署（NEXT_PUBLIC_JOIN_ZH_CHECK=1）用，正式站的 /book、/tl/book 还是第二版 BookView，一个字不动。

export type Vars = { from: string; minutes: number; travelLine: string; nightWindow: string; nightFee: string; maxKm: number; areaList: string; goldRate: number | null }
type Item = { title: string; text: string }
type Shot = { name: string; alt: string }
/** 如何预约一步：标题 + 一两句 + 一到三张截图；stack = 三张叠放（前面一张大、后面两张小），不叠就一排 */
type HowStep = Item & { shots: Shot[]; stack?: boolean }
/** 推荐七步：标题 + 一句 + 一张示例截图（招技师中文页那七张） */
type ReferStep = Item & { src: string }
type Check5 = Item & { key: 'licensed' | 'id' | 'lessons' | 'credit' | 'badge' }
/** 第一屏下面的信任标签：正规、持证实名、明码标价、本人上门、真实评价 */
type Trust = Item & { key: 'legit' | 'licensed' | 'price' | 'person' | 'reviews' }
export type Book3Copy = {
  /** 截图用哪种语言的 App（中文页用简体中文 App 的截图） */
  shotLang: string
  badge: string
  title: string
  title2: string
  lead: string
  tap: string
  heroAlt: string
  trust: Trust[]
  howTitle: string
  howText: string
  how: HowStep[]
  priceTitle: string
  priceText: string
  /** 每个项目一句「有什么用 / 适合谁」（意思照官网项目说明） */
  svcUse: Record<string, string>
  checkTitle: string
  checks: Check5[]
  refer: {
    title: string
    text: string
    rest: string
    boxTitle: string
    /** 两张算账卡上面那行：「1 位好友，两年内约 100 次」；下面「100 × ₱100 = ₱10,000 归你」网页拼 */
    examples: string[]
    toYou: string
    noLimit: string
    calc: ReferLabels
    tryHint: string
    sample: string
    sampleNote: string
    steps: ReferStep[]
    rules: string[]
  }
  letterTitle: string
  letter: { body: string[]; sign: string }
  faqTitle: string
  faqs: Faq[]
  areasTitle: string
  getApp: string
  tabs: { how: string; promise: string; prices: string; getApp: string }
  /** 顶栏右边「下载 App」小按钮（12-18 老板「加」）：只在电脑、平板（宽 ≥ 768）出，手机上底下那条已经有 */
  headGet: string
}

const CHECK_ICONS = { licensed: BadgeCheck, id: IdCard, lessons: GraduationCap, credit: CalendarX, badge: Medal }
const TRUST_ICONS = { legit: ShieldCheck, licensed: BadgeCheck, price: ReceiptText, person: UserRoundCheck, reviews: Star }
// 推荐：对方注册起 2 年内每完成一单给 ₱100（跟招技师页 /join 同一个数，App 帮助中心 help.referral.perOrder）
const REFER_PER = 100
// 「写给第一次用的你」那封信先不显示（12-18 老板「以后再说」）；文字还在 book3/zh.ts
const SHOW_LETTER = false

function vars(lang: Lang, pricing: Pricing, from: number, minutes: number, goldRate: number | null): Vars {
  const t = getT(lang)
  return {
    from: peso(from),
    minutes,
    travelLine: t.travelLine(pricing.travelTiers),
    nightWindow: t.nightWindow(pricing.nightFrom, pricing.nightTo),
    nightFee: peso(pricing.nightFee),
    maxKm: pricing.travelTiers[pricing.travelTiers.length - 1].maxKm,
    areaList: t.areaList(AREAS.map((a) => areaWords(lang, a).name)),
    goldRate,
  }
}

export default async function BookView3({ lang, copy }: { lang: Lang; copy: (v: Vars) => Book3Copy }) {
  const [services, pricing, grow] = await Promise.all([getServices(), getPricing(), getGrowthRules()])
  // 「60 分钟 ₱1,000 起」：最短那档里最便宜的（跟官网同一个数，都从 App 库来）
  const minMinutes = Math.min(...services.flatMap((x) => x.prices.map((p) => p.minutes)))
  const from = Math.min(...services.flatMap((x) => x.prices.filter((p) => p.minutes === minMinutes).map((p) => p.price)))
  const t = copy(vars(lang, pricing, from, minMinutes, grow?.goldRate ?? null))
  const g = getT(lang)
  const siteLang = lang === 'en' ? undefined : lang
  const via = bookVia(lang)
  const go = appHref(via, lang)
  const s = t.shotLang
  // 中文、日文用全角冒号和顿号；别的语言用半角冒号加空格、逗号
  const cjk = lang === 'zh' || lang === 'zh-tw' || lang === 'ja'
  const colon = cjk ? '：' : ': '
  const listSep = lang === 'ja' || lang === 'zh' || lang === 'zh-tw' ? '、' : ', '

  return (
    <>
      {/* 这页顶上没有深色图：顶栏一直是实底深字（solid），第一屏自己让出顶栏的高度 */}
      {/* 顶栏右边：「下载 App」小按钮 + 选语言（12-18 老板看顶栏问「为什么这个地方没加 下载app？」→「加」，照 easygospa.ph b139eb4）。
          官网版跟底下那条（如何预约 / 保障 / 价格 / 下载 App）同一个断点：宽 ≥ 768 底下那条不出，才出这个按钮；宽 < 768 顶栏跟原来一模一样
          （主窗口 12-18：任何宽度钉住的下载按钮只有一个）。记号 lp-customer-com-<语言>-header，跟第一屏、底下那条分得开 */}
      <SiteHeader
        lang={siteLang}
        solid
        bare
        langPick={
          <>
            <a className="bk-get" href={appHref(`${via}-header`, lang)} rel="nofollow" data-spot="header">
              {t.headGet}
            </a>
            <BookLangMenu lang={lang} title={g.header.langAria} closeLabel={g.header.closeMenu} />
          </>
        }
      />
      <main className="bk bk3 bk5">
        {/* 第一屏卖感觉（12-18 老板改定「换成阳台」）：傍晚半躺在阳台躺椅上看手机笑（手机里是我们 App 首页真截图），小桌上红酒和书，背后城市和夕阳。
            电脑图整张靠右、不裁，左边米色接着图左边的天空，字压在天空那块，红酒杯（图宽 51–56%）、手机屏幕（58–63%）、脸一点不盖；
            手机图在上（从偏右 80% 裁，看得到图宽 20–95%：酒杯、手机屏幕、整个头都在框里）、字和下载按钮在下 */}
        <section className="bk5-hero">
          <div className="bk5-hero-pic">
            {/* 12-25 手机单独一张：就是屏幕上看得到的那一块（从偏右 80% 裁成 4:3），画面一样，245 KB → 不到一半；电脑、平板照旧大图 */}
            <link rel="preload" as="image" type="image/webp" href="/images/lpc1218/book/hero-balcony-m1225.webp" media="(max-width: 600px)" fetchPriority="high" />
            <link rel="preload" as="image" type="image/webp" href="/images/lpc1218/book/hero-balcony.webp" media="(min-width: 600.02px)" fetchPriority="high" />
            <picture>
              <source media="(max-width: 600px)" srcSet="/images/lpc1218/book/hero-balcony-m1225.webp" width={1320} height={990} />
              <img src="/images/lpc1218/book/hero-balcony.webp" alt={t.heroAlt} width={2720} height={1530} fetchPriority="high" decoding="async" />
            </picture>
          </div>
          <div className="wrap bk5-hero-in">
            <div className="bk5-hero-text">
              <p className="jhire">
                <span className="jhire-badge">
                  <i aria-hidden="true" />
                  {t.badge}
                </span>
              </p>
              <h1 className="bk5-h1">
                {t.title}
                <span className="bk5-h1-2">{t.title2}</span>
              </h1>
              <p className="bk5-lead">{t.lead}</p>
              <p className="bk5-price">{t.tap}</p>
              <div className="bk5-get">
                <StoreBadges placement={via} lang={lang} via={via} />
              </div>
            </div>
          </div>
        </section>

        {/* 信任标签（12-18 老板「展示出客人想要的几个点」「做 做的好看点」，又加「真实评价」）：第一屏正下方一张白卡，五格——图标圈 + 粗体四字 + 一行小字；
            电脑一行五格、卡片往上压住大图底边一点（1440×900 第一屏里就看得到），手机两格一行、第五格单独占最后一行 */}
        <section className="bk7-trust" aria-label={t.trust.map((x) => x.title).join(listSep)}>
          <div className="wrap">
            <ul className="bk7-trust-card">
              {t.trust.map((x) => {
                const Icon = TRUST_ICONS[x.key]
                return (
                  <li key={x.key}>
                    <span className="bk7-trust-ic" aria-hidden="true">
                      <Icon size={22} strokeWidth={1.8} />
                    </span>
                    <span className="bk7-trust-tx">
                      <strong>{x.title}</strong>
                      <span>{x.text}</span>
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        {/* 如何预约（12-18 老板「就是让你介绍下我们app的功能」）：五步，每步编号圈 + 小标题 + 一行说明 + 截图；电脑字和截图左右交替，手机字在上、图在下 */}
        <section className="sec bk5-story-sec bk6-how" id="how">
          <div className="wrap">
            <SectionHead title={t.howTitle} text={t.howText} center lang={siteLang} />
            <ol className="bk5-story">
              {t.how.map((st, n) => (
                <li key={st.title} className="bk5-step" data-reveal>
                  <div className="bk5-step-text">
                    <h3 className="bk6-step-h">
                      <span className="step-no" aria-hidden="true">
                        {n + 1}
                      </span>
                      <span>{st.title}</span>
                    </h3>
                    <p>{st.text}</p>
                  </div>
                  <div className={`bk5-shots n${st.shots.length}${st.stack ? ' is-stack' : ''}`}>
                    {st.shots.map((sh, i) => (
                      <AppPhone key={sh.name} lang={s} name={sh.name} alt={sh.alt} className={`bk5-ph bk5-ph-${i + 1}`} />
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 一次邀请，两年分红（12-18；第七版老板定挪到「如何预约」后面、「项目和价钱」前面）：照正式站招技师页 /join 推荐那块——深橄榄整块、标题两行、金边框里「不是一次性奖励，是每一单」+ 两张算账卡、
            推荐计算器、七步每步一张示例截图（角上标「示例」）、规则一行一条。分享到脸书、点开一个人、更多画面这几样 /join 有、这里不放 */}
        <section className="sec jrefer bk6-refer" id="refer">
          <div className="wrap">
            <div className="jrefer-head" data-reveal>
              <h2>{t.refer.title}</h2>
              <p>{t.refer.text}</p>
              <p className="jrefer-rest">{t.refer.rest}</p>
            </div>
            <div className="jrefer-box" data-reveal>
              <p className="jrefer-title">{t.refer.boxTitle}</p>
              <ul className="jrefer-math">
                {t.refer.examples.map((who) => (
                  <li key={who}>
                    <span className="jrefer-who">{who}</span>
                    <span className="jrefer-sum">100 × {peso(REFER_PER)} =</span>
                    <strong>{peso(REFER_PER * 100)}</strong>
                    <span className="jrefer-to">{t.refer.toYou}</span>
                  </li>
                ))}
              </ul>
              <p className="jrefer-limit">{t.refer.noLimit}</p>
            </div>
            <ReferCalc per={REFER_PER} labels={t.refer.calc} tryHint={t.refer.tryHint} />
            <p className="jrefer-shots-head">{t.refer.sampleNote}</p>
            <ol className="jcards jcards-seven" style={{ '--n': t.refer.steps.length } as React.CSSProperties}>
              {t.refer.steps.map((st, i) => (
                <li key={st.title} data-reveal>
                  <div className="jstep-text">
                    <span className="step-no">{i + 1}</span>
                    <div>
                      <h3>{st.title}</h3>
                      <p>{st.text}</p>
                    </div>
                  </div>
                  <div className="phone jcard-phone bk6-sample">
                    <Image src={st.src} alt={`${t.refer.sample}${colon}${st.title}`} width={660} height={1435} unoptimized loading="lazy" />
                    <span className="jsample">{t.refer.sample}</span>
                  </div>
                </li>
              ))}
            </ol>
            <ul className="jrefer-fine bk6-rules">
              {t.refer.rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 项目和价钱：项目名、价钱全从 App 库读（官网 easygospa.com 同一份），每项加一句有什么用；手机横着滑、电脑三列 */}
        <section className="sec bk-price" id="prices">
          <div className="wrap">
            <SectionHead title={t.priceTitle} text={t.priceText} center lang={siteLang} />
            <ul className="bk-svcs">
              {services.map((sv) => {
                const w = serviceWords(lang, sv)
                const c = serviceCopyWords(lang, sv.id)
                const use = t.svcUse[sv.id]
                return (
                  <li key={sv.id} className="bk-svc" data-reveal>
                    <Image src={serviceStill(sv.id)} alt="" width={1536} height={1024} sizes="(min-width: 900px) 380px, 78vw" />
                    <div className="bk-svc-body">
                      {c.label ? <p className="bk-svc-label">{c.label}</p> : null}
                      <h3>{w.name}</h3>
                      {use ? <p className="bk5-svc-use">{use}</p> : null}
                      <dl>
                        {sv.prices.map((p) => (
                          <div key={p.minutes}>
                            <dt>{g.min(p.minutes)}</dt>
                            <dd>{peso(p.price)}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        {/* 技师怎么把关：持证上岗、实名认证、先学必修课、爽约扣信用分、金银牌要好评（信用分数字不写） */}
        {/* 底栏「保障」跳到这块（12-18「你担心的」删了） */}
        <section className="sec bk-safe" id="promise">
          <div className="wrap">
            <SectionHead title={t.checkTitle} center lang={siteLang} />
            <ul className="bk-safe-list">
              {t.checks.map((c) => {
                const Icon = CHECK_ICONS[c.key]
                return (
                  <li key={c.key} data-reveal>
                    <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        {/* 写给第一次用的你：米色信纸、衬线字、右下角落款。第七版老板「以后再说」：先不显示，代码和文字都留着，要放回来把 SHOW_LETTER 改成 true */}
        {SHOW_LETTER && (
          <section className="sec bk5-letter-sec">
            <div className="wrap">
              <SectionHead title={t.letterTitle} center lang={siteLang} />
              <article className="bk5-letter" data-reveal>
                {t.letter.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <p className="bk5-letter-sign">{t.letter.sign}</p>
              </article>
            </div>
          </section>
        )}

        <section className="sec bk-faq">
          <div className="wrap">
            <SectionHead title={t.faqTitle} center lang={siteLang} />
            <FaqList faqs={t.faqs} openFirst={false} />
          </div>
        </section>

        {/* 各区上门按摩：照 /join 底部那排，链到本语言的各区页 */}
        <section className="sec sec-tight jchips">
          <div className="wrap">
            <Chips title={t.areasTitle} items={AREAS.map((a) => ({ href: `${PH_SITE_URL}${lp(lang, a.path)}`, label: areaWords(lang, a).name }))} />
          </div>
        </section>

        <GetApp title={t.getApp} lang={siteLang} via={via} />
      </main>

      {/* 页脚只留公司登记和三个条款 */}
      <footer className="bk-foot">
        <div className="wrap">
          <p>{g.footer.legal(COMPANY.legalName, COMPANY.secRegNo, thisYear())}</p>
          <p>{COMPANY_ADDRESS}</p>
          <nav aria-label={g.footer.policiesAria}>
            <a href={COMPANY.privacy}>{g.footer.privacy}</a>
            <a href={COMPANY.terms}>{g.footer.terms}</a>
            <a href={COMPANY.refunds}>{g.footer.refunds}</a>
          </nav>
        </div>
      </footer>
      <BookTabBar
        how={{ href: '#how', label: t.tabs.how }}
        promise={{ href: '#promise', label: t.tabs.promise }}
        prices={{ href: '#prices', label: t.tabs.prices }}
        getApp={{ href: go, label: t.tabs.getApp }}
      />
      <Motion />
    </>
  )
}
