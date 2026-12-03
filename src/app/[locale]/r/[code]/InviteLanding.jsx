import { headers } from "next/headers";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { alternatesFor, languageOf } from "@/i18n/routing";
import { OpenApp } from "./OpenApp";
import { ReferralContent } from "./ReferralContent";
import { APP_STORE_URL, IOS_APP_ID, PACKAGE, isOnAppStore, isOnGooglePlay, playStoreUrl } from "@/lib/appStores.mjs";
import { OG_IMAGE, TWITTER_IMAGE } from "@/lib/shareImage";

// 邀请落地页的版面和分享信息，两页共用：
//   /r/<码>    邀请客人（kind = customer）
//   /join/<码> 邀请技师（kind = therapist，2026-12-03 老板「一次做完」：图片不动，只换字）
// 交给 App 的差别只有一个 j=1：谷歌商店那串写 r=<码>&j=1，打开 App 用 easygospa://r/<码>?j=1
//   （现在的安卓包只认 /r/，所以技师邀请也走 r，靠 j=1 区分）。苹果剪贴板写的是 /join/<码> 整条网址。
const SITE = "https://www.easygospa.com";
// 2026-11-09 多语言：标题和介绍在 src/messages/<语言>/referral.json。推荐链接本身（复制给 App 读的、苹果横幅带的）不带语言前缀，App 认的就是这个
const BRAND = "EasyGoSpa";

const KINDS = {
  customer: { path: "/r", own: "", query: "", referrer: "" },
  therapist: { path: "/join", own: "therapist.", query: "?j=1", referrer: "&j=1" },
};

const parseCode = (raw) => (/^[A-Za-z0-9]{3,16}$/.test(String(raw || "")) ? String(raw).toUpperCase() : "");

export async function inviteMetadata({ params, kind }) {
  const { locale, code: raw } = await params;
  const { path, own } = KINDS[kind];
  const code = parseCode(raw);
  const url = code ? `${SITE}${path}/${code}` : SITE;
  const onAppStore = await isOnAppStore();
  const t = await getTranslations({ locale, namespace: "referral" });
  const title = t(`${own}shareTitle`, { brand: BRAND });
  const description = t(`${own}description`);
  return {
    title: { absolute: title },
    description,
    ...(code ? { alternates: alternatesFor(locale, `${path}/${code}`) } : {}),
    robots: { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: "EasyGoSpa",
      locale: languageOf(locale).og,
      url,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [TWITTER_IMAGE],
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
  const intentUrl = `intent://r/${code}${query}#Intent;scheme=easygospa;package=${PACKAGE};S.browser_fallback_url=${encodeURIComponent(playUrl)};end`;

  const userAgent = (await headers()).get("user-agent") || "";
  const [onAppStore, onGooglePlay] = await Promise.all([isOnAppStore(), isOnGooglePlay()]);

  // 2026-11-12 老板「这个太丑了吧」→ 照效果图重做：深色底，跟新分享图同一个画面。
  // 电脑：整幅 Mia（11 号，首屏片子封面那帧）铺满、左边压暗放字，中间一部 App 手机（宽屏才放，窄了会挡字）；
  // 手机：上面 Mia 照片，下面字和按钮。照片和手机截图都是装饰，读屏跳过。
  return (
    <main className="relative min-h-[100svh] overflow-hidden bg-[#0E0E0C] text-white">
      <span data-nav-over-dark hidden />
      {onGooglePlay ? <OpenApp intentUrl={intentUrl} code={code} /> : null}
      <div className="relative h-[60svh] md:hidden" aria-hidden="true">
        <img src="/global/photos/team-rated.webp" alt="" className="h-full w-full object-cover object-[100%_0%]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0E0E0C] to-transparent" />
      </div>
      <div className="absolute inset-0 hidden md:block" aria-hidden="true">
        <img src="/global/photos/team-rated.webp" alt="" className="h-full w-full object-cover object-[100%_0%]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,14,12,.95)_0%,rgba(14,14,12,.88)_36%,rgba(14,14,12,.45)_56%,rgba(14,14,12,0)_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0E0E0C]/70 to-transparent" />
      </div>
      <div className="absolute left-[48%] top-[190px] hidden w-[290px] rounded-[44px] bg-[#111] p-[11px] shadow-[0_30px_70px_rgba(0,0,0,.55),inset_0_0_0_2px_#333] xl:block" aria-hidden="true">
        <img src="/global/photos/app-welcome.webp" alt="" className="block w-full rounded-[34px]" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-20 -mt-24 md:mt-0 md:pt-40 lg:px-8 xl:pt-44">
        <ReferralContent
        kind={kind}
        code={code}
        iosFromServer={/iPhone|iPad|iPod/i.test(userAgent)}
        androidFromServer={/Android/i.test(userAgent)}
        onAppStore={onAppStore}
        onGooglePlay={onGooglePlay}
        playUrl={playUrl}
        appStoreUrl={APP_STORE_URL}
        link={code ? `${SITE}${path}/${code}` : ""}
        openAppUrl={code ? `easygospa://r/${code}${query}` : ""}
        />
      </div>
    </main>
  );
}
