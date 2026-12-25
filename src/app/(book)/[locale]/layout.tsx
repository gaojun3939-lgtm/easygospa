import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { preloadFonts, siteFonts } from '@/fonts/preload'
import { localeMetadata } from '@/i18n/localeMetadata'
import { routing } from '@/i18n/routing'
import { siteSchema } from '@/lib/schema'
import JsonLd from '@/components/site/JsonLd'
import MetaPixel from '@/components/MetaPixel'
import { BOOK_CSS } from '@/customer-lp/bookCss.generated'

// 客人广告页（/book、/tl/book、/zh-hans/book……）自己的外框（12-25 老板「接着做」，要更快出来）。
// 原来跟官网别的页共用一个外框，菜单、页脚、下单窗口、我的订单这些程序和全站文字都要下，这一页却一样不显示。
// 现在只带这一页用得到的：脸书统计 + 归因（MetaPixel）、公司资料（JsonLd）、字体，样式直接写在网页里（scripts/build-book-css.mjs 打包前算好）。
// 改样式照旧改 lp.css、site.css、globals.css，别在这里 import 样式文件——一 import 又变成单独下的文件。

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return localeMetadata((await params).locale)
}

export default async function BookLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  preloadFonts(siteFonts(locale))
  return (
    <html lang={locale} className="gaSerif gaSans" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: BOOK_CSS }} />
      </head>
      <body className="geistSans geistMono antialiased">
        <JsonLd items={await siteSchema(locale)} />
        <MetaPixel />
        {children}
      </body>
    </html>
  )
}
