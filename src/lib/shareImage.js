// 分享图：WhatsApp、脸书、推特等聊天软件里链接预览的那张图（11 号 Mia + App 手机 + 两个下载按钮）。
// 全站、服务页、推荐页都从这里拿，改图只改这里和 src/app/opengraph-image.jpg、twitter-image.jpg 两个文件。
//
// 2026-11-12 老板「这个分享的图呢 怎么没了？」：推荐链接在 WhatsApp 里只有标题和小字、没有图。
//   Vercel 访问记录：WhatsApp 的服务器（美国）抓页面后，只分段要了一部分图（206），预览就没图；脸书官方调试工具抓同一个链接图是好的。
//   所以：图从 155KB 压到约 80KB（普通 JPEG，不用渐进式），网址带版本号 ?v=…——WhatsApp 按网址记住抓过的结果，
//   换了图一定要把 SHARE_IMAGE_VERSION 加一，不然已经抓过的地方还用旧结果。
const SITE = "https://www.easygospa.com";
export const SHARE_IMAGE_VERSION = "2";

const ogUrl = `${SITE}/opengraph-image.jpg?v=${SHARE_IMAGE_VERSION}`;

export const OG_IMAGE = {
  url: ogUrl,
  secureUrl: ogUrl,
  type: "image/jpeg",
  width: 1200,
  height: 630,
  alt: "EasyGoSpa",
};

export const TWITTER_IMAGE = `${SITE}/twitter-image.jpg?v=${SHARE_IMAGE_VERSION}`;

// 邀请页 /r/<码>、/join/<码> 的预览卡（2026-12-03 老板定稿「照这张做」，原图 artifacts/邀请卡-正式图-1203，画面不动，只压到 100KB 以内）。
// 只有简体和英文两版，简体用中文卡，别的语言用英文卡。换图要换文件名（改 INVITE_CARD_VERSION 和文件），不然聊天软件还用旧的。
// 1208：技师卡第三格「当日结算 / Same-day pay」改「2 小时结算 / Paid in 2 hours」（老板 12-08），客人卡没变、只跟着改文件名。
const INVITE_CARD_VERSION = "1208";

export function inviteCard(kind, locale) {
  const url = `${SITE}/global/share/invite-${kind}-${locale === "zh-Hans" ? "zh" : "en"}-${INVITE_CARD_VERSION}.jpg`;
  return { url, secureUrl: url, type: "image/jpeg", width: 1200, height: 630, alt: "EasyGoSpa" };
}
