import { getTranslations } from 'next-intl/server'
import { THERAPIST_FROM, THERAPIST_JOIN_URL } from '@/lib/therapistPay'
import { COVER, photoSet } from '@/lib/photoSet'

// 首页招技师（2026-12-29 老板看完样子图「加」）：照菲律宾本地站首页那块，图、字、颜色都一样。
// 放在给客人看的内容之后、常见问题之前，不进第一屏。手机上图在上、字在下；电脑上字在左、图在右。
const PHOTO = '/global/photos/join-team-1229.webp'

export default async function JoinTeam() {
  const t = await getTranslations('home.join')
  return (
    <section className="eg-sec eg-join bg-white pt-4 pb-16 md:pb-20" aria-labelledby="eg-join-title">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="eg-join-card overflow-hidden rounded-3xl bg-[#4F5D3B] text-white shadow-2xl lg:grid lg:grid-cols-[5fr_7fr] lg:min-h-[440px]">
          <img {...photoSet(PHOTO, COVER.join)} src={PHOTO} alt={t('alt')} width={1800} height={1200} loading="lazy" decoding="async" className="block w-full h-auto lg:order-2 lg:h-full lg:object-cover lg:object-[50%_30%]" />
          <div className="eg-join-text flex flex-col items-start justify-center bg-gradient-to-br from-[#64734F] to-[#4F5D3B] p-9 lg:px-11 lg:py-12">
            <h2 id="eg-join-title" className="eg-join-title font-serif text-4xl lg:text-[38px] xl:text-[44px] leading-[1.18] text-balance break-keep wrap-break-word">{t('title')}</h2>
            <p className="eg-join-line font-sans mt-3 text-lg leading-normal text-[#E8EDDC]">{t('line', { from: THERAPIST_FROM })}</p>
            <a href={THERAPIST_JOIN_URL} hrefLang="en" className="font-sans mt-5 inline-flex min-h-[50px] items-center rounded-full bg-[#F5EFE3] px-7 py-2 text-[15px] font-semibold text-[#4F5D3B] transition-all duration-300 hover:bg-white hover:scale-105">{t('button')}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
