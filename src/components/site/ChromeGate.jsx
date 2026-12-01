'use client'

import { usePathname } from '@/i18n/navigation'
import { isFriendPayPath } from '@/lib/friendPay.mjs'

// 全站外框（菜单、页脚）在「找朋友付」付款页 /pay/<链接号> 不出现：那一页只给朋友付款（效果图 ⑨–⑭ 只有顶上一个字标）。
export default function ChromeGate({ children }) {
  const pathname = usePathname() || '/'
  return isFriendPayPath(pathname) ? null : children
}
