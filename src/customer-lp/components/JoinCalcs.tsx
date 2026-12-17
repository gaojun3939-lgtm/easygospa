'use client'

import Image from 'next/image'
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { peso } from '@/customer-lp/lib/format'

// 招聘页两个计算器（12-15 老板「ok 闭环了 改吧」，主窗口说明第 4、6 节）：
// 收入计算器：月收入 = 每天单数 × 一周天数 × 4 × 该时长到手 + 每天加钟单数 × 一周天数 × 4 × 加 60 分钟到手。
// 推荐计算器：每月 = (客人数 × 每月次数 + 技师数 × 每月单数) × 每单返佣；两年 = 每月 × 24。
// 到手数、加钟数都是服务器从 App 库算好传进来的；服务器先按默认值画一遍，没开脚本也看得到默认那组数。
// 12-15 老板「计算器你要让别人知道可以按的」：第一次划到时结果从 ₱0 滚上来，以后每按一下都滚到新值。
// 12-16 第二版（老板「那个手不是很流畅」「推荐计算器怎么没指引」）：两个计算器都有一只小手自己按 ＋（收入：每天做几单；推荐：推荐几位客人），
// 每轮按两下再悄悄回原数，三轮后手淡出只留金色标签「点 ＋ − 试试」；动作用 Web Animations 只动 transform / opacity（见 useCoach）。
// 她自己一碰任何按钮、开关、输入框，小手和标签马上没了（只管这一次打开页面）。系统开了「减少动态效果」的：数不滚、不放手，只显示标签。
// 小手、标签只是装饰：读屏读不到、挡不住手指；小手按出来的数不念（读屏念的是她自己按出来的数）。

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** 这块第一次露出来一大半时变 true，只变一次 */
function useSeen(ref: RefObject<HTMLElement | null>) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  return seen
}

/** 这块露出来一大半、并且停够 ms 毫秒才变 true（只变一次）；划过去没停下的不算——小手要等她真看到计算器才开始按 */
function useDwell(ref: RefObject<HTMLElement | null>, ms: number) {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    let t = 0
    const io = new IntersectionObserver(
      ([e]) => {
        window.clearTimeout(t)
        if (e.isIntersecting)
          t = window.setTimeout(() => {
            setOk(true)
            io.disconnect()
          }, ms)
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => {
      window.clearTimeout(t)
      io.disconnect()
    }
  }, [ref, ms])
  return ok
}

/** 滚动的钱数：没看到前显示最终数（服务器画的那个）；第一次看到从 ₱0 滚上来，之后每次变都从当前显示的数滚到新数 */
function Roll({ value, seen, instant, intro = true }: { value: number; seen: boolean; instant?: boolean; intro?: boolean }) {
  const [shown, setShown] = useState(value)
  const shownRef = useRef(value)
  // intro = false（推荐计算器）：第一次看到不从 ₱0 滚上来，之后变了照常滚
  const started = useRef(!intro)
  useEffect(() => {
    const set = (n: number) => {
      shownRef.current = n
      setShown(n)
    }
    if (!seen || reduceMotion() || instant) {
      if (seen) started.current = true
      set(value)
      return
    }
    const from = started.current ? shownRef.current : 0
    const ms = started.current ? 450 : 1100
    started.current = true
    if (from === value) return
    const t0 = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / ms)
      const ease = 1 - Math.pow(1 - k, 3)
      set(Math.round(from + (value - from) * ease))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // instant 只决定这一次跳不跳，不单独触发
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, seen])
  return <>{peso(shown)}</>
}

/** 括号那一截（「（每单 +₱600）」）不拆开，免得手机上「+」和「₱600」分到两行 */
function noBreakTail(x: string) {
  const m = x.match(/^(.*?)([（(][^（(]*)$/)
  return m ? (
    <>
      {m[1]}
      <span className="nobr">{m[2]}</span>
    </>
  ) : (
    x
  )
}

/** 加钟三张真截图：电脑上三张一样宽并排、顶部对齐（第 1 张矮，下面留白，不拉伸）；手机上左右划，每张约 75% 屏宽、露出下一张一截，下面小圆点 */
export function AddonShots({ shots, sample }: { shots: { src: string; w: number; h: number; cap: string }[]; sample: string }) {
  const list = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  useEffect(() => {
    const el = list.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const items = Array.from(el.children)
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setActive(items.indexOf(e.target))
      },
      { root: el, threshold: 0.6 },
    )
    items.forEach((x) => io.observe(x))
    return () => io.disconnect()
  }, [])
  const go = (i: number) => {
    const el = list.current
    const item = el?.children[i] as HTMLElement | undefined
    if (el && item) el.scrollTo({ left: item.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft || '0'), behavior: reduceMotion() ? 'auto' : 'smooth' })
  }
  return (
    <div className="jaddon-shots-box">
      <ol className="jaddon-shots" ref={list}>
        {shots.map((x, i) => (
          <li key={x.src}>
            <figure>
              <div className="jaddon-frame">
                <div className="jaddon-shot">
                  <Image src={x.src} alt={`${sample}: ${x.cap}`} width={x.w} height={x.h} unoptimized loading="lazy" />
                  <span className="jsample">{sample}</span>
                </div>
              </div>
              <figcaption>
                <b>{i + 1}</b>
                <span>
                  {/* 引号里的按钮名不拆开（「加钟 · 再加一个项目」曾被拆成「…项 / 目」） */}
                  {x.cap.split(/(「[^」]*」|“[^”]*”)/).map((part, k) => (k % 2 ? <span key={k} className="nobr">{part}</span> : part))}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>
      <div className="jaddon-dots">
        {shots.map((x, i) => (
          <button key={x.src} type="button" aria-label={`${i + 1} / ${shots.length}`} aria-current={active === i ? 'true' : undefined} onClick={() => go(i)}>
            <i />
          </button>
        ))}
      </div>
    </div>
  )
}

/** 一个数：减号、数、加号；editable 时中间能直接打字（推荐计算器范围大，光点加减太慢） */
function Stepper({ label, hint, value, min, max, onChange, editable, less, more, plusRef }: { label: string; hint?: string; value: number; min: number; max: number; onChange: (n: number) => void; editable?: boolean; less: string; more: string; plusRef?: RefObject<HTMLButtonElement | null> }) {
  const clamp = (n: number) => Math.min(max, Math.max(min, Math.round(n)))
  return (
    <div className="jcalc-row">
      <span className="jcalc-label">
        {label}
        {hint ? <small>{hint}</small> : null}
      </span>
      <span className="jcalc-step">
        <button type="button" aria-label={`${less}: ${label}`} disabled={value <= min} onClick={() => onChange(clamp(value - 1))}>
          −
        </button>
        {editable ? (
          <input
            type="number"
            inputMode="numeric"
            min={min}
            max={max}
            value={value}
            aria-label={label}
            onChange={(e) => {
              const n = Number(e.target.value)
              if (e.target.value !== '' && Number.isFinite(n)) onChange(clamp(n))
            }}
          />
        ) : (
          <output aria-label={label}>{value}</output>
        )}
        <button type="button" ref={plusRef} className="jcalc-plus" aria-label={`${more}: ${label}`} disabled={value >= max} onClick={() => onChange(clamp(value + 1))}>
          +
        </button>
      </span>
    </div>
  )
}

// basis：结果下面那行「每单 按摩那份（60% × 按摩价）+ 路费补贴 = 到手」（12-16 老板：1050 = 1000 的单子 + 50 平台给的路费补贴），{n} 时长、{s} 她那份、{p} 按摩价、{tr} 路费补贴、{t} 到手；
// addToggle 里 {c} 是客人加钟多付的、{a} 是她多拿的
export type EarnLabels = { title: string; tryHint: string; perDay: string; days: string; length: string; lenUnit: string; addToggle: string; addPerDay: string; addHint: string; result: string; fromAddon: string; basis: string; fine: string; less: string; more: string }

/** 小手（12-16 第二版，主窗口 hand.svgfrag）：64 × 64，指尖在 (22.5, 4)；g = 这一只渐变的 id（两个计算器各一只，不能重名） */
const Hand = ({ g }: { g: string }) => (
  <svg className="jtap-hand" viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#eceee6" />
      </linearGradient>
    </defs>
    <g stroke="#2a3220" strokeWidth="2.8" strokeLinejoin="round" fill="#2a3220">
      <rect x="17" y="3" width="11" height="36" rx="5.5" />
      <rect x="26.5" y="23" width="10" height="17" rx="5" />
      <rect x="35" y="26" width="9" height="15" rx="4.5" />
      <rect x="42.5" y="30" width="8" height="12" rx="4" />
      <rect x="17" y="30" width="33.5" height="27" rx="11" />
      <rect x="6" y="31.5" width="18" height="10" rx="5" transform="rotate(-40 15 36.5)" />
    </g>
    <g fill={`url(#${g})`}>
      <rect x="17" y="3" width="11" height="36" rx="5.5" />
      <rect x="26.5" y="23" width="10" height="17" rx="5" />
      <rect x="35" y="26" width="9" height="15" rx="4.5" />
      <rect x="42.5" y="30" width="8" height="12" rx="4" />
      <rect x="17" y="30" width="33.5" height="27" rx="11" />
      <rect x="6" y="31.5" width="18" height="10" rx="5" transform="rotate(-40 15 36.5)" />
    </g>
    <g stroke="#2a3220" strokeWidth="1.3" strokeLinecap="round" opacity=".55">
      <path d="M31.5 31v3.5M39.5 32.5v3.2M46.5 35v2.6" />
    </g>
    <rect x="19.6" y="5.2" width="5.8" height="6.4" rx="2.9" fill="#e3e6dc" />
  </svg>
)

// 小手按一下 2.4 秒（主窗口 calc2.html 的 @keyframes hand / press / ring 照搬成 Web Animations，只动 transform / opacity）：
// 淡入 → 滑到 ＋ 上（缓出）→ 按下（手缩到 0.88、按钮下沉 3px、金色光圈扩散）→ 松开 → 滑回右下淡出。数字在按下那一刻（40%）变。
const PRESS_MS = 2400
const PRESS_AT = 0.4
const HAND_KF: Keyframe[] = [
  { offset: 0, opacity: 0, transform: 'translate(30px, 34px) rotate(10deg) scale(1)', easing: 'ease' },
  { offset: 0.12, opacity: 1, transform: 'translate(24px, 28px) rotate(8deg) scale(1)', easing: 'ease' },
  { offset: 0.34, opacity: 1, transform: 'translate(0px, 0px) rotate(0deg) scale(1)', easing: 'cubic-bezier(0.4, 0, 0.6, 1)' },
  { offset: 0.4, opacity: 1, transform: 'translate(0px, 2px) rotate(0deg) scale(0.88)', easing: 'ease' },
  { offset: 0.52, opacity: 1, transform: 'translate(0px, 0px) rotate(0deg) scale(1)', easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
  { offset: 0.74, opacity: 1, transform: 'translate(26px, 30px) rotate(8deg) scale(1)', easing: 'ease' },
  { offset: 0.86, opacity: 0, transform: 'translate(30px, 34px) rotate(10deg) scale(1)' },
  { offset: 1, opacity: 0, transform: 'translate(30px, 34px) rotate(10deg) scale(1)' },
]
const UP = '0 3px 0 #3e4a2e, 0 6px 12px rgba(62, 74, 46, 0.25)'
const DOWN = '0 0 0 #3e4a2e, 0 2px 4px rgba(62, 74, 46, 0.2)'
const PRESS_KF: Keyframe[] = [
  { offset: 0, transform: 'translateY(0px)', boxShadow: UP, filter: 'brightness(1)' },
  { offset: 0.36, transform: 'translateY(0px)', boxShadow: UP, filter: 'brightness(1)' },
  { offset: 0.41, transform: 'translateY(3px)', boxShadow: DOWN, filter: 'brightness(0.92)' },
  { offset: 0.54, transform: 'translateY(0px)', boxShadow: UP, filter: 'brightness(1)' },
  { offset: 1, transform: 'translateY(0px)', boxShadow: UP, filter: 'brightness(1)' },
]
const RING_KF: Keyframe[] = [
  { offset: 0, opacity: 0, transform: 'scale(0.6)' },
  { offset: 0.38, opacity: 0, transform: 'scale(0.6)' },
  { offset: 0.41, opacity: 1, transform: 'scale(0.7)' },
  { offset: 0.66, opacity: 0, transform: 'scale(1.8)' },
  { offset: 1, opacity: 0, transform: 'scale(1.8)' },
]
/** 每轮按两下（+1、+2），按完停 0.7 秒悄悄回到原数，再隔 1.1 秒下一轮；最多三轮 */
const ROUNDS = 3
const AFTER_ROUND = 700
const BETWEEN_ROUNDS = 1100

type CoachRefs = { box: RefObject<HTMLDivElement | null>; head: RefObject<HTMLDivElement | null>; controls: RefObject<HTMLDivElement | null>; plus: RefObject<HTMLButtonElement | null>; tap: RefObject<HTMLDivElement | null> }

/**
 * 小手示范（两个计算器共用）：计算器露出来停够 0.5 秒才开始；按 ＋ 两下、悄悄回原数，三轮后手淡出、只留金色标签。
 * 她自己碰任何按钮、开关、输入框：手和标签马上没了，小手按到的数算她的（commit）。减少动态效果的：不放手，只显示标签。
 * 状态：off 还没开始；on 在按；done 按完了只剩标签；still 减少动态效果只有标签；gone 她碰过了全没了
 */
function useCoach(refs: CoachRefs, start: number, max: number, commit: (n: number) => void) {
  const looked = useDwell(refs.box, 500)
  const [state, setState] = useState<'off' | 'on' | 'done' | 'still' | 'gone'>('off')
  const [demo, setDemo] = useState<number | null>(null)
  const [quiet, setQuiet] = useState(false)
  const anims = useRef<Animation[]>([])
  const timers = useRef<number[]>([])
  const stopped = useRef(false)

  // 小手和标签的原点放在 ＋ 正中间；标签放不下就把第一行往下挪，别压住标题（挪了就一直留着，免得她按的时候按钮往上跳）
  useLayoutEffect(() => {
    const card = refs.box.current
    const h = refs.head.current
    const ctl = refs.controls.current
    const b = refs.plus.current
    const tp = refs.tap.current
    if (!card || !h || !ctl || !b || !tp) return
    const put = () => {
      const c = card.getBoundingClientRect()
      const r = b.getBoundingClientRect()
      tp.style.left = `${r.left - c.left + r.width / 2}px`
      tp.style.top = `${r.top - c.top + r.height / 2}px`
    }
    const place = () => {
      ctl.style.marginTop = ''
      put()
      const pill = tp.querySelector('.jtap-pill')
      if (!pill) return
      const need = Math.ceil(h.getBoundingClientRect().bottom + 8 - pill.getBoundingClientRect().top)
      if (need > 0) {
        ctl.style.marginTop = `${(parseFloat(getComputedStyle(ctl).marginTop) || 0) + need}px`
        put()
      }
    }
    place()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(place)
    ro.observe(card)
    return () => ro.disconnect()
  }, [refs])

  const stop = () => {
    stopped.current = true
    anims.current.forEach((a) => a.cancel())
    anims.current = []
    timers.current.forEach((x) => window.clearTimeout(x))
    timers.current = []
  }

  useEffect(() => {
    if (!looked || state !== 'off') return
    if (reduceMotion()) {
      setState('still')
      return
    }
    const hand = refs.tap.current?.querySelector('.jtap-hand')
    const ring = refs.tap.current?.querySelector('.jtap-ring')
    const btn = refs.plus.current
    if (!hand || !ring || !btn) return
    setState('on')
    const wait = (ms: number) => new Promise<void>((res) => timers.current.push(window.setTimeout(res, ms)))
    const press = (to: number) => {
      anims.current = [hand.animate(HAND_KF, { duration: PRESS_MS, fill: 'both' }), btn.animate(PRESS_KF, { duration: PRESS_MS }), ring.animate(RING_KF, { duration: PRESS_MS, fill: 'both' })]
      timers.current.push(
        window.setTimeout(() => {
          setQuiet(false)
          setDemo(to)
        }, PRESS_MS * PRESS_AT),
      )
      return anims.current[0].finished
    }
    ;(async () => {
      for (let round = 0; round < ROUNDS; round++) {
        for (const add of [1, 2]) {
          if (stopped.current) return
          await press(Math.min(max, start + add))
        }
        await wait(AFTER_ROUND)
        if (stopped.current) return
        setQuiet(true)
        setDemo(null)
        if (round < ROUNDS - 1) await wait(BETWEEN_ROUNDS)
      }
      if (!stopped.current) setState('done')
    })().catch(() => undefined)
    // 只在第一次真看到时放一次
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [looked])

  useEffect(() => stop, [])

  const touched = () => {
    if (state === 'gone') return
    stop()
    if (demo !== null) commit(demo)
    setDemo(null)
    setQuiet(false)
    setState('gone')
  }
  // 点到的、键盘移到的是按钮、开关、输入框，都算她自己碰了
  const handlers = {
    onClickCapture: (e: { target: EventTarget }) => {
      if ((e.target as HTMLElement).closest('button, input')) touched()
    },
    onFocusCapture: (e: { target: EventTarget }) => {
      if ((e.target as HTMLElement).matches('input')) touched()
    },
  }
  return { state, demo, quiet, handlers }
}

/** 小手 + 光圈 + 金色标签：原点由 useCoach 放在 ＋ 正中间；只是装饰，读屏读不到、挡不住手指 */
function Coach({ tapRef, state, hint, g }: { tapRef: RefObject<HTMLDivElement | null>; state: string; hint: string; g: string }) {
  return (
    <div className={`jtap is-${state}`} ref={tapRef} aria-hidden="true">
      <i className="jtap-ring" />
      <Hand g={g} />
      <span className="jtap-pill">{hint}</span>
    </div>
  )
}

export function EarnCalc({ pay, addOn, addPays, labels: l }: { pay: { minutes: number; price: number; fee: number; travel: number; takeHome: number }[]; addOn: number; addPays: number; labels: EarnLabels }) {
  const [perDay, setPerDay] = useState(2)
  const [days, setDays] = useState(5)
  const [len, setLen] = useState(pay[0].minutes)
  const [withAdd, setWithAdd] = useState(false)
  const [addPerDay, setAddPerDay] = useState(1)
  const box = useRef<HTMLDivElement>(null)
  const head = useRef<HTMLDivElement>(null)
  const controls = useRef<HTMLDivElement>(null)
  const plus = useRef<HTMLButtonElement>(null)
  const tap = useRef<HTMLDivElement>(null)
  const refs = useRef({ box, head, controls, plus, tap }).current
  const seen = useSeen(box)
  const coach = useCoach(refs, 2, 6, (n) => setPerDay(n))

  // 小手按的时候「每天做几单」显示的数；她自己的数（读屏念的、她再按接着算的）照旧是 perDay
  const shownPerDay = coach.demo ?? perDay
  const cur = pay.find((p) => p.minutes === len) ?? pay[0]
  const take = cur.takeHome
  const adds = withAdd ? Math.min(addPerDay, perDay) : 0
  const fromAdd = adds * days * 4 * addOn
  const total = perDay * days * 4 * take + fromAdd
  // 屏幕上显示的（小手按的时候跟着变）
  const shownAdds = withAdd ? Math.min(addPerDay, shownPerDay) : 0
  const shownFromAdd = shownAdds * days * 4 * addOn
  const shownTotal = shownPerDay * days * 4 * take + shownFromAdd
  const [before, after] = l.result.split('{x}')
  const [yBefore, yAfter] = l.fromAddon.split('{y}')
  return (
    <div className="jcalc jcalc-earn" ref={box} data-reveal {...coach.handlers}>
      <div className="jcalc-head" ref={head}>
        <h3 className="jcalc-h">{l.title}</h3>
      </div>
      <div className="jcalc-controls" ref={controls}>
        <Stepper label={l.perDay} value={shownPerDay} min={1} max={6} less={l.less} more={l.more} plusRef={plus} onChange={(n) => { setPerDay(n); setAddPerDay((a) => Math.min(a, n)) }} />
        <Stepper label={l.days} value={days} min={1} max={7} less={l.less} more={l.more} onChange={setDays} />
        <div className="jcalc-row">
          <span className="jcalc-label">{l.length}</span>
          <span className="jcalc-seg" role="radiogroup" aria-label={l.length}>
            {pay.map((p) => (
              <button key={p.minutes} type="button" role="radio" aria-checked={len === p.minutes} onClick={() => setLen(p.minutes)}>
                {l.lenUnit.replace('{n}', String(p.minutes))}
              </button>
            ))}
          </span>
        </div>
        <label className="jcalc-switch">
          <span className="jcalc-label">{noBreakTail(l.addToggle.replace('{c}', peso(addPays)).replace('{a}', peso(addOn)))}</span>
          <input type="checkbox" role="switch" checked={withAdd} onChange={(e) => setWithAdd(e.target.checked)} />
          <span className="jcalc-track" aria-hidden="true">
            <i />
          </span>
        </label>
        {withAdd ? <Stepper label={l.addPerDay} hint={l.addHint} value={Math.min(addPerDay, perDay)} min={1} max={perDay} less={l.less} more={l.more} onChange={setAddPerDay} /> : null}
      </div>
      {/* 读屏只念她自己按出来的最终数，不念滚动中间的数、也不念小手按的 */}
      <p className="sr-only" aria-live="polite">
        {before}
        {peso(total)}
        {after}
      </p>
      <div className="jcalc-out" aria-hidden="true">
        <p className="jcalc-big">
          {before}
          <strong>
            <Roll value={shownTotal} seen={seen} instant={coach.quiet} />
          </strong>
          {after}
        </p>
        {withAdd ? (
          <p className="jcalc-gold">
            {yBefore}
            <strong>
              <Roll value={shownFromAdd} seen={seen} />
            </strong>
            {yAfter}
          </p>
        ) : null}
      </div>
      <p className="jcalc-basis">
        {l.basis
          .replace('{n}', String(cur.minutes))
          .replace('{s}', peso(cur.takeHome - cur.travel))
          .replace('{p}', peso(cur.price))
          .replace('{tr}', peso(cur.travel))
          .replace('{t}', peso(cur.takeHome))}
      </p>
      <p className="jcalc-fine">{l.fine}</p>
      <Coach tapRef={tap} state={coach.state} hint={l.tryHint} g="jhand-earn" />
    </div>
  )
}

export type ReferLabels = { title: string; customers: string; custTimes: string; therapists: string; therBookings: string; result: string; total: string; fine: string; less: string; more: string }

/** 推荐计算器（12-16 第二版：排法跟收入计算器一样——电脑上左边一列、右边白色结果卡；手机一列、结果卡在下面；小手按「推荐几位客人」的 ＋） */
export function ReferCalc({ per, labels: l, tryHint }: { per: number; labels: ReferLabels; tryHint: string }) {
  const [cust, setCust] = useState(5)
  const [custTimes, setCustTimes] = useState(2)
  const [ther, setTher] = useState(1)
  const [therBookings, setTherBookings] = useState(20)
  const box = useRef<HTMLDivElement>(null)
  const head = useRef<HTMLDivElement>(null)
  const controls = useRef<HTMLDivElement>(null)
  const plus = useRef<HTMLButtonElement>(null)
  const tap = useRef<HTMLDivElement>(null)
  const refs = useRef({ box, head, controls, plus, tap }).current
  const seen = useSeen(box)
  const coach = useCoach(refs, 5, 50, (n) => setCust(n))
  const shownCust = coach.demo ?? cust
  const month = (cust * custTimes + ther * therBookings) * per
  const shownMonth = (shownCust * custTimes + ther * therBookings) * per
  const [before, after] = l.result.split('{x}')
  const [yBefore, yAfter] = l.total.split('{y}')
  return (
    <div className="jcalc jcalc-refer" ref={box} {...coach.handlers}>
      <div className="jcalc-head" ref={head}>
        <h3 className="jcalc-h">{l.title}</h3>
      </div>
      <div className="jcalc-controls" ref={controls}>
        <div className="jcalc-pair">
          <Stepper label={l.customers} value={shownCust} min={0} max={50} editable less={l.less} more={l.more} plusRef={plus} onChange={setCust} />
          <Stepper label={l.custTimes} value={custTimes} min={1} max={8} editable less={l.less} more={l.more} onChange={setCustTimes} />
        </div>
        <div className="jcalc-pair">
          <Stepper label={l.therapists} value={ther} min={0} max={20} editable less={l.less} more={l.more} onChange={setTher} />
          <Stepper label={l.therBookings} value={therBookings} min={1} max={60} editable less={l.less} more={l.more} onChange={setTherBookings} />
        </div>
      </div>
      {/* 读屏只念她自己填出来的数，不念小手按的 */}
      <p className="sr-only" aria-live="polite">
        {before}
        {peso(month)}
        {after} {yBefore}
        {peso(month * 24)}
        {yAfter}
      </p>
      <div className="jcalc-out" aria-hidden="true">
        <p className="jcalc-big">
          {before}
          <strong>
            <Roll value={shownMonth} seen={seen} instant={coach.quiet} intro={false} />
          </strong>
          {after}
        </p>
        <p className="jcalc-gold">
          {yBefore}
          <strong>
            <Roll value={shownMonth * 24} seen={seen} instant={coach.quiet} intro={false} />
          </strong>
          {yAfter}
        </p>
        <p className="jcalc-rf">{l.fine}</p>
      </div>
      <Coach tapRef={tap} state={coach.state} hint={tryHint} g="jhand-refer" />
    </div>
  )
}
