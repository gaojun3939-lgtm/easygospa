import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { OG_IMAGE, TWITTER_IMAGE } from "@/lib/shareImage";
import { languageOf, SITE } from "@/i18n/routing";

// 每种语言每一页都有的标题、介绍、分享图、网站验证。两个外框用同一份：
// 官网各页 app/[locale]/layout.tsx、客人广告页 app/(book)/[locale]/layout.tsx。
export async function localeMetadata(locale: string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: {
      default: t("site.title"),
      template: "%s | EasyGoSpa",
    },
    description: t("site.description"),
    keywords: t("site.keywords"),
    authors: [{ name: "EasyGoSpa" }],
    creator: "EasyGoSpa",
    publisher: "EasyGoSpa",
    // 每页自己写正式网址和七种语言的网址（alternatesFor），这里不写，免得没写的页面被当成首页
    openGraph: {
      title: t("site.ogTitle"),
      description: t("site.ogDescription"),
      siteName: "EasyGoSpa",
      images: [OG_IMAGE],
      locale: languageOf(locale).og,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t("site.twitterTitle"),
      description: t("site.twitterDescription"),
      images: [TWITTER_IMAGE],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      // Meta 域名验证(老板 2026-07-20):证明 easygospa.com 归属,投流/像素的前置条件。
      other: {
        "facebook-domain-verification": "wk56gls7xghwf0rpfv57imh1zdp6ey",
        // ChatGPT 商家后台的网站归属验证(2026-12-29):公开记号，不是钥匙；验证过后也别删，可能复查。
        "business-profile-verification": "_hsl0uPwokprUZnH7LdYDdjp-HKtZbwrfkMn0VqWAvo",
      },
    },
    metadataBase: new URL(SITE),
    // 苹果手机会把页脚的公司注册号当电话自动加链接，页面对不上，整段重新渲染（2026-11-04 模拟器查到）。电话都是自己写的链接，不受影响
    formatDetection: { telephone: false },
  };
}
