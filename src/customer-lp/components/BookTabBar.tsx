'use client'

import { useEffect, useState } from 'react'
import { Download, ListOrdered, ShieldCheck, Tag } from 'lucide-react'

type Tab = { href: string; label: string }

// 客人广告页第三版（中文母版，12-17 老板「颜色骨架 没有按照我们的风格来」→ 照招技师页 /join）手机底部浮起来的一排：
// 长相跟 /join 的底栏（TabBar）一模一样，只是三个小格只在本页里跳（怎么约 / 保障 / 价格），不去别的页（这页只让人下载）；
// 右边绿色「下载 App」走这页自己的来源记号（/app?from=lp-customer-<语言>）。滑到最底下的下载区和页脚时整条收起来。电脑上不出（CSS 控制）。
export default function BookTabBar({ how, promise, prices, getApp }: { how: Tab; promise: Tab; prices: Tab; getApp: Tab }) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const inView = new Set<Element>()
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)))
      setHidden(inView.size > 0)
    })
    document.querySelectorAll('#get, .bk-foot').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const items = [
    { ...how, Icon: ListOrdered },
    { ...promise, Icon: ShieldCheck },
    { ...prices, Icon: Tag },
  ]
  return (
    <nav className="eg-tabbar" data-hidden={hidden ? '1' : '0'} aria-hidden={hidden ? 'true' : undefined}>
      {items.map(({ href, label, Icon }) => (
        <a key={href} href={href} className="eg-tab" tabIndex={hidden ? -1 : undefined}>
          <Icon aria-hidden="true" />
          <span>{label}</span>
        </a>
      ))}
      <a href={getApp.href} className="eg-tab-get" rel="nofollow" tabIndex={hidden ? -1 : undefined}>
        <Download aria-hidden="true" />
        {getApp.label}
      </a>
    </nav>
  )
}
