import type { Faq } from '@/customer-lp/lib/faq'

// 客人广告页第七版各语言共用的零件（12-18 老板「这个要做 我们的7种语言懂吗？」）。简体 zh.ts 是母版，别的语言照它一句一句译。
// ⛔ 只在测试部署用（join-zh-check 分支、NEXT_PUBLIC_JOIN_ZH_CHECK=1）；正式站 /book、/tl/book 还是第二版。
// 译法规矩（主窗口 12-18 转老板）：App 里的叫法照 App 自己的词条（开工码、加钟、合作、分享邀请卡、钱包、提现、立即上门、预约上门……）；
//   服务范围写全菲律宾、不写马尼拉；不把技师写成挑货物（英文不用 pick / choose your therapist / browse therapists）；
//   推荐那块说「通过你的链接注册的客人或技师」，不说好友；小字规则、₱ 金额、手续费 ₱15 跟中文一模一样。

export const faq = (id: string, q: string, a: string): Faq => ({ id, q, a, group: 'booking' })

/** App 截图名（放在 public/images/book/<语言>/，各语言同一套名字）。12-18 主窗口拍好英、繁、韩、日、越、泰六套（work/book-1217/app-shots/<语言>/），
 *  转成 600 宽 webp，一律带 -1218 新文件名（.ph 图片缓存 7 天，原名覆盖老板会一直看到旧图）。他加禄语没有 App，用英文那套。
 *  首页是不登录拍的真实首页；详情起是 Mia 示例单；开工码那张照中文 story-code-mark 加了同样的金框。
 *  英文目录里不带 -1218 的 8 张是之前的占位图，已经不用了，没删。 */
export const SHOTS = {
  nearby: 'story-nearby-1218',
  detail: 'story-detail-1218',
  life: 'story-life-1218',
  intro: 'story-intro-1218',
  pick: 'story-pick-1218',
  now: 'story-now-1218',
  pay: 'story-paysheet-1218',
  onway: 'story-onway-1218',
  code: 'story-code-mark-1218',
  timer: 'story-timer-1218',
}

/** 推荐七步的示例图（英文、他加禄语用）：英文 App 那七张（招技师英文页 /join 同一套），顺序跟中文那七张一样 */
export const REFER_SHOTS_EN = [
  '/images/lpc1218/join/refer-share.webp',
  '/images/lpc1218/join/refer-card.webp',
  '/images/lpc1218/join/refer-signed.webp',
  '/images/lpc1218/join/refer-booked.webp',
  '/images/lpc1218/join/refer-1.webp',
  '/images/lpc1218/join/refer-3.webp',
  '/images/lpc1218/join/refer-7.webp',
]

/** 推荐七步的示例图：主窗口 12-18 拍的各语言 App 截图（繁体、韩、日、越、泰），顺序跟中文那七张一样；
 *  分享按钮、Carl（已注册）、Lia（已下单）三张加了金框，规格照中文那三张。换图一律用新文件名（.ph 图片缓存 7 天） */
export const referShots = (dir: string) =>
  ['share', 'card', 'signed', 'booked', 'banner', 'orders', 'withdraw'].map((n) => `/images/lpc1218/book/${dir}/refer-${n}-1218.webp`)
