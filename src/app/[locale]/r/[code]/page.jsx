import { InviteLanding, inviteMetadata } from "./InviteLanding";

// 推荐链接落地页（2026-10-19，App 简化版大检查 B6）：https://www.easygospa.com/r/<推荐码>
// 安卓手机：装了 App → 直接打开 App（带着码）；没装 → 跳 Play 商店，商店把码记下（install referrer），
//   装好第一次打开时 App 从商店拿回这个码，注册时自动绑定给推荐人。客人全程不用填码。
// 2026-11-03 老板「都补上」：聊天卡片（下面的分享信息）；谷歌、苹果都按上架状态出按钮，见 ReferralContent。
//   谷歌没上架时安卓不自动跳：带 package 的 intent 没装 App 也会去商店，商店页是 404。不进搜索引擎。
export const generateMetadata = ({ params }) => inviteMetadata({ params, kind: "customer" });

export default function ReferralLandingPage({ params }) {
  return <InviteLanding params={params} kind="customer" />;
}
