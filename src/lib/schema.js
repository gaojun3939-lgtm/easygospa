import { getTranslations } from 'next-intl/server';
import { SITE, languageOf, localePath } from '@/i18n/routing';
import { serviceView, photoFor } from '@/components/site/serviceText';
import { COMPANY, COMPANY_PHONE, CONTACT_EMAIL, FACEBOOK_URL, GOOGLE_MAPS_URL, INSTAGRAM_URL, YOUTUBE_URL, SUPPORT_HOURS } from './contactConfig';
import { APP_STORE_URL, PACKAGE, isOnAppStore, isOnGooglePlay } from './appStores.mjs';

// 给谷歌、必应和 AI 看的结构化资料（schema.org），客人看不到。写的都跟页面上看得见的是同一份：
// 公司资料读 contactConfig、价钱读后台、问答和项目名读 messages。不写评分、下载量这类我们没有的数字。
const ORG_ID = `${SITE}/#organization`;
const PLAY_URL = `https://play.google.com/store/apps/details?id=${PACKAGE}`;
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/** 已经上架的商店页 */
export async function storeLinks() {
  const [onPlay, onApple] = await Promise.all([isOnGooglePlay(), isOnAppStore()]);
  return [...(onApple ? [APP_STORE_URL] : []), ...(onPlay ? [PLAY_URL] : [])];
}

/** 全站都有：我们是谁（公司、客服时间、别处的官方页面）+ 这个网站 */
export async function siteSchema(locale) {
  const [t, stores] = await Promise.all([getTranslations({ locale, namespace: 'meta.site' }), storeLinks()]);
  return [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'EasyGoSpa',
      legalName: COMPANY.name,
      identifier: { '@type': 'PropertyValue', propertyID: 'SEC Reg. No.', value: COMPANY.secNo },
      description: t('description'),
      url: `${SITE}/`,
      logo: `${SITE}/easygospa-app-icon.png`,
      email: CONTACT_EMAIL,
      telephone: COMPANY_PHONE,
      address: {
        '@type': 'PostalAddress',
        streetAddress: COMPANY.street,
        addressLocality: COMPANY.city,
        addressRegion: COMPANY.region,
        postalCode: COMPANY.postalCode,
        addressCountry: 'PH',
      },
      areaServed: { '@type': 'Country', name: 'Philippines' },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        telephone: COMPANY_PHONE,
        email: CONTACT_EMAIL,
        hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS, ...SUPPORT_HOURS },
      },
      // 脸书写 www 那个正式网址（web. 是同一页）
      sameAs: [FACEBOOK_URL.replace('//web.', '//www.'), INSTAGRAM_URL, YOUTUBE_URL, GOOGLE_MAPS_URL, ...stores, 'https://easygospa.ph'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      name: 'EasyGoSpa',
      url: `${SITE}/`,
      inLanguage: languageOf(locale).hreflang,
      publisher: { '@id': ORG_ID },
    },
  ];
}

/** App 资料：名字、一句介绍（跟首页下载那块看得见的是同一句）、图标、两家商店的下载链接 */
export async function appSchema(locale) {
  const [t, stores] = await Promise.all([getTranslations({ locale, namespace: 'home.app' }), storeLinks()]);
  return {
    '@type': 'MobileApplication',
    '@id': `${SITE}/#app`,
    name: 'EasyGoSpa',
    description: t('what'),
    url: `${SITE}/`,
    image: `${SITE}/easygospa-app-icon.png`,
    operatingSystem: 'iOS, Android',
    applicationCategory: 'HealthApplication',
    installUrl: stores,
    sameAs: stores,
    publisher: { '@id': ORG_ID },
  };
}

/** 问答：跟首页「常见问题」是同一份字 */
export async function faqSchema(locale, keys, values) {
  const t = await getTranslations({ locale, namespace: 'home.faq' });
  return {
    '@type': 'FAQPage',
    mainEntity: keys.map((key) => ({
      '@type': 'Question',
      name: t(`${key}.q`),
      acceptedAnswer: { '@type': 'Answer', text: t(`${key}.a`, values) },
    })),
  };
}

/** 在售的每个项目一条，每档时长一个价。cats 就是页面上用的那份（lib/serviceCats.js），价钱不会两样 */
export async function serviceSchema(locale, cats) {
  const space = (namespace) => getTranslations({ locale, namespace });
  const [t, tn, ti, tAlt, common] = await Promise.all([space('common'), space('serviceNames'), space('serviceInfo'), space('services.photoAlt'), space('services.commonNames')]);
  return cats.flatMap((cat) => cat.services.map((service) => {
    const view = serviceView(service, { tn, ti, tAlt });
    // 按摩六项的菜单名跟客人平时的叫法不一样（Deep tissue → Deep tissue massage），两个都写
    const key = service.local ? '' : photoFor(service.name).key;
    const usual = key && common.has(key) ? common(key) : view.name;
    return {
      '@type': 'Service',
      name: view.name,
      ...(usual !== view.name ? { alternateName: usual } : {}),
      serviceType: usual,
      category: cat.title,
      ...(view.description ? { description: view.description } : {}),
      image: `${SITE}${view.photo.src}`,
      url: `${SITE}${localePath(locale, '/services')}#${cat.id}`,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'Philippines' },
      offers: view.options.filter((o) => Number(o.price) > 0).map((o) => ({
        '@type': 'Offer',
        name: t('minutes', { count: o.durationMinutes }),
        price: Number(o.price),
        priceCurrency: 'PHP',
      })),
    };
  }));
}

/** 内页在网站里的位置：首页 › 这一页。key 是 sitemapPage.pages 里的名字 */
export async function crumbSchema(locale, key, path) {
  const t = await getTranslations({ locale, namespace: 'sitemapPage' });
  const name = key === 'sitemap' ? t('title') : t(`pages.${key}.name`);
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'EasyGoSpa', path: '/' }, { name, path }].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE}${localePath(locale, item.path)}`,
    })),
  };
}
