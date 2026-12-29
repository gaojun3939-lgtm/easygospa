import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ChevronRight, MapPin } from 'lucide-react';
import PageShell from '@/components/site/PageShell';
import { BANNERS } from '@/lib/banners';
import { phCityHref } from '@/components/site/phDistricts.mjs';
import { PageLd } from '@/components/site/JsonLd';
import { nums } from '@/components/site/nums';
import { peso } from '@/components/site/serviceText';
import { loadServiceCats, massageFrom } from '@/lib/serviceCats';
import { alternatesFor } from '@/i18n/routing';
import { shareMeta } from '@/i18n/shareMeta';

export const revalidate = 60; // 价钱读后台，跟价格页一样

// 「服务范围」页（模版没有这一页，用同一个内页外框）。12-29 老板在窗口 12 说「改」：写全菲律宾，8 个英文地名换成 29 个城市链接，
// 点了去菲律宾本地站 easygospa.ph 那个城市的页（官网没有各城市页）。城市名和先后在 messages/<语言>/coverage.json 的 cities。
export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.coverage' });
  const price = massageFrom(await loadServiceCats(locale));
  const alternates = alternatesFor(locale, '/coverage');
  if (!price) return { title: t('title'), alternates };
  const description = t('description', { price: peso(price) });
  return { title: t('title'), description, alternates, ...shareMeta(locale, '/coverage', t('title'), description) };
}

export default async function CoveragePage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'coverage' });
  const cats = await loadServiceCats(locale);
  const [p60, p90, p120] = [60, 90, 120].map((minutes) => massageFrom(cats, minutes));
  return (
    <PageShell
      pill={t('pill')}
      title={t('title')}
      lead={t('lead')}
      image={BANNERS.living}
      width="max-w-5xl"
      cta={{ title: t('ctaTitle'), text: t('ctaText'), button: t('ctaButton') }}
    >
      <PageLd locale={locale} page="coverage" path="/coverage" />
      {/* 只在标点和空格处换行，数字后面、₱ 前面的空格不断：手机上「90 分钟 ₱1,200」「0 点」不会拆成两行 */}
      {p60 && p90 && p120 ? (
        <p className="-mt-8 text-center text-gray-600 max-w-3xl mx-auto leading-[1.618] [word-break:keep-all] [overflow-wrap:anywhere] [text-wrap:balance] animate-fadeInUp">{t('prices', { p60: peso(p60), p90: peso(p90), p120: peso(p120) }).replace(/(?<=\d) | (?=₱)/g, '\u00a0')}</p>
      ) : null}
      <h2 className="font-serif text-[clamp(1.6rem,3.4vw,2.4rem)] text-[#0F0F0F] text-center mt-12 mb-6 leading-tight">{nums(t('citiesTitle'))}</h2>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
        {Object.entries(t.raw('cities')).map(([slug, name]) => (
          <li key={slug}>
            <a href={phCityHref(locale, slug)} className="group h-full min-h-[60px] flex items-center gap-3 bg-white rounded-2xl shadow-lg px-4 py-3 hover:shadow-xl transition-shadow">
              <span className="w-9 h-9 flex-none rounded-full bg-[#64734F]/10 flex items-center justify-center"><MapPin className="w-[18px] h-[18px] text-[#64734F]" aria-hidden="true" /></span>
              <span className="flex-1 min-w-0 text-base leading-snug text-[#0F0F0F] group-hover:text-[#55633F]">{name}</span>
              <ChevronRight className="w-4 h-4 flex-none text-[#64734F]" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <figure className="mt-12 rounded-3xl overflow-hidden shadow-lg">
        <img src="/global/photos/band-living.webp" alt={t('photoAlt')} className="w-full h-[min(60vw,460px)] object-cover" loading="lazy" />
      </figure>
    </PageShell>
  );
}
