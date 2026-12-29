"use client";

// 邀请页的正文和按钮（2026-12-03 照定稿图「邀请卡-照片版-定稿-1203」第 ③ 格重排）。
// 大标题 → 一行小字 → 8 个特色小框 → 活动一条 → 大按钮 →「邀请会自动记上，不用填码」。
// 按钮跳哪、码怎么带，跟原来一样：
//   安卓：装了 App 打开 App（带码），没装去带码的谷歌商店页；
//   苹果：先把邀请链接写进剪贴板再去 App Store，App 第一次打开时读；装了 App 的点最下面「打开 EasyGoSpa」（不自动跳：没装时 Safari 会报错）；
//   电脑：认不出是哪种手机，还是谷歌、苹果两个商店按钮。没上架的按钮写「即将上线」、不能点。
// 老板 11-12「记下有多少人点开、有多少人点了下载」：点开记 ReferralView，点下载 / 打开 App 记 ReferralDownload（只进我们自己的库，不发 Meta）。
// 文字在 src/messages/<语言>/referral.json；Google Play、App Store 是商店名字，不翻译
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import BrandMark from "@/components/BrandMark";
import { AppleLogo, PlayLogo } from "@/components/site/StoreLogos";
import { logOwnEvent } from "@/lib/metaPixelTrack";
import { THERAPIST_FROM } from "@/lib/therapistPay";
import { InviteIcon } from "./inviteIcons";
import styles from "./invite.module.css";

const BRAND = "EasyGoSpa";
const POINTS = {
  customer: [["therapist", "person"], ["time", "clock"], ["pay", "pay"], ["place", "home"], ["licensed", "badge"], ["verified", "id"], ["photos", "star"], ["track", "route"]],
  therapist: [["hours", "clock"], ["distance", "pin"], ["sameDay", "calendar"], ["nightFee", "moon"], ["picked", "heart"], ["free", "free"], ["photo", "camera"], ["help", "shield"]],
};
// 大标题：简体、繁体是做好的图；别的语言用网页字，按字数给一个不折行的最大字号（手机宽度的百分之几）
const TITLE_IMAGE = { "zh-Hans": "zh-hans", "zh-Hant": "zh-hant" };
const TITLE_FIT = { customer: { en: "12.6vw", ja: "11.8vw", vi: "11.6vw" }, therapist: { en: "10.6vw", ja: "11.8vw" } };

// 新写法写不进剪贴板时的老办法，再失败就算了
const copyByCommand = (text) => {
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.readOnly = true;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, text.length);
    document.execCommand("copy");
    area.remove();
  } catch {}
};

// 邀请页的点开 / 点下载记进我们自己的库（content_ids 放邀请码，好算每个码带来多少人；不带任何个人信息）
const logReferral = (eventName, code, where = "") => logOwnEvent(eventName, { content_name: where, content_ids: code ? [code] : [] });

function StoreBadge({ live, href, onClick, logo, small, smallSoon, big }) {
  const t = useTranslations("referral");
  const className = "flex h-[56px] items-center gap-3 rounded-xl border border-[#a6a6a6] bg-black pl-[14px] pr-[18px] text-white";
  const inner = (
    <>
      {logo}
      <span className="flex flex-col whitespace-nowrap text-left leading-none">
        <span className="mb-1 text-[10px] tracking-wide">{live ? small : smallSoon}</span>
        <span className="text-[21px] font-semibold tracking-tight">{big}</span>
      </span>
    </>
  );
  if (!live) {
    return (
      <span className={`${className} cursor-default opacity-70`} aria-disabled="true" title={t("badges.comingSoon")}>
        {inner}
      </span>
    );
  }
  return (
    <a className={`${className} transition-colors hover:bg-[#1A1A1A]`} href={href} onClick={onClick} rel="noopener">
      {inner}
    </a>
  );
}

export function ReferralContent({ kind, code, iosFromServer, androidFromServer, onAppStore, onGooglePlay, playUrl, intentUrl, appStoreUrl, link, openAppUrl }) {
  const t = useTranslations("referral");
  const tNav = useTranslations("nav");
  const locale = useLocale();
  const [ios, setIos] = useState(iosFromServer);
  const viewed = useRef(false);

  // iPad 的 Safari 默认报自己是 Mac，服务器认不出，这里补一下；点开记一次
  useEffect(() => {
    if (/Macintosh/.test(navigator.userAgent || "") && navigator.maxTouchPoints > 1) setIos(true);
    if (!viewed.current) {
      viewed.current = true;
      logReferral("ReferralView", code);
    }
  }, [code]);

  // 先把这条邀请链接写进剪贴板再跳商店，App 第一次打开时读取，不用填码；写失败也照常跳
  const goToAppStore = (event) => {
    event.preventDefault();
    logReferral("ReferralDownload", code, "app_store");
    let left = false;
    const leave = () => {
      if (left) return;
      left = true;
      window.location.href = appStoreUrl;
    };
    if (!link) return leave();
    setTimeout(leave, 400);
    const retryThenLeave = () => {
      copyByCommand(link);
      leave();
    };
    try {
      navigator.clipboard.writeText(link).then(leave, retryThenLeave);
    } catch {
      retryThenLeave();
    }
  };

  // 安卓：先试着打开 App，没装的由 intent 自己去带码的商店页。有些聊天软件自带的浏览器不认 intent，
  // 1.5 秒后还停在这一页（没有被 App 或商店盖住）就直接去商店
  const goToGooglePlay = (event) => {
    logReferral("ReferralDownload", code, "google_play");
    if (!intentUrl) return;
    event.preventDefault();
    const timer = setTimeout(() => {
      document.removeEventListener("visibilitychange", cancel);
      window.location.href = playUrl;
    }, 1500);
    function cancel() {
      if (document.visibilityState !== "hidden") return;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", cancel);
    }
    document.addEventListener("visibilitychange", cancel);
    window.location.href = intentUrl;
  };

  const phone = ios ? { live: onAppStore, href: appStoreUrl, onClick: goToAppStore } : androidFromServer ? { live: onGooglePlay, href: playUrl, onClick: goToGooglePlay } : null;
  const titleImage = TITLE_IMAGE[locale];
  const tight = !titleImage || undefined;

  return (
    <>
      <div className={styles.top}>
        <Link href="/" className={styles.brand} aria-label={tNav("homeAria")}>
          <BrandMark size={34} tone="light" />
          <span>{BRAND}</span>
        </Link>
        {phone?.live ? (
          <a className={styles.get} href={phone.href} onClick={phone.onClick} rel="noopener">{tNav("getApp")}</a>
        ) : (
          <Link className={styles.get} href="/#app">{tNav("getApp")}</Link>
        )}
      </div>
      <div className={styles.body}>
        <div className={styles.inner}>
          <p className={styles.friend}>{t(`${kind}.friend`)}</p>
          <h1 className={styles.title}>
            {titleImage ? (
              <img src={`/global/share/title-${kind}-${titleImage}.webp`} alt={t(`${kind}.title`)} width={kind === "customer" ? 221 : 276} height={65} />
            ) : (
              <span className={styles.gold} data-long={kind === "therapist" && locale === "en" ? "" : undefined} style={{ "--fit": TITLE_FIT[kind][locale] || "13vw" }}>{t(`${kind}.title`)}</span>
            )}
          </h1>
          <p className={styles.sub}>{t.rich(`${kind}.sub`, { from: THERAPIST_FROM, gold: (chunks) => <b>{chunks}</b> })}</p>
          <ul className={styles.points} data-tight={tight}>
            {POINTS[kind].map(([key, icon]) => (
              <li key={key}>
                <InviteIcon name={icon} />
                <span>{t(`${kind}.points.${key}`)}</span>
              </li>
            ))}
          </ul>
          <div className={styles.offer} data-tight={tight}>
            <InviteIcon name="gift" size={21} />
            <div>
              <span>{t(`${kind}.offer`)}</span>
              <small>{t(`${kind}.offerTime`)}</small>
            </div>
          </div>
          {phone ? (
            phone.live ? (
              <a className={styles.go} href={phone.href} onClick={phone.onClick} rel="noopener">{t(`${kind}.button`)}</a>
            ) : (
              <span className={styles.go} aria-disabled="true">{t("badges.comingSoon")}</span>
            )
          ) : (
            <div className={styles.badges}>
              <StoreBadge live={onGooglePlay} href={playUrl} onClick={() => logReferral("ReferralDownload", code, "google_play")} logo={<PlayLogo />} small={t("badges.googlePlay.get")} smallSoon={t("badges.googlePlay.soon")} big="Google Play" />
              <StoreBadge live={onAppStore} href={appStoreUrl} onClick={goToAppStore} logo={<AppleLogo />} small={t("badges.appStore.get")} smallSoon={t("badges.appStore.soon")} big="App Store" />
            </div>
          )}
          {code ? <p className={styles.saved}>{t("saved")}</p> : null}
          {ios && onAppStore && openAppUrl ? (
            <a className={styles.open} href={openAppUrl} onClick={() => logReferral("ReferralDownload", code, "open_app")}>{t("openApp", { brand: BRAND })}</a>
          ) : null}
        </div>
      </div>
    </>
  );
}
