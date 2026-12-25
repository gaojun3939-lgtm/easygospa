'use client'

import { HOME_CSS } from './homeCss.generated'

// 首页的全站样式直接写进网页开头，跟字一起到（12-26 老板「首页接着做」）。样式是 scripts/build-home-css.mjs 打包前算好的。
// 只在服务器排网页时写进去：从别的页点回首页时，样式文件早就下过了，浏览器端不用再带这 130 KB。
export default function HomeCss() {
  return <style href="eg-home-css" precedence="default">{typeof window === 'undefined' ? HOME_CSS : ''}</style>
}
