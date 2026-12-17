import QRCode from 'qrcode'
import BrandMark from '@/customer-lp/components/site/BrandMark'
import Reveal from '@/customer-lp/components/site/Reveal'
import StoreBadges from '@/customer-lp/components/StoreBadges'
import { getT } from '@/customer-lp/i18n'
import type { Lang } from '@/customer-lp/i18n/core'
import { SITE_URL, appHref, storesLive } from '@/customer-lp/lib/site'

// 飘着的小莲花的位置（模版原来是星星）
const FLOATS = [0, 1, 2, 3, 4, 5, 6, 7]

// 每页收尾的下载区（id="get"：顶栏「下载 App」和手机底部按钮都指到这里）。
// 照 easygospa.com 的绿色大横幅（模版的促销条位置）：大字、哪个商店能下、两个商店按钮、电脑上加二维码。
// via：客人广告页 /book 用（12-17），按钮和二维码都走 /app?from=记号，见 StoreBadges
export default async function GetApp({ title, lang = 'en', via }: { title?: string; lang?: Lang; via: string }) {
  const t = getT(lang).getApp
  const { play: PLAY_LIVE, apple: APPLE_LIVE } = await storesLive()
  const anyStoreLive = PLAY_LIVE || APPLE_LIVE
  // 哪个商店开了就只说哪个能下，没开的写「即将上架」，不说过头
  const storeLine = PLAY_LIVE && APPLE_LIVE ? t.storeBoth : PLAY_LIVE ? t.storePlay : APPLE_LIVE ? t.storeApple : t.storeNone
  const [scan1, scan2] = t.scan(PLAY_LIVE && APPLE_LIVE ? t.phoneBoth : PLAY_LIVE ? t.phonePlay : t.phoneApple)
  const qrSvg = anyStoreLive ? await QRCode.toString(`${SITE_URL}${appHref(via, lang)}`, { type: 'svg', margin: 0, color: { dark: '#202624', light: '#ffffff' } }) : ''
  return (
    <section id="get" className="eg-getapp relative py-14 md:py-20 overflow-hidden bg-gradient-to-br from-[#7B8A63] via-[#64734F] to-[#3E4A2E] scroll-mt-20">
      <div className="eg-desk absolute inset-0 pointer-events-none" aria-hidden="true">
        {FLOATS.map((i) => (
          <span key={i} className="eg-float absolute" style={{ left: `${10 + i * 11}%`, top: `${20 + (i % 3) * 25}%`, animationDelay: `${i * 0.8}s` }}>
            <BrandMark size={30} tone="light" className="opacity-50" />
          </span>
        ))}
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <Reveal y={50} duration={1} className="space-y-6">
          <h2 className="eg-title eg-title-dark text-[42px] leading-tight md:text-7xl lg:text-8xl text-white mb-4" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.35)' }}>
            {title ?? t.title}
          </h2>
          <p className="text-lg md:text-xl font-semibold text-white">{storeLine}</p>
          <div className="eg-badges-row flex justify-center pt-4">
            <StoreBadges placement="closing" lang={lang} via={via} />
          </div>
          {qrSvg ? (
            <div className="hidden md:flex items-center justify-center gap-4 pt-2">
              <div className="w-24 h-24 rounded-xl bg-white p-2 shadow-lg" dangerouslySetInnerHTML={{ __html: qrSvg }} />
              <p className="text-sm text-white/85 text-left">
                {scan1}
                <br />
                {scan2}
              </p>
            </div>
          ) : null}
          <div className="eg-desk-flex flex justify-center items-center gap-4 pt-4" aria-hidden="true">
            <div className="w-16 h-0.5 bg-white/30" />
            <BrandMark size={34} tone="light" className="opacity-60" />
            <div className="w-16 h-0.5 bg-white/30" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
