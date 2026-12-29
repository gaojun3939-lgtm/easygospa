import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Car, HandCoins, Wallet } from 'lucide-react';
import PageShell from '@/components/site/PageShell';
import { BANNERS } from '@/lib/banners';
import PriceList from '@/components/site/PriceList';
import CatTabs from '@/components/site/CatTabs';
import { PageLd } from '@/components/site/JsonLd';
import { peso } from '@/components/site/serviceText';
import { loadServiceCats, massageFrom } from '@/lib/serviceCats';
import { serviceSchema } from '@/lib/schema';
import { alternatesFor } from '@/i18n/routing';
import { shareMeta } from '@/i18n/shareMeta';

// ⚠ 2026-07-29 重写。这一页原来把价格**硬写死在代码里**,而且全是建站时的示例假数据:
// Swedish 写 ₱2,500(真价 ₱1,000)、Deep Tissue ₱3,500(真价 ₱1,500),
// 还列着 Japanese Head Spa / Foot Massage —— 这两个服务我们**根本没有**。
// 现在改成读下单弹窗用的同一个真实价目接口:后台改一次价,全站自动跟着变,不会再对不上。
// ⚠ 2026-10-26 再修:原来拉不到接口会退回内置示例目录 —— 那套就是上面说的假价,等于绕一圈又把假价摆出来。
// 现在跟首页、/services 共用 loadPublicServiceMenu():读不到就沿用上一次算好的页面(真价),不再有任何内置价目。
// 2026-11-10 外框换成建站模版 serinity 的内页样子（模版没有价目页，用同一个外框）。
export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.pricing' });
  // 标题里的「多少钱起」读后台；读不到按摩价时用全站默认的标题和简介
  const price = massageFrom(await loadServiceCats(locale));
  if (!price) return { alternates: alternatesFor(locale, '/pricing') };
  const title = t('title', { price: peso(price) });
  return { title: { absolute: title }, description: t('description'), alternates: alternatesFor(locale, '/pricing'), ...shareMeta(locale, '/pricing', title, t('description')) };
}

export default async function PricingPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'pricing' });
  const tc = await getTranslations({ locale, namespace: 'common' });
  const tb = await getTranslations({ locale, namespace: 'beauty' });
  const cats = await loadServiceCats(locale);

  return (
    <PageShell
      pill={t('pill')}
      title={t('title')}
      lead={t('lead')}
      image={BANNERS.pricing}
      width="max-w-5xl"
      cta={{ title: t('pick'), text: t('foot'), button: tc('bookNow') }}
    >
      <PageLd locale={locale} page="pricing" path="/pricing" items={await serviceSchema(locale, cats)} />
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#64734F]/20 px-4 py-2 text-sm text-[#55633F]"><Wallet className="w-4 h-4" aria-hidden="true" />{t('cash')}</span>
        <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#64734F]/20 px-4 py-2 text-sm text-[#55633F]"><HandCoins className="w-4 h-4" aria-hidden="true" />{t('tips')}</span>
      </div>
      {cats.length ? (
        <CatTabs aria={tb('aria')} tabs={cats.map(({ id, title, price, img, alt, tabPos }) => ({ id, title, price, img, alt, tabPos }))}>
          {cats.map((cat, i) => <PriceList key={cat.id} services={cat.services} first={i === 0} />)}
        </CatTabs>
      ) : <p className="text-center text-gray-600">{t('empty')}</p>}
      {/* 11-12 老板「免小费，这个 夜班费跟车费 算是么？全球站这么写合适么？」→ 价目下面写明马尼拉的车费、夜间费（规矩照服务条款第 3 条和 App 确认页） */}
      <p className="mt-8 max-w-3xl mx-auto text-center text-sm text-gray-500 leading-relaxed flex items-start justify-center gap-1.5">
        <Car className="w-4 h-4 mt-0.5 flex-none text-[#64734F]" aria-hidden="true" />
        <span>{t('fees')}</span>
      </p>
    </PageShell>
  );
}
