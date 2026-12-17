// 给客人的广告页 /book（12-18 主窗口转老板「放在官网跟ph里面」，窗口 5 从 easygospa.ph 搬来，代码在 src/customer-lp/）。
// 这一页只让人下载 App：全站的菜单、页脚、手机底栏、加载画面都不出（ChromeGate、TabBar、LoadingScreen 看这里）。
// 网址：英文 /book、他加禄语 /tl/book（官网只有这一页有他加禄语），其它语言 /zh-hans/book、/ja/book……
// pathname 是去掉语言前缀以后的（next-intl 的 usePathname）；带前缀的原始网址用 stripLocale 先去掉。

export const isCustomerBookPath = (pathname = '') => /^\/(tl\/)?book\/?$/.test(String(pathname))

const LOCALE_PREFIX = /^\/(zh-hans|zh-hant|ja|ko|vi|th)(?=\/|$)/i
export const stripLocale = (pathname = '') => String(pathname).replace(LOCALE_PREFIX, '') || '/'

// 脸书统计只在正式域名记（照 .ph：测试网址、本机不往老板的广告数据里报假的打开和下载）
export const LIVE_HOSTS = ['www.easygospa.com', 'easygospa.com']
export const isLiveHost = (host = '') => LIVE_HOSTS.includes(String(host))
