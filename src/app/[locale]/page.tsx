import { getTranslations, setRequestLocale } from "next-intl/server";
import { loadServiceCats, massageFrom } from "@/lib/serviceCats";
import { appSchema, faqSchema } from "@/lib/schema";
import { APP_STORE_URL, isOnAppStore, isOnGooglePlay, playStoreUrl } from "@/lib/appStores.mjs";
import { appQrSvg } from "@/lib/appQr.mjs";
import { alternatesFor, SITE } from "@/i18n/routing";
import ClientText from "@/components/site/ClientText";
import Hero from "@/components/site/home/Hero";
import Seal from "@/components/site/home/Seal";
import WhyChoose from "@/components/site/home/WhyChoose";
import Services from "@/components/site/home/Services";
import Stats from "@/components/site/home/Stats";
import Journeys from "@/components/site/home/Journeys";
import Included from "@/components/site/home/Included";
import Standard from "@/components/site/home/Standard";
import AppBanner from "@/components/site/home/AppBanner";
import Areas from "@/components/site/home/Areas";
import JoinTeam from "@/components/site/home/JoinTeam";
import GoodToKnow from "@/components/site/home/GoodToKnow";
import Ways from "@/components/site/home/Ways";
import QuickCard from "@/components/site/home/QuickCard";
import JsonLd from "@/components/site/JsonLd";
import { FAQ_KEYS, FAQ_VALUES } from "@/components/site/home/faqKeys";
import { HERO_CUT, HERO_FACES } from "@/components/site/siteCss.generated";
import { homeFonts } from "@/fonts/preload";

// 首页（2026-11-10 老板：用建站模版 serinity 当骨架，模版首页每一块都留着，按原顺序，只换成我们的内容）。
// 模版顺序：首屏+圆章 → 为什么选我们 → 项目 → 大图数字 → 横走卡片 → 横走图标 → 标准 → 横幅 → 品牌条 → 评价。
// 首屏 2026-11-11 换成整屏开场片 + 下载 App（老板「官网顶部显示的就说 app」），模版的三张轮播去掉。
// 三大类入口上写着后台真价的起步价（Xendit 审核要一眼看到价格）；每 60 秒最多重算一次，读不到后台时继续给上一次的页面（lib/publicServiceMenu.mjs）。
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { alternates: alternatesFor(locale, "/") };
}

type MenuService = { durationOptions?: { durationMinutes?: number; price?: number }[] };
type ServiceCat = { id: string; title: string; sub: string; price: string; img: string; alt: string; pos?: string; services: MenuService[] };

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [cats, tb, app, faq, onPlay, onApple] = await Promise.all([
    loadServiceCats(locale) as Promise<ServiceCat[]>,
    getTranslations({ locale, namespace: "beauty" }),
    appSchema(locale),
    faqSchema(locale, FAQ_KEYS, FAQ_VALUES),
    isOnGooglePlay(),
    isOnAppStore(),
  ]);
  // 大图那块写的是「60 分钟按摩」的起步价：只看按摩，60 分钟里最便宜的一档
  const fromPrice = massageFrom(cats);
  // 电脑上扫码：/app 按手机系统跳对应商店（两家都没上架就不出二维码）
  const qrSvg = onPlay || onApple ? await appQrSvg(SITE) : "";

  return (
    <ClientText namespaces={["home"]}>
      {/* 大标题的字体直接写进网页，不用等单独的文件 */}
      <style href={`eg-hero-${locale}`} precedence="default">{HERO_FACES[locale]}</style>
      {/* 英文、越南文大标题的字体提前下。写成标签、不用 preloadFonts()：那样别的页面预读首页时也会跟着下载 */}
      {(HERO_CUT.includes(locale) ? [] : homeFonts(locale)).map((f) => <link key={f} rel="preload" as="font" type="font/woff2" crossOrigin="" href={`/fonts/${f}`} />)}
      {/* 首屏的封面图先下；手机、电脑各下各的那张 */}
      <link rel="preload" as="image" type="image/webp" href="/global/video/hero-m.webp" media="(max-width: 768px)" fetchPriority="high" />
      <link rel="preload" as="image" type="image/webp" href="/global/video/hero-d.webp" media="(min-width: 769px)" fetchPriority="high" />
      <JsonLd items={[app, faq]} />
      {/* eg-home：手机版「像我们 App」的样式都挂在它下面（site.css 末尾，只在 768 以下生效） */}
      <main className="eg-home">
        <div className="relative">
          <Hero onPlay={onPlay} onApple={onApple} playHref={playStoreUrl("utm_source=website&utm_medium=hero")} appleHref={APP_STORE_URL} qrSvg={qrSvg} />
          <Seal />
        </div>
        {/* 11-15 手机上首屏下面一张白卡（三个数 + 身体需要什么），电脑上不出现 */}
        <QuickCard fromPrice={fromPrice} />
        <div className="bg-[#FDFCF9] relative">
          <WhyChoose />
          {/* 11-12 老板「官网里面 没有看到 门店下单啊？」→ 上门 / 到店两种方式，到店进门店页 */}
          <Ways />
          {/* 浏览器端只要入口上的字和图，不把 21 个项目整份塞过去 */}
          <Services cats={cats.map(({ id, title, sub, price, img, alt, pos }) => ({ id, title, sub, price, img, alt, pos }))} hotel={{ title: tb("hotel.title"), text: tb("hotel.text"), alt: tb("hotel.alt") }} />
          <Stats fromPrice={fromPrice} />
        </div>
        <Journeys />
        <Included />
        <div className="bg-[#FDFCF9] relative">
          <Standard />
          <AppBanner onPlay={onPlay} onApple={onApple} playHref={playStoreUrl("utm_source=website&utm_medium=home")} appleHref={APP_STORE_URL} qrSvg={qrSvg} />
          <Areas />
          <JoinTeam />
          <GoodToKnow />
        </div>
      </main>
    </ClientText>
  );
}
