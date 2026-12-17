import { Inter, Newsreader, Noto_Sans_Thai, Noto_Serif_Thai, Pinyon_Script, Playfair_Display } from 'next/font/google'
import { notFound } from 'next/navigation'
import BookAdTrack from './components/BookAdTrack'
import type { Lang } from './i18n/core'
import { HREFLANG } from './i18n/core'
import BookView3 from './views/BookView3'
import { BOOK3 } from './views/book3'
import './lp.css'

// 官网上的「给客人的广告页」（12-18 主窗口转老板「这个要做 我们的7种语言懂吗？放在官网跟ph里面」，窗口 5 搬）。
// 整页照 easygospa.ph 客人广告页第七版（窗口 8 的 b0d6870，join-zh-check）一模一样：代码在 src/customer-lp/，样式 lp.css 是 .ph 的 globals.css
// （去掉 Tailwind 那两行，官网自己的 globals.css 已经有）。只在这一页加载，这一页的链接都是整页打开，不会带到官网别的页。

// 字体照 .ph（RootShell.tsx）：标题 Playfair Display、正文 Inter、首屏大标题 Newsreader，泰文落到 Noto；落款手写体只在信纸用（信现在不显示）
const playfair = Playfair_Display({ subsets: ['latin', 'latin-ext', 'vietnamese'], weight: ['400', '500'], style: ['normal', 'italic'], display: 'swap' })
const inter = Inter({ subsets: ['latin', 'latin-ext', 'vietnamese'], display: 'swap' })
const newsreader = Newsreader({ subsets: ['latin', 'latin-ext', 'vietnamese'], weight: ['400', '500', '600'], display: 'swap' })
const signature = Pinyon_Script({ subsets: ['latin'], weight: '400', display: 'swap', preload: false })
const thSans = Noto_Sans_Thai({ subsets: ['thai'], display: 'swap', preload: false })
const thSerif = Noto_Serif_Thai({ subsets: ['thai'], weight: ['400', '500'], display: 'swap', preload: false })

// .ph 把字体名挂在 <html> 上（--font-pf 这些），lp.css 的 :root 再拿它们拼字体；官网的 <html> 归全站外框，
// 所以在这一页里直接把同名的变量写到 :root 上，lp.css 一个字不用改
const fontVars = `:root{--font-pf:${playfair.style.fontFamily};--font-inter:${inter.style.fontFamily};--font-nr:${newsreader.style.fontFamily};--font-sig:${signature.style.fontFamily};--font-th-sans:${thSans.style.fontFamily};--font-th-serif:${thSerif.style.fontFamily}}`

// .ph 的 <html> 带 data-hero="in"（顶栏样式看它），浮出动效要先在 <html> 加 motion（4 秒内动效没接上就全部直接显示）——照 .ph RootShell 的那段
const htmlScript = `try{var d=document.documentElement;d.setAttribute('data-hero','in');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion');setTimeout(function(){if(!window.__motionReady)d.classList.remove('motion')},4000)}}catch(e){}`

/** 读 App 价目要的两项设置（官网 Vercel 里要补上，见 lib/appData.ts）；没有就当这页不存在，不显示写死的价钱，也不让整站打包失败 */
const hasAppData = () => Boolean(process.env.APP_SUPABASE_URL && process.env.APP_SUPABASE_PUBLISHABLE_KEY)

export default function BookPage({ lang }: { lang: Lang }) {
  if (!hasAppData()) notFound()
  return (
    // eg-lp：官网 site.css 有两条全站标题规矩（中日韩泰标题字距、手机上 .eg-title 改粗体），靠这个类名跳过这一页
    <div lang={HREFLANG[lang]} className="eg-lp">
      <style dangerouslySetInnerHTML={{ __html: fontVars }} />
      <script dangerouslySetInnerHTML={{ __html: htmlScript }} />
      <BookView3 lang={lang} copy={BOOK3[lang]} />
      <BookAdTrack />
    </div>
  )
}
