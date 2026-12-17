'use client'

import { usePathname } from '@/i18n/navigation'
import { isFriendPayPath } from '@/lib/friendPay.mjs'
import { isCustomerBookPath } from '@/lib/customerLanding.mjs'

// 全站外框（菜单、页脚）在「找朋友付」付款页 /pay/<链接号> 不出现：那一页只给朋友付款（效果图 ⑨–⑭ 只有顶上一个字标）。
// 给客人的广告页 /book、/tl/book 也不出现（12-18）：那一页只让人下载 App，有自己的顶栏和页脚。
export default function ChromeGate({ children }) {
  const pathname = usePathname() || '/'
  return isFriendPayPath(pathname) || isCustomerBookPath(pathname) ? null : children
}
