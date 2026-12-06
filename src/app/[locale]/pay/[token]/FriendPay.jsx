'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Check, ChevronRight, X } from 'lucide-react'
import { callFriendPay } from '@/lib/friendPay.mjs'

// 找朋友付付款页（浏览器这一半）：效果图 ⑨ 付款页、⑩ 付款方式弹层、⑪ 付款成功、⑫ 已付款、⑬ 订单已取消、⑭ 链接已失效。
// 点「支付」→ create：有跳转页就直接跳（付完 PayMongo 送回 /pay/<号>?r=1）；扫码付在页上出二维码，每 4 秒问一次付了没。
// 回来（?r=1）先显示「正在确认付款」，每 3 秒问一次，1 分钟还没结果就停下、放一个「刷新」（pending 不等于没付，只是通知慢；
//   窗口 3 12-01：别写「未完成支付」引朋友再付）。只有付款单明确 failed / expired 才出「未完成支付」。
// ⑮ 钱付了、单子却先作废了（status：payment = paid 但 state 不是 paid）→「订单已失效 · 已付的钱原路退回」，不能出「链接已失效」。
//   其中单子是被取消的（state = cancelled，比如朋友付完客人又取消）→「订单已取消 · 退款原路退回」（窗口 3 12-01 定）：
//   技师出发后才取消的会扣取消费、退的不是全额，所以不写「已付的钱」；⑮ 那种是整笔自动退，照旧写「已付的钱原路退回」。
// 付的是加钟（addon，迁移 363）：付完多写「加钟已加上」；没加成的写「加钟已取消」——客人那张单还在做，不能写成订单取消 / 失效。
// 测试号的单（test）点支付后去 PayMongo 的测试付款页。
// 话少、照大厂（老板 12-01「文字要大厂风格，不要啰里八嗦」）：不写解释段落、手续费、订单号、后台备注。
// 链接号不打日志、不进统计。

const OLIVE = '#4C5A38'
const ICON = {
  gcash: { bg: '#0A66FF', fg: '#fff', text: 'G', size: 13 },
  maya: { bg: '#00B464', fg: '#fff', text: 'maya', size: 8 },
  grabpay: { bg: '#00B14F', fg: '#fff', text: 'Grab', size: 8 },
  shopeepay: { bg: '#EE4D2D', fg: '#fff', text: 'S', size: 13 },
  bpi: { bg: '#A6192E', fg: '#fff', text: 'BPI', size: 9 },
  qrph: { bg: '#fff', fg: '#171A17', text: 'QR', size: 9, border: true },
}

function ChannelIcon({ channel }) {
  const s = ICON[channel] || ICON.qrph
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-7 w-7 flex-none items-center justify-center rounded-lg font-bold leading-none"
      style={{ background: s.bg, color: s.fg, fontSize: s.size, border: s.border ? '1px solid #E3E1DB' : 0 }}
    >
      {s.text}
    </span>
  )
}

const stateToPhase = (state) => (state === 'paid' ? 'paid' : state === 'cancelled' ? 'cancelled' : state === 'open' ? 'open' : 'invalid')
const fill = (text, values) => Object.entries(values).reduce((out, [k, v]) => out.replace(`{${k}}`, v), String(text || ''))
// 倒计时一律写「还剩 14:55」（老板 12-01「改成还剩」：原来「请在 14:55 内付完」像钟点）。跟 App 一样：分:秒，分钟可以过 60，不写小时
const mmss = (sec) => `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(Math.floor(sec % 60)).padStart(2, '0')}`
// 还剩几秒，每秒走一格；服务器那一半不算（两边秒数对不上会报错），浏览器接手后才出数
function useSecondsLeft(iso) {
  const until = iso ? Date.parse(iso) : NaN
  const [left, setLeft] = useState(null)
  useEffect(() => {
    if (!Number.isFinite(until)) { setLeft(null); return }
    const tick = () => setLeft(Math.max(0, Math.floor((until - Date.now()) / 1000)))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [until])
  return left
}

// 发起付款被拦的原因 → 页面上那句话（402 起：技师这个时段被别人先付走、对方进行中的单太多、下单太频繁、账号暂停）；认不出的照旧「网络不好」
const CREATE_ERRORS = {
  CHANNEL_OFF: 'errChannel',
  THERAPIST_SLOT_TAKEN: 'errSlotTaken',
  TOO_MANY_ACTIVE: 'errTooManyActive',
  TOO_MANY_RECENT: 'errTooManyRecent',
  RISK_HOLD: 'errRiskHold',
}

export default function FriendPay({ token, lang, m, initialState, info, addon: firstAddon, returned }) {
  const first =
    initialState === 'error' ? 'error'
      : initialState === 'refunding' ? 'refunding'
      : initialState === 'cancelledRefund' ? 'cancelledRefund'
      : initialState === 'open' ? (returned ? 'confirming' : 'open')
        : initialState === 'paid' && returned ? 'success'
          : returned ? 'confirming' // 付完回来单子却不能付了：先问 status，钱到了就是 ⑮
            : stateToPhase(initialState)
  const [phase, setPhase] = useState(first)
  const [addon, setAddon] = useState(firstAddon === true)
  const [channel, setChannel] = useState(() => (info?.channels?.includes('gcash') ? 'gcash' : info?.channels?.[0] || ''))
  const [sheet, setSheet] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [qr, setQr] = useState(null) // { src, expiresAt }
  const [testUrl, setTestUrl] = useState('')
  const [slow, setSlow] = useState(false) // 问了 1 分钟还没结果：停下，放「刷新」
  const [round, setRound] = useState(0) // 点「刷新」再问一轮
  const polls = useRef(0)
  const left = useSecondsLeft(phase === 'open' ? info?.expiresAt : null)
  const qrLeft = useSecondsLeft(phase === 'qr' ? qr?.expiresAt : null)

  const dropReturnFlag = useCallback(() => {
    try {
      const url = new URL(window.location.href)
      if (url.searchParams.has('r')) {
        url.searchParams.delete('r')
        window.history.replaceState(null, '', url.pathname + (url.search || ''))
      }
    } catch {}
  }, [])

  // 从 GCash 等付款页按返回键回来（浏览器直接还原旧页面）：按钮别一直转圈
  useEffect(() => {
    const onShow = (event) => { if (event.persisted) setBusy(false) }
    window.addEventListener('pageshow', onShow)
    return () => window.removeEventListener('pageshow', onShow)
  }, [])

  // 倒计时走到 0：付款页 → 链接已失效；扫码页 → 二维码已过期（不等下一次问付款，免得停在 00:00）
  useEffect(() => {
    if (phase === 'open' && left === 0) setPhase('invalid')
    if (phase === 'qr' && qrLeft === 0) setPhase('qrExpired')
  }, [phase, left, qrLeft])

  // 付完回来 / 扫码等着：问付了没（回来每 3 秒、问 1 分钟；扫码每 4 秒，直到二维码过期）
  useEffect(() => {
    if (phase !== 'confirming' && phase !== 'qr') return
    if (phase === 'confirming' && slow) return
    polls.current = 0
    let stopped = false
    const every = phase === 'confirming' ? 3000 : 4000
    const tick = async () => {
      if (stopped) return
      polls.current += 1
      const res = await callFriendPay({ action: 'status', token })
      if (stopped) return
      const { state, payment } = res.json || {}
      if (res.json?.addon === true) setAddon(true)
      if (state === 'paid') { setPhase('success'); dropReturnFlag(); return }
      if (payment === 'paid') { setPhase(state === 'cancelled' ? 'cancelledRefund' : 'refunding'); dropReturnFlag(); return } // ⑮
      if (state && state !== 'open' && payment !== 'pending') { setPhase(stateToPhase(state)); dropReturnFlag(); return }
      if (payment === 'failed' || payment === 'expired') { setPhase('notDone'); dropReturnFlag(); return }
      if (phase === 'confirming' && polls.current >= 20) { setSlow(true); return }
      if (phase === 'qr' && qr?.expiresAt && Date.now() >= Date.parse(qr.expiresAt)) { setPhase('qrExpired'); return }
      timer = setTimeout(tick, every)
    }
    let timer = setTimeout(tick, phase === 'confirming' ? 600 : every)
    return () => { stopped = true; clearTimeout(timer) }
  }, [phase, token, qr, dropReturnFlag, slow, round])

  const pay = async () => {
    if (busy || !channel) return
    setBusy(true)
    setError('')
    const res = await callFriendPay({ action: 'create', token, channel })
    const j = res.json || {}
    if (j.state && j.state !== 'open') { setBusy(false); setPhase(stateToPhase(j.state)); return }
    if (!res.ok || j.error) { setBusy(false); setError(m[CREATE_ERRORS[j.error]] || m.errNet); return }
    if (info?.test) {
      // 测试号的单（PayMongo 测试钥匙）：去测试付款页点一下就算付了；扫码的放一个链接在二维码下面
      const sim = await callFriendPay({ action: 'simulate', token })
      const url = typeof sim.json?.testUrl === 'string' && sim.json.testUrl.startsWith('https://') ? sim.json.testUrl : ''
      if (url && channel !== 'qrph') { window.location.href = url; return }
      setTestUrl(url)
    }
    if (j.actionUrl) { window.location.href = j.actionUrl; return }
    if (j.qrImage || j.qr) {
      let src = j.qrImage || ''
      if (!src) {
        try {
          const QR = (await import('qrcode')).default
          src = await QR.toDataURL(String(j.qr), { width: 480, margin: 2, errorCorrectionLevel: 'M' })
        } catch { src = '' }
      }
      setBusy(false)
      if (!src) { setError(m.errNet); return }
      setQr({ src, expiresAt: j.expiresAt || null })
      setPhase('qr')
      return
    }
    setBusy(false)
    setError(m.errNet)
  }

  const askLine = info?.name ? fill(m.asks, { name: info.name }) : m.asksNoName
  const payText = info ? fill(m.pay, { amount: info.amountText }) : ''

  // ——— 不能付 / 付完的几种：顶上字标 + 一张卡 ———
  const Result = ({ tone, icon, title, sub, children }) => (
    <Shell lang={lang}>
      <div className="mx-4 mt-6 flex flex-col items-center rounded-2xl bg-white px-6 py-10 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full" style={{ background: tone === 'ok' ? '#EEF1E6' : tone === 'warn' ? '#FBEFE4' : '#F0EFEC', color: tone === 'ok' ? OLIVE : tone === 'warn' ? '#B4541A' : '#8A8F86' }}>
          {icon}
        </span>
        <h1 className="mt-4 text-[17px] font-semibold text-[#171A17]">{title}</h1>
        {sub ? <p className="mt-1 text-[13px] text-gray-400">{sub}</p> : null}
      </div>
      {children}
    </Shell>
  )
  const Bang = () => <span className="text-[28px] font-semibold leading-none">!</span>

  if (phase === 'success') {
    return (
      <Result tone="ok" icon={<Check className="h-8 w-8" strokeWidth={2.4} />} title={m.success} sub={[info?.amountText, addon ? m.addonDone : ''].filter(Boolean).join(' · ')}>
        <BottomBar>
          <a href="/app?from=friendpay" className="flex h-[52px] w-full items-center justify-center rounded-full bg-[#EFEEE9] text-[16px] font-semibold text-[#171A17]">{m.download}</a>
        </BottomBar>
      </Result>
    )
  }
  if (phase === 'paid') return <Result tone="grey" icon={<Check className="h-8 w-8" strokeWidth={2.4} />} title={m.paid} />
  if (phase === 'cancelled') return <Result tone="grey" icon={<X className="h-8 w-8" strokeWidth={2.2} />} title={addon ? m.addonCancelled : m.cancelled} />
  if (phase === 'invalid') return <Result tone="grey" icon={<Bang />} title={m.invalid} />
  if (phase === 'cancelledRefund') return <Result tone="grey" icon={<X className="h-8 w-8" strokeWidth={2.2} />} title={addon ? m.addonCancelled : m.cancelled} sub={m.cancelRefundNote} />
  if (phase === 'refunding') return <Result tone="grey" icon={<Bang />} title={addon ? m.addonCancelled : m.orderVoid} sub={m.refundNote} />
  if (phase === 'error') {
    return (
      <Result tone="grey" icon={<Bang />} title={m.errNet}>
        <BottomBar>
          <button type="button" onClick={() => window.location.reload()} className="h-[52px] w-full rounded-full text-[16px] font-semibold text-white" style={{ background: OLIVE }}>{m.reload}</button>
        </BottomBar>
      </Result>
    )
  }
  if (phase === 'confirming') {
    return (
      <Shell lang={lang}>
        <div className="mx-4 mt-6 flex flex-col items-center rounded-2xl bg-white px-6 py-12 text-center" role="status">
          <span className="h-10 w-10 animate-spin rounded-full border-[3px] border-[#E3E6DC]" style={{ borderTopColor: OLIVE }} aria-hidden="true" />
          <p className="mt-4 text-[16px] font-semibold text-[#171A17]">{m.confirming}</p>
          {info ? <p className="mt-1 text-[13px] text-gray-400">{info.amountText}</p> : null}
        </div>
        {slow ? (
          <BottomBar>
            <button type="button" onClick={() => { setSlow(false); setRound((r) => r + 1) }} className="h-[48px] w-full rounded-full bg-[#EFEEE9] text-[15px] font-semibold text-[#171A17]">{m.refresh}</button>
          </BottomBar>
        ) : null}
      </Shell>
    )
  }
  if (phase === 'notDone' || phase === 'qrExpired') {
    return (
      <Result tone="warn" icon={<Bang />} title={phase === 'qrExpired' ? m.qrExpired : m.notDone} sub={info?.amountText}>
        <BottomBar>
          <button type="button" onClick={() => { setError(''); setPhase('open'); setTimeout(pay, 0) }} className="h-[52px] w-full rounded-full text-[16px] font-semibold text-white" style={{ background: OLIVE }}>{m.retry}</button>
          <button type="button" onClick={() => { setError(''); setPhase('open'); setSheet(true) }} className="mt-2 h-[48px] w-full rounded-full bg-[#EFEEE9] text-[15px] font-semibold text-[#171A17]">{m.switch}</button>
        </BottomBar>
      </Result>
    )
  }
  if (phase === 'qr' && qr) {
    return (
      <Shell lang={lang}>
        <div className="mx-4 mt-6 flex flex-col items-center rounded-2xl bg-white px-6 py-6 text-center">
          <p className="text-[13px] text-gray-500">{qrLeft !== null ? fill(m.qrTimeLeft, { time: mmss(qrLeft) }) : m.method}</p>
          <p className="eg-n mt-1 text-[28px] font-bold tracking-tight text-[#171A17]">{info?.amountText}</p>
          <img src={qr.src} alt="QR" width={220} height={220} className="mt-3 h-[220px] w-[220px]" />
          <a href={qr.src} download="easygospa-qr.png" className="mt-3 inline-flex h-10 items-center rounded-full bg-[#EFEEE9] px-5 text-[14px] font-semibold text-[#171A17]">{m.saveQr}</a>
          {info?.channels?.length > 1 ? (
            <button type="button" onClick={() => { setQr(null); setPhase('open'); setSheet(true) }} className="mt-3 text-[13px] font-medium text-[#4C5A38]">{m.switch}</button>
          ) : null}
          {testUrl ? <a href={testUrl} className="mt-3 text-[12px] text-gray-400 underline">TEST · simulate payment</a> : null}
        </div>
        <div className="mx-4 mt-3 rounded-2xl bg-white px-5 py-4">
          <p className="text-[13px] font-semibold text-[#171A17]">{m.stepsTitle}</p>
          <ol className="mt-2 space-y-1.5 text-[13px] text-gray-500">
            {m.steps.map((step, i) => (
              <li key={i} className="flex gap-2"><span className="w-4 flex-none text-[#171A17]">{i + 1}</span>{step}</li>
            ))}
          </ol>
        </div>
      </Shell>
    )
  }

  // ——— ⑨ 付款页 ———
  const rows = [
    [m.service, info.lines],
    [m.therapist, info.therapist],
    [m.visit, info.when],
    [m.area, info.area],
  ].filter(([, value]) => (Array.isArray(value) ? value.length : value))
  return (
    <Shell lang={lang}>
      <div className="px-4 text-center">
        <p className="mt-3 text-[15px] font-semibold text-[#171A17]">{askLine}</p>
        <p className="eg-n mt-1 text-[40px] font-bold leading-tight tracking-tight text-[#171A17]">{info.amountText}</p>
      </div>
      <dl className="mx-4 mt-5 rounded-2xl bg-white px-4">
        {rows.map(([label, value], i) => (
          <div key={label} className={`flex items-start justify-between gap-4 py-3.5 text-[14px] ${i ? 'border-t border-[#EEECE7]' : ''}`}>
            <dt className="flex-none text-gray-500">{label}</dt>
            <dd className="min-w-0 text-right font-medium text-[#171A17]">
              {Array.isArray(value) ? value.map((line) => <span key={line} className="block">{line}</span>) : value}
            </dd>
          </div>
        ))}
      </dl>
      {info.channels.length ? (
        <button type="button" onClick={() => setSheet(true)} className="mx-4 mt-3 flex w-[calc(100%-2rem)] items-center justify-between rounded-2xl bg-white px-4 py-4 text-[14px]">
          <span className="text-gray-500">{m.method}</span>
          <span className="flex items-center gap-2 font-medium text-[#171A17]">
            <ChannelIcon channel={channel} />
            {m.channels[channel]}
            <ChevronRight className="h-4 w-4 text-gray-400" aria-hidden="true" />
          </span>
        </button>
      ) : null}
      {info.channels.length ? null : <p className="mx-4 mt-4 rounded-2xl bg-white px-4 py-4 text-center text-[14px] text-gray-500" role="status">{m.noChannel}</p>}
      {left !== null && info.channels.length ? <p className="eg-n mt-4 text-center text-[12px] text-gray-500">{fill(m.timeLeft, { time: mmss(left) })}</p> : null}
      {error ? <p className="mx-4 mt-3 text-center text-[13px] text-[#B4541A]" role="alert">{error}</p> : null}
      <BottomBar>
        <button
          type="button"
          onClick={pay}
          disabled={busy || !channel}
          className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full text-[16px] font-semibold text-white disabled:opacity-60"
          style={{ background: OLIVE }}
        >
          {busy ? <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" /> : null}
          {payText}
        </button>
        <p className="mt-2 text-center text-[11px] text-gray-500">{m.payee}</p>
      </BottomBar>

      {sheet ? (
        <div className="fixed inset-0 z-50 flex items-end bg-black/40" onClick={() => setSheet(false)} role="presentation">
          <div className="w-full rounded-t-[24px] bg-white px-4 pb-[max(20px,env(safe-area-inset-bottom))] pt-2" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={m.method}>
            <span className="mx-auto mb-3 block h-1 w-10 rounded-full bg-gray-300" aria-hidden="true" />
            <p className="pb-2 text-[17px] font-semibold text-[#171A17]">{m.method}</p>
            {info.channels.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => { setChannel(c); setSheet(false); setError('') }}
                className="flex w-full items-center gap-3 border-t border-[#EEECE7] py-3.5 text-left text-[15px] text-[#171A17]"
              >
                <ChannelIcon channel={c} />
                <span className="flex-1">{m.channels[c]}</span>
                <span
                  aria-hidden="true"
                  className="flex h-[22px] w-[22px] items-center justify-center rounded-full"
                  style={c === channel ? { background: OLIVE } : { border: '1.5px solid #C9CCC4' }}
                >
                  {c === channel ? <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} /> : null}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </Shell>
  )
}

function Shell({ lang, children }) {
  return (
    <main lang={lang} className="min-h-[100svh] bg-[#F4F3EF] pb-40">
      <div className="mx-auto max-w-md">
        <p className="pt-6 text-center font-serif text-[22px] text-[#4C5A38]">EasyGoSpa</p>
        {children}
      </div>
    </main>
  )
}

function BottomBar({ children }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-[#F4F3EF] via-[#F4F3EF] to-transparent px-4 pb-[max(16px,env(safe-area-inset-bottom))] pt-6">
      <div className="mx-auto max-w-md">{children}</div>
    </div>
  )
}

