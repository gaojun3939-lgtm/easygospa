import { languageOf, localePath, SITE } from "@/i18n/routing";
import { OG_IMAGE, TWITTER_IMAGE } from "@/lib/shareImage";

// 每一页发到 WhatsApp、脸书、推特里那张小卡片上的字：用这一页自己的标题和介绍。
// 页面不写的话，用的是外框 localeMetadata 里首页那句（12-29 查到价格、服务范围、联系我们等九种页都这样，看不出发的是哪一页）。
export function shareMeta(locale, path, title, description) {
  const full = title.includes("EasyGoSpa") ? title : `${title} | EasyGoSpa`;
  return {
    openGraph: { title: full, description, url: `${SITE}${localePath(locale, path)}`, siteName: "EasyGoSpa", images: [OG_IMAGE], locale: languageOf(locale).og, type: "website" },
    twitter: { card: "summary_large_image", title: full, description, images: [TWITTER_IMAGE] },
  };
}
