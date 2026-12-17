import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import BookPage from '@/customer-lp/BookPage'
import { book3Meta } from '@/customer-lp/views/book3'

// 给客人的广告页·他加禄语 /tl/book（12-18 老板「在家个他家路」）：官网别的页没有他加禄语，只有这一页。
// 网址不带语言前缀，在官网里算英文那一套（/en/tl/book），别的语言前缀下（/ja/tl/book）一律 404。
export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  return book3Meta('tl')
}

export default async function CustomerBookTagalogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (locale !== 'en') notFound()
  setRequestLocale(locale)
  return <BookPage lang="tl" />
}
