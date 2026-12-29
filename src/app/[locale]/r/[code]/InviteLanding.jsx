import { headers } from "next/headers";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { alternatesFor, languageOf } from "@/i18n/routing";
import { ReferralContent } from "./ReferralContent";
import { APP_STORE_URL, IOS_APP_ID, PACKAGE, isOnAppStore, isOnGooglePlay, playStoreUrl } from "@/lib/appStores.mjs";
import { inviteCard } from "@/lib/shareImage";
import { THERAPIST_FROM } from "@/lib/therapistPay";
import styles from "./invite.module.css";

// 邀请落地页的版面和分享信息，两页共用：
//   /r/<码>    邀请客人（kind = customer）
//   /join/<码> 邀请技师（kind = therapist）
// 2026-12-03 老板看完定稿图「照这张做」（邀请卡-照片版-定稿-1203）：聊天预览卡换成照片版邀请卡，点进来这页重排。
// 语言：网址不带语言就是英文；App 里用中文的人分享的链接带 ?l=zh，出简体中文（src/middleware.js 在里面换，地址栏不变）。
// 交给 App 的差别只有一个 j=1：谷歌商店那串写 r=<码>&j=1，打开 App 用 easygospa://r/<码>?j=1
//   （现在的安卓包只认 /r/，所以技师邀请也走 r，靠 j=1 区分）。苹果剪贴板写的是 /join/<码> 整条网址，不带 ?l=zh。
const SITE = "https://www.easygospa.com";

const KINDS = {
  customer: { path: "/r", query: "", referrer: "" },
  therapist: { path: "/join", query: "?j=1", referrer: "&j=1" },
};

const parseCode = (raw) => (/^[A-Za-z0-9]{3,16}$/.test(String(raw || "")) ? String(raw).toUpperCase() : "");

export async function inviteMetadata({ params, kind }) {
  const { locale, code: raw } = await params;
  const { path } = KINDS[kind];
  const code = parseCode(raw);
  const url = code ? `${SITE}${path}/${code}` : SITE;
  // 聊天软件（脸书、Messenger）按这里写的网址再去抓一遍，中文的要带 ?l=zh，不然抓回来的是英文卡
  const shareUrl = code && locale === "zh-Hans" ? `${url}?l=zh` : url;
  const onAppStore = await isOnAppStore();
  const t = await getTranslations({ locale, namespace: "referral" });
  const title = t(`${kind}.shareTitle`);
  // 卡片标题下那一行小字（老板 2026-12-15「可以」）：12-03 定过「只有图和一行标题，不写介绍」，
  // 可脸书不让这一行空着——不写它就从页面最底下的页脚抓一句「EasyGoSpa brings professional massage to you…」，
  // 技师邀请卡上就成了对客人说的话。现在客人、技师各写一行，跟卡片图上那三格一个意思，不加新说法。
  const description = t(`${kind}.shareDesc`, { from: THERAPIST_FROM });
  const card = inviteCard(kind, locale);
  return {
    title: { absolute: title },
    description,
    ...(code ? { alternates: { ...alternatesFor(locale, `${path}/${code}`), canonical: shareUrl } } : {}),
    robots: { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: "EasyGoSpa",
      locale: languageOf(locale).og,
      url: shareUrl,
      title,
      description,
      images: [card],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [card.url],
    },
    ...(onAppStore ? { itunes: { appId: IOS_APP_ID, appArgument: kind === "therapist" && code ? `easygospa://r/${code}?j=1` : url } } : {}),
  };
}

export async function InviteLanding({ params, kind }) {
  const { locale, code: raw } = await params;
  const { path, query, referrer } = KINDS[kind];
  setRequestLocale(locale);
  const code = parseCode(raw);
  const playUrl = playStoreUrl(code ? `r=${code}${referrer}&utm_source=referral` : "utm_source=referral");
  // Chrome 的 intent 链接：装了 App 就打开 App 的 easygospa://r/<码>（邀请技师的后面带 ?j=1），没装就去带码的商店页
  const intentUrl = code ? `intent://r/${code}${query}#Intent;scheme=easygospa;package=${PACKAGE};S.browser_fallback_url=${encodeURIComponent(playUrl)};end` : "";

  const userAgent = (await headers()).get("user-agent") || "";
  const ios = /iPhone|iPad|iPod/i.test(userAgent);
  const [onAppStore, onGooglePlay] = await Promise.all([isOnAppStore(), isOnGooglePlay()]);

  // 照片和手机截图都是装饰，读屏跳过
  return (
    <main className={styles.page} data-ios={ios && onAppStore && code ? "" : undefined}>
      <span data-nav-over-dark hidden />
      <div className={styles.photo} aria-hidden="true">
        <img src="/global/photos/team-rated.webp" alt="" fetchPriority="high" />
      </div>
      <div className="absolute left-[48%] top-[190px] hidden w-[290px] rounded-[44px] bg-[#111] p-[11px] shadow-[0_30px_70px_rgba(0,0,0,.55),inset_0_0_0_2px_#333] xl:block" aria-hidden="true">
        <img src="/global/photos/app-welcome.webp" alt="" className="block w-full rounded-[34px]" />
      </div>
      <ReferralContent
        kind={kind}
        code={code}
        iosFromServer={ios}
        androidFromServer={/Android/i.test(userAgent)}
        onAppStore={onAppStore}
        onGooglePlay={onGooglePlay}
        playUrl={playUrl}
        intentUrl={intentUrl}
        appStoreUrl={APP_STORE_URL}
        link={code ? `${SITE}${path}/${code}` : ""}
        openAppUrl={code ? `easygospa://r/${code}${query}` : ""}
      />
    </main>
  );
}
