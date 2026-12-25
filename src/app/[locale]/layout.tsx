import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { preloadFonts, siteFonts } from "@/fonts/preload";
import Navbar from "@/components/navbar";
import BookingModal from "@/components/BookingModal";
// 悬浮 WhatsApp 球已撤(老板 2026-07-21:别把要下单的人引去聊天),入口收进页脚社交图标。
import CustomerOrders from "@/components/CustomerOrders";
import MetaPixel from "@/components/MetaPixel";
import Footer from "@/components/site/Footer";
import TabBar from "@/components/site/TabBar";
import ChromeGate from "@/components/site/ChromeGate";
import JsonLd from "@/components/site/JsonLd";
import { siteSchema } from "@/lib/schema";
import { routing } from "@/i18n/routing";
import { localeMetadata } from "@/i18n/localeMetadata";
import { LOTUS_CSS } from "@/components/site/home/homeCss.generated";
import { CLIENT_NAMESPACES } from "@/i18n/namespaces";
// 样式别在这里 import：首页的写在网页里（components/site/home/HomeCss.jsx），别的页在 (inner)/layout.tsx

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// 每页都有的标题、介绍、分享图：客人广告页（(book)/[locale]）也用，所以放在 localeMetadata.ts
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return localeMetadata((await params).locale);
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  preloadFonts(siteFonts(locale));
  const messages = await getMessages();
  const schema = await siteSchema(locale);
  const clientMessages = Object.fromEntries(CLIENT_NAMESPACES.map((name) => [name, messages[name] || {}]));

  return (
    <html lang={locale} className="gaSerif gaSans" suppressHydrationWarning>
      <body className="geistSans geistMono antialiased">
        {/* 招牌旁边的莲花（BrandMark 的 --eg-lotus）写进网页，跟字一起出来 */}
        <style href="eg-lotus" precedence="default">{LOTUS_CSS}</style>
        {/* 预热兜底:页面刚加载、React 还没接管时,带 data-open-booking 的按钮
            也能被这条原生监听接住(先记 flag,Navbar 挂载后补开弹窗)。 */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('[data-open-booking]'):null;if(t){window.__egOpenBooking=true;try{window.dispatchEvent(new CustomEvent('open-booking-modal'))}catch(err){}}});"
          }}
        />
        <JsonLd items={schema} />
        <NextIntlClientProvider locale={locale} messages={clientMessages} timeZone="Asia/Manila">
          <MetaPixel />
          {/* 12-01 找朋友付付款页 /pay/<链接号> 不放菜单和页脚（ChromeGate） */}
          <ChromeGate>
            <Navbar />
          </ChromeGate>
          {children}
          <ChromeGate>
            <Footer />
          </ChromeGate>
          {/* 11-15 手机底部浮起来的一排（照我们 App 的底栏），电脑上不出现 */}
          <TabBar />
          {/* ChatBot 暂时下架:LLM 接口未接通,且菜单数据为模板假数据;AI 阶段接真模型后再恢复 */}
          <BookingModal />
          <CustomerOrders />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
