import { setRequestLocale } from "next-intl/server";
import "@/fonts/site.css";
import "../../globals.css";
import "../../site.css";

// 首页以外的每一页（12-26 首页改快时分出来的）：外框还是上一层的 [locale]/layout.tsx，这里只管带样式文件。
// 首页的样式直接写在网页里（components/site/home/HomeCss.jsx），所以样式不能在上一层 import，不然首页又要等文件。
// 三份的先后别换；换了 scripts/build-home-css.mjs 要跟着换。括号文件夹不影响网址。
export default async function InnerLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  setRequestLocale((await params).locale); // 每一层外框都要写，不然这些页不会提前排好
  return children;
}
