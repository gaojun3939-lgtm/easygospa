import { getTranslations, setRequestLocale } from 'next-intl/server';
import BrandMark from '@/components/BrandMark';
import PageShell from '@/components/site/PageShell';
import { photoLoad } from '@/lib/photoSet'
import { BANNERS } from '@/lib/banners';
import { niceName } from '@/components/site/serviceText';
import { PageLd } from '@/components/site/JsonLd';
import { alternatesFor } from '@/i18n/routing';
import { shareMeta } from '@/i18n/shareMeta';

// 技师页（建站模版 serinity 的「Our Team」；2026-11-10 老板「不要删减页面」放回来）。
// 模版是四个编出来的员工（名字、照片、从业年数）——我们不编人。四张卡讲的是每位技师都一样的四件事（培训、实名、到达进度、评分），真人真照在下单窗口里自己挑。
// 11-11 老板「我们要用我们的mia来展示」：图换成我们的 AI 技师 Mia（开场片里截的帧：搓精油、门口、微笑），顶上大图也是 Mia；
// 「身份已核验」用 App 里技师上传证件那一页的真截图（老板「在app 技师上传id的那个 界面啊」）；
// 「始终身穿制服」那张撤掉（老板「不一定穿制服 你最好换个说法」），换成 App 真有的「随时知道技师多久到」（实时距离、接单后直接发消息）。
// 11-11 晚老板「随时知道多久到 不也是app里面现成的么？评分的这个笑容不甜美…认证这个有人脸识别的，为什么黑屏了？」→
// 实名卡换成「选证件 + 自拍人脸比对」两页（拍证件那页模拟器没摄像头是黑的，不用）；进度卡换成 App 订单进度页真截图。
// 评分卡：老板从 Mia 全部照片里挑了 11 号「这个多好啊」= 首屏片子封面（结尾那段第 2.5 秒，傍晚客厅里笑）。
// Mia 站在画面右边：手机上卡片窄，图片往右对齐（pos），保证人在里面；电脑上整张都看得到；右上角小标签会压到她头发，这张挪到左上角（badgeLeft）。
// App 截图只有中文和英文两种：中文页用中文图，其他语言用英文图
const appShot = (name) => (locale) => `/global/photos/${name}-${locale.startsWith('zh') ? 'zh' : 'en'}.webp`;
const CARDS = [
  { key: 'trained', src: '/global/photos/team-trained.webp', chips: ['Swedish Massage', 'Deep tissue', 'Thai Body Massage', 'Hot Stone Massage'] },
  { key: 'verified', src: appShot('team-verified'), chips: ['id', 'face', 'photo'] },
  { key: 'arrival', src: appShot('team-arrival'), chips: ['eta', 'chat'] },
  { key: 'rated', src: '/global/photos/team-rated.webp', pos: 'object-[88%_30%]', badgeLeft: true, chips: ['stars', 'profile'] },
];

export const revalidate = 86400; // 每天重排一次：页脚年份跨年自己变（lib/thisYear.mjs）

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'team' });
  return { title: t('metaTitle'), description: t('metaDescription'), alternates: alternatesFor(locale, '/team'), ...shareMeta(locale, '/team', t('metaTitle'), t('metaDescription')) };
}

export default async function TeamPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'team' });
  const tn = await getTranslations({ locale, namespace: 'serviceNames' });
  const chip = (card, value) => (card.key === 'trained' ? (tn.has(value) ? tn(value) : niceName(value)) : t(`cards.${card.key}.chips.${value}`));
  return (
    <PageShell
      pill={t('pill')}
      title={t('title')}
      lead={t('lead')}
      image={BANNERS.team}
      cta={{ title: t('ctaTitle'), text: t('ctaText'), button: t('ctaButton') }}
    >
      <PageLd locale={locale} page="team" path="/team" />
      <div className="grid lg:grid-cols-2 gap-[clamp(1rem,2vw,2.5rem)]">
        {CARDS.map((card, i) => (
          <div key={card.key} className="group animate-fadeInUp">
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 h-full">
              <div className="relative h-80 overflow-hidden">
                <img {...photoLoad(i === 0)} src={typeof card.src === 'function' ? card.src(locale) : card.src} alt={t(`cards.${card.key}.alt`)} className={`w-full h-full object-cover ${card.pos ?? ''} group-hover:scale-110 transition-transform duration-700`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className={`absolute top-4 ${card.badgeLeft ? 'left-4' : 'right-4'} bg-[#64734F] text-white rounded-full px-3 py-1 flex items-center gap-1`}>
                  <BrandMark size={22} tone="light" />
                  <span className="text-xs font-medium">{t(`cards.${card.key}.badge`)}</span>
                </div>
              </div>
              <div className="p-8">
                <h2 className="font-serif text-2xl text-[#0F0F0F] mb-2 group-hover:text-[#55633F] transition-colors duration-300">{t(`cards.${card.key}.title`)}</h2>
                <p className="text-[#64734F] font-medium mb-4">{t(`cards.${card.key}.role`)}</p>
                <p className="text-gray-600 leading-[1.618] mb-5">{t(`cards.${card.key}.text`)}</p>
                <p className="text-sm font-medium text-[#0F0F0F] mb-3">{t('chipsTitle')}</p>
                <div className="flex flex-wrap gap-2">
                  {card.chips.map((value) => <span key={value} className="bg-[#64734F]/10 text-[#55633F] px-3 py-1 rounded-full text-xs font-medium">{chip(card, value)}</span>)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
