'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import SectionHead from '../SectionHead'
import { rise } from '../motion'

// 首页「服务项目」：12-23 老板发 easygospa.ph 首页「官网你要改成这样的入口才好看」→ 三张大图入口（按摩 / 美容美甲 / 造型）一排，
// 下面一条酒店按摩；点进去是「服务项目」页那一类。原来这里的六张按摩项目卡都在服务项目页「按摩」那一类里，一张不少。
/** @param {{ cats?: any[], hotel?: { title: string, text: string, alt: string } }} props */
export default function Services({ cats = [], hotel }) {
  const t = useTranslations('home.services')
  const tc = useTranslations('common')
  return (
    <section id="services" className="eg-sec pt-20 md:pt-24 pb-20 bg-gradient-to-b from-[#F8F2EC] to-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHead pill={t('pill')} title1={t('title1')} title2={t('title2')} lead={t('lead')} more={{ href: '/services', label: tc('seeAll') }} />
        <motion.div {...rise()}>
          <div className="eg-cats" data-n={cats.length}>
            {cats.map((cat) => <CatCard key={cat.id} href={`/services#${cat.id}`} title={cat.title} lines={[cat.price, cat.sub]} img={cat.img} alt={cat.alt} pos={cat.pos} />)}
          </div>
          {hotel ? (
            <div className="eg-cats-wide">
              <CatCard href="/services#massage" title={hotel.title} lines={[hotel.text]} img="/global/photos/place-hotel.webp" alt={hotel.alt} />
            </div>
          ) : null}
        </motion.div>
        <motion.div {...rise(0.2)} className="text-center mt-12 max-md:hidden">
          <Link href="/services" className="inline-block bg-[#64734F] text-white px-8 py-4 rounded-full font-medium hover:bg-[#55633F] transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
            {t('all')}
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

/** @param {{ href: string, title: string, lines: string[], img: string, alt: string, pos?: string }} props */
function CatCard({ href, title, lines, img, alt, pos }) {
  return (
    <Link href={href} className="eg-cat">
      <img src={img} alt={alt} loading="lazy" decoding="async" style={pos ? { objectPosition: pos } : undefined} />
      <span className="eg-cat-text">
        <span className="eg-cat-t">{title}</span>
        {lines.map((line) => <span key={line} className="eg-cat-s">{line}</span>)}
      </span>
      <span className="eg-cat-go" aria-hidden="true"><ArrowRight /></span>
    </Link>
  )
}
