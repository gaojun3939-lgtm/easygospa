'use client'

import { motion } from 'framer-motion'

// 建站模版（easygospa.com 用的 serinity）的出场动效：滑到才浮上来 / 从左右滑进来，只播一次。
// 服务器组件包一层就能用，字照样在服务器排好（谷歌读得到）。
// 系统设置里关了动画的手机，framer-motion 自己直接显示终点。
type Props = {
  children: React.ReactNode
  className?: string
  delay?: number
  /** 往上浮的距离；x 有值就改成从左右滑进来 */
  y?: number
  x?: number
  scale?: number
  duration?: number
  id?: string
  as?: 'div' | 'li' | 'section'
}

export default function Reveal({ children, className, delay = 0, y = 40, x, scale, duration = 0.8, id, as = 'div' }: Props) {
  const M = as === 'li' ? motion.li : as === 'section' ? motion.section : motion.div
  const from = { opacity: 0, ...(x !== undefined ? { x } : { y }), ...(scale !== undefined ? { scale } : {}) }
  const to = { opacity: 1, x: 0, y: 0, ...(scale !== undefined ? { scale: 1 } : {}) }
  return (
    <M id={id} className={className} initial={from} whileInView={to} transition={{ duration, delay, ease: 'easeOut' }} viewport={{ once: true, margin: '0px 0px -60px 0px' }}>
      {children}
    </M>
  )
}
