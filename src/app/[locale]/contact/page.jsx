import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Clock, Facebook, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import PageShell from '@/components/site/PageShell';
import { BANNERS } from '@/lib/banners';
import ContactForm from '@/components/site/ContactForm';
import { CONTACT_EMAIL, COMPANY_PHONE, FACEBOOK_URL, INSTAGRAM_URL } from '@/lib/contactConfig';
import { PageLd } from '@/components/site/JsonLd';
import { alternatesFor } from '@/i18n/routing';
import { shareMeta } from '@/i18n/shareMeta';
import { loadServiceCats } from '@/lib/serviceCats';
import { niceName } from '@/components/site/serviceText';

// 「意向服务」读后台在售的项目，最多每 60 秒重算一次；读不到后台时继续给上一次的页面
export const revalidate = 60;

// 联系页（建站模版 serinity 的样子：左边四张信息卡 + 关注我们，右边留言表单）
export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.contact' });
  const description = t('description', { phone: COMPANY_PHONE, email: CONTACT_EMAIL });
  return { title: t('title'), description, alternates: alternatesFor(locale, '/contact'), ...shareMeta(locale, '/contact', t('title'), description) };
}

function InfoCard({ icon: Icon, title, children }) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-lg flex items-start gap-4">
      <div className="w-12 h-12 bg-[#64734F]/10 rounded-full flex items-center justify-center flex-shrink-0">
        <Icon className="w-6 h-6 text-[#64734F]" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <h3 className="font-serif text-xl text-[#0F0F0F] mb-2">{title}</h3>
        {children}
      </div>
    </div>
  );
}

export default async function Contact({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tn, cats] = await Promise.all([getTranslations({ locale, namespace: 'contact' }), getTranslations({ locale, namespace: 'serviceNames' }), loadServiceCats(locale)]);
  // value 是后台原名（预填给客服看，保持英文），label 跟着语言走
  const groups = cats.map((cat) => ({
    id: cat.id,
    title: cat.title,
    services: cat.services.map((service) => ({ value: niceName(service.name), label: service.local?.name || (tn.has(service.name) ? tn(service.name) : niceName(service.name)) })),
  }));
  const strong = 'block text-gray-800 font-medium break-words';
  const note = 'text-sm text-gray-500 mt-1 leading-relaxed';
  return (
    <PageShell pill={t('eyebrow')} title={t('title')} lead={t('lead')} image={BANNERS.contact}>
      <PageLd locale={locale} page="contact" path="/contact" />
      <div className="grid lg:grid-cols-2 gap-[clamp(1rem,2vw,2.5rem)] animate-fadeInUp">
        {/* min-w-0：苹果浏览器按下拉框里最长那项算宽，最窄的手机上整页会左右晃（12-29） */}
        <div className="min-w-0 space-y-6">
          <InfoCard icon={MapPin} title={t('area.title')}>
            <b className={strong}>{t('area.value')}</b>
            <p className={note}>{t('area.note')}</p>
          </InfoCard>
          <InfoCard icon={MessageCircle} title={t('whatsapp.title')}>
            <a href={`tel:${COMPANY_PHONE.replace(/\s/g, '')}`} className={`${strong} hover:text-[#55633F]`}>{COMPANY_PHONE}</a>
            <p className={note}>{t('whatsapp.note')}</p>
          </InfoCard>
          <InfoCard icon={Mail} title={t('email.title')}>
            <a href={`mailto:${CONTACT_EMAIL}`} className={`${strong} hover:text-[#55633F]`}>{CONTACT_EMAIL}</a>
            <p className={note}>{t('email.note')}</p>
          </InfoCard>
          <InfoCard icon={Clock} title={t('hours.title')}>
            <b className={strong}>{t('hours.value')}</b>
            <p className={note}>{t('hours.note')}</p>
          </InfoCard>
          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <h3 className="font-serif text-xl text-[#0F0F0F] mb-4">{t('follow.title')}</h3>
            <div className="flex gap-4">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label={t('follow.instagram')} className="w-12 h-12 bg-[#64734F] rounded-full flex items-center justify-center text-white hover:bg-[#55633F] transition-colors duration-300"><Instagram className="w-6 h-6" /></a>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label={t('follow.facebook')} className="w-12 h-12 bg-[#64734F] rounded-full flex items-center justify-center text-white hover:bg-[#55633F] transition-colors duration-300"><Facebook className="w-6 h-6" /></a>
            </div>
          </div>
        </div>
        <div className="min-w-0 bg-white rounded-3xl p-6 md:p-10 shadow-lg self-start">
          <ContactForm groups={groups} />
        </div>
      </div>
    </PageShell>
  );
}
