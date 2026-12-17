'use client';

import { useEffect } from 'react';
import { captureAdAttribution } from '@/lib/adAttribution.mjs';
import { trackMetaEvent as trackEvent } from '@/lib/metaPixelTrack';
import { isFriendPayPath } from '@/lib/friendPay.mjs';
import { isCustomerBookPath, isLiveHost, stripLocale } from '@/lib/customerLanding.mjs';

// Meta Pixel(批A 投流引擎的旁路眼睛):记录官网访客与下单动作,回传 Meta 让广告越投越准,
// 并为将来"追官网来过没下单的人"攒受众。
// ⚠ 2026-07-28 加第二件职责:进站抓自家归因标记(fbclid / utm_*)。
//   Pixel 只让 Meta 那边看得见;我们自己系统能不能算清"这单从哪来",全靠 captureAdAttribution。
//   老板原话:花 ₱1,265 出 1 单,连那单是不是广告带来的都说不清——链子从这里补。
//   两件事互不依赖:没配像素 ID 时归因照抓。
const PIXEL_ID = String(process.env.NEXT_PUBLIC_META_PIXEL_ID || '').trim();

// 打枪那一下搬去了 @/lib/metaPixelTrack(纯 JS,好让验收脚本 import 真函数)。
// 这里 re-export,现有 import 路径全都不动。
export { trackMetaEvent, identifyMetaUser } from '@/lib/metaPixelTrack';

// 2026-12-01 找朋友付付款页 /pay/<链接号>：链接号不进统计（不进我们的底稿、也不往 Meta 报），这一页两件事都不跑
// 2026-12-18 给客人的广告页 /book：照 easygospa.ph，只在正式域名记（预览网址、本机都不记，免得各窗口测试时往老板的广告数据里报假的打开）
const skipHere = () => {
  if (typeof window === 'undefined') return false;
  const path = stripLocale(window.location.pathname);
  if (isFriendPayPath(path)) return true;
  return isCustomerBookPath(path) && !isLiveHost(window.location.hostname);
};

export default function MetaPixel() {
  useEffect(() => {
    if (skipHere()) return;
    // 归因抓取:每次进站跑一次,先到先得(第一次把客人带来的那条广告算功劳)
    try { captureAdAttribution(); } catch { /* 埋点绝不能拖累页面 */ }
    // 没配像素时这一枪也要记进我们自己的底稿——底稿的意义就是"像素不管用了我们还有数"。
    // 配了像素的情况走下面那个 effect(要等 fbq('init') 之后才能 track)。
    if (!PIXEL_ID) trackEvent('PageView');
  }, []);

  useEffect(() => {
    if (!PIXEL_ID || typeof window === 'undefined' || window.fbq || skipHere()) return;
    const n = function (...args) { n.callMethod ? n.callMethod(...args) : n.queue.push(args); };
    n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    window.fbq = n; window._fbq = n;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
    window.fbq('init', PIXEL_ID);
    // 走 trackEvent 而不是直接 fbq:这样这一枪也会抄一份进我们自己的底稿
    trackEvent('PageView');
  }, []);
  return null;
}
