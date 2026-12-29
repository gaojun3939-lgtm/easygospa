import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// 多语言（2026-11-09）：每种语言的文字在 src/messages/<语言>/，怎么读在 src/i18n/request.js
const withNextIntl = createNextIntlPlugin("./src/i18n/request.js");

// Cross-address permission (CORS) for the public booking APIs.
// The site is reachable on both easygospa.com and www.easygospa.com (SEO: both
// domains resolve). When a visitor stays on one domain while the API request is
// redirected to the other, the browser treats it as cross-origin and blocks the
// response unless these headers are present. Booking catalog/status/request are
// public, non-credentialed endpoints, so allowing any origin is safe here.
const CORS_HEADERS = [
  { key: "Access-Control-Allow-Origin", value: "*" },
  { key: "Access-Control-Allow-Methods", value: "GET, POST, OPTIONS" },
  { key: "Access-Control-Allow-Headers", value: "Content-Type" },
  { key: "Access-Control-Expose-Headers", value: "Retry-After" },
  { key: "Access-Control-Max-Age", value: "86400" },
];

// 2026-12-29 全站防护头：
// ① 别人的网站不能把我们的页（尤其是找朋友付款页）套进他自己的页面里骗人点；我们自己、App 里的网页框都不是「套」，不受影响。
// ② 浏览器只按我们标明的类型打开文件，不自己猜。
// ③ 从我们这里点去别的网站，只告诉对方来自 www.easygospa.com，不带完整网址（付款链接号、邀请码不外传）；菲律宾本地站、应用商店照样认得出从官网来。
const GUARD_HEADERS = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

const nextConfig: NextConfig = {
  // 不对外写明用的什么框架
  poweredByHeader: false,
  // 分享信息一律放在网页头部:聊天软件只看头部,不是每家都在 Next 默认名单里;苹果横幅同理。
  htmlLimitedBots: /.*/,
  turbopack: {
    root: process.cwd(),
  },
  // 2026-11-13 窗口 7 网页检查网-2，老板「一起交」：原来这里 images.remotePatterns 写的是任何 https 域名都放行，
  // 别人能拿 www.easygospa.com/_next/image 当图片代理 / 加工厂（流量和处理费算我们的，严重公告也有 2 条出在这个接口）。
  // 全站图片都是普通 <img>、没用 next/image，所以整段删掉；以后真要用 next/image 抓外站图，只列那一个域名。
  // 2026-10-26 老板定(重新申请 Xendit 前全站清模板残留):/team、/gallery(建站模板的假团队 / 假实体店相册)、
  // /attribution-check(内部中文调试页)下线,打开直接跳走。
  // 2026-11-10 老板「用模版做骨架、不要删减页面」:/gallery、/team 用我们自己的内容放回来,这两条跳转去掉;调试页照旧跳走。
  async redirects() {
    return [
      // 2026-11-03:不带 www 的地址整站跳 www,只留 /.well-known/ 直接返回(谷歌、苹果校验都不接受跳转)。
      // Vercel 域名层的跳转关掉之后这条才起作用,所以要先部署这条、再关域名层。
      {
        source: "/:path((?!\\.well-known/).*)",
        has: [{ type: "host", value: "easygospa.com" }],
        destination: "https://www.easygospa.com/:path",
        permanent: true,
      },
      { source: "/attribution-check", destination: "/", permanent: true },
      // 2026-11-03 老板「为什么推荐的是 404」:推荐链接不带码时回首页;带码的 /r/<码> 不受影响。
      { source: "/r", destination: "/", permanent: false },
      // 2026-12-03 技师邀请页 /join/<码>，不带码的同样回首页
      { source: "/join", destination: "/", permanent: false },
    ];
  },
  async rewrites() {
    return [
      // 2026-12-23 老板「也装上」：改了页自动告诉必应（IndexNow）。必应来核对时打开 /<32 位钥匙>.txt，
      // 转到 api/indexnow-key，钥匙对得上网站后台设置 INDEXNOW_KEY 才给看。仓库是公开的，钥匙别写进代码。
      { source: "/:key([0-9a-f]{32}).txt", destination: "/api/indexnow-key/:key" },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: GUARD_HEADERS },
      // 官网自己的字体：文件名带内容指纹，内容不会变，浏览器存着不用再问
      { source: "/fonts/:file*.(woff2|css)", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // 全站样式的保底文件（scripts/build-site-css.mjs），名字也带指纹
      // 照片的几档小图（scripts/make-photo-sizes.mjs），名字也带指纹
      { source: "/global/photos/sizes/:file*.webp", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/site-css/:file*.css", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
      {
        source: "/api/:path*",
        headers: CORS_HEADERS,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
