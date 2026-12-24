import { crumbSchema } from '@/lib/schema'

// 把结构化资料放进网页（lib/schema.js）。后台来的字里万一有「<」，换掉，免得把网页截断
/** @param {{ items: object[] }} props */
export default function JsonLd({ items }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': items }).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}

/** 内页用：首页 › 这一页，再加这一页自己的资料 @param {{ locale: string, page: string, path: string, items?: object[] }} props */
export async function PageLd({ locale, page, path, items = [] }) {
  return <JsonLd items={[await crumbSchema(locale, page, path), ...items]} />
}
