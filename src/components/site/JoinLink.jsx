'use client'

import { usePathname } from '@/i18n/navigation'
import { THERAPIST_JOIN_URL } from '@/lib/therapistPay'

// 页脚「成为技师伙伴」。邀请页 /r/<码>、/join/<码> 不放：从那里绕去招技师页再下载，邀请码就丢了，朋友拿不到返佣。
export default function JoinLink({ className, children }) {
  const pathname = usePathname() || '/'
  if (pathname.startsWith('/r/') || pathname.startsWith('/join/')) return null
  return <a href={THERAPIST_JOIN_URL} hrefLang="en" className={className}>{children}</a>
}
