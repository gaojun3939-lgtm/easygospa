// 给搜索引擎看的规矩（/robots.txt）。/track、/r、/welcome 页面自己写了不收录，这里不能拦，拦了搜索引擎看不到那句话；
// /r 还要让脸书抓分享预览。只拦接口，和网页在页面之间切换用的副本（_rsc，谷歌读它白花次数，正文都在网页里）
export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/*?_rsc=', '/*&_rsc='] }],
    sitemap: 'https://www.easygospa.com/sitemap.xml',
  }
}
