import { InviteLanding, inviteMetadata } from "../../r/[code]/InviteLanding";

// 技师邀请页（2026-12-03 老板「一次做完」，效果图「介绍技师-三朋友看到的-1203」）：https://www.easygospa.com/join/<邀请码>
// 跟 /r/<码> 是同一套版面，字和小框不同；不进搜索引擎。
export const generateMetadata = ({ params }) => inviteMetadata({ params, kind: "therapist" });

export default function JoinLandingPage({ params }) {
  return <InviteLanding params={params} kind="therapist" />;
}
