'use client'

import { SITE_CSS, SITE_CSS_FILE } from './siteCss.generated'

// 全站样式直接写进网页开头，跟字一起到（12-26 老板「接着改」）。样式是 scripts/build-site-css.mjs 打包前算好的。
// 只在服务器排网页时写进去：站内点来点去时，第一页已经带过了，浏览器端不用再带这 130 KB。
// 保底：「找不到页面」、出错的页是到了浏览器里才拼出来的，网页开头没有这份样式，就改下样式文件（不然整页光秃秃的）。
export default function SiteCss() {
  if (typeof window !== 'undefined' && !document.querySelector('style[data-href~="eg-site-css"]')) return <link rel="stylesheet" href={SITE_CSS_FILE} precedence="default" />
  return <style href="eg-site-css" precedence="default">{typeof window === 'undefined' ? SITE_CSS : ''}</style>
}
