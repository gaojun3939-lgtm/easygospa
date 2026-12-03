import createMiddleware from 'next-intl/middleware';
import { NextResponse } from 'next/server';
import { routing } from './i18n/routing';
import { isFriendPayPath, pickLang } from './lib/friendPay.mjs';
import { isInvitePath } from './lib/invite.mjs';

const intl = createMiddleware(routing);

// 网址里没有语言前缀的就是英文；/en/... 会跳回不带前缀的网址，免得同一页两个地址。
// 例外：找朋友付付款页 /pay/<链接号>——链接是 App 发出来的、不带语言，按朋友手机的语言在里面换成那种语言的页（地址栏不变）。
//   这样整页标的语言跟显示的字一致，Chrome 不再弹「翻译网页吗？从英语到中文」（12-01 用测试号在 vivo 上测出来的）。
export default function middleware(request) {
  const { pathname } = request.nextUrl;
  if (isFriendPayPath(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${pickLang(request.headers.get('accept-language') || '')}${pathname}`;
    return NextResponse.rewrite(url);
  }
  // 邀请页 /r/<码>、/join/<码>：App 里用中文的人分享的链接带 ?l=zh，里面换成简体中文，地址栏不变（2026-12-03）
  if (isInvitePath(pathname) && request.nextUrl.searchParams.get('l') === 'zh') {
    const url = request.nextUrl.clone();
    url.pathname = `/zh-Hans${pathname}`;
    return NextResponse.rewrite(url);
  }
  return intl(request);
}

export const config = {
  // 接口、静态文件、两个验证文件（/.well-known）、/app（二维码跳商店）不经过这里
  matcher: ['/((?!api|app$|app/|_next|_vercel|\\.well-known|.*\\..*).*)'],
};
