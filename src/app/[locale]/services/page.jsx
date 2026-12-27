import { getTranslations, setRequestLocale } from "next-intl/server";
import ServicesPage from '@/components/ServicesPage'
import PageShell from '@/components/site/PageShell';
import { BANNERS } from '@/lib/banners';
import CatTabs from '@/components/site/CatTabs';
import { PageLd } from '@/components/site/JsonLd';
import { peso } from '@/components/site/serviceText';
import { loadServiceCats, massageFrom } from '@/lib/serviceCats';
import { serviceSchema } from '@/lib/schema';
import { alternatesFor } from '@/i18n/routing';
import { OG_IMAGE } from '@/lib/shareImage';

// 2026-10-26:服务卡显示后台真价;每 60 秒最多重算一次,读不到后台时继续给上一次的页面(规则见 lib/publicServiceMenu.mjs)
export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.services' });
  // 简介里的「多少钱起」读后台；读不到按摩价时用全站默认的标题和简介
  const price = massageFrom(await loadServiceCats(locale));
  if (!price) return { alternates: alternatesFor(locale, '/services') };
  const words = { price: peso(price) };
  // 2026-10-26:原来写着 Thai dry / foot massage(我们没有)、分享卡写 salon、配图文件不存在;改成真项目,配图用全站默认那张
  return {
    // 标题里已经带品牌名，不再让外框在后面多加一个「| EasyGoSpa」
    title: { absolute: t('title') },
    description: t('description', words),
    alternates: alternatesFor(locale, '/services'),
    openGraph: {
      title: t('title'),
      description: t('ogDescription'),
      images: [OG_IMAGE],
    },
  };
}

export default async function Services({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const cats = await loadServiceCats(locale);
  const t = await getTranslations({ locale, namespace: 'services' });
  const tb = await getTranslations({ locale, namespace: 'beauty' });
  return (
    <PageShell
      pill={t('eyebrow')}
      title={t('title')}
      titleClass="eg-keep"
      lead={t('lead')}
      image={BANNERS.services}
      cta={{ title: t('ctaTitle'), text: t('ctaText'), button: t('ctaButton') }}
    >
      <PageLd locale={locale} page="services" path="/services" items={await serviceSchema(locale, cats)} />
      {/* 12-23 三大类带图入口，点哪类看哪类；六个按摩项目照旧在「按摩」里 */}
      <CatTabs aria={tb('aria')} tabs={cats.map(({ id, title, price, img, alt, tabPos }) => ({ id, title, price, img, alt, tabPos }))}>
        {cats.map((cat, i) => <ServicesPage key={cat.id} services={cat.services} first={i === 0} />)}
      </CatTabs>
    </PageShell>
  )
}
