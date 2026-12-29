import { getTranslations } from 'next-intl/server';
import { loadPublicServiceMenu } from './publicServiceMenu.mjs';
import { loadBeautyMenu } from './beautyMenu.mjs';
import { peso } from '@/components/site/serviceText';

// 三大类入口：按摩 / 美容美甲 / 造型（跟 App 首页、easygospa.ph 首页同一种分类、同一套照片）。首页、服务项目页、价格页共用。
// pos：首页大卡的字在左上角；tabPos：另外两页小卡的字在左下角。图各挪一点，字不压到指甲和脸
const LOOK = {
  massage: { img: '/global/photos/svc-swedish.webp' },
  beauty: { img: '/global/photos/cat-beauty-1223.webp', pos: '50% 34%', tabPos: '50% 82%' },
  styling: { img: '/global/photos/cat-styling-1223.webp', pos: '50% 30%', tabPos: '50% 30%' },
};
// 每项一张图，跟 App 里同一个项目用的是同一张，文件名 = App 的项目编号；后台以后新加的项目先用那一类的大图，不会空着
const ITEM_PHOTOS = new Set([
  'gel-manicure', 'gel-pedicure', 'nail-extensions', 'korean-full-body-scrub', 'underarm-waxing', 'full-leg-waxing', 'full-arm-waxing',
  'stomach-waxing', 'bikini-waxing', 'chest-waxing', 'event-makeup', 'photoshoot-makeup', 'bridal-makeup', 'haircut', 'hairstyling',
]);

const lowest = (services) => Math.min(...services.flatMap((s) => (s.durationOptions || []).map((o) => Number(o.price)).filter((p) => p > 0)));

/** 回在售的几大类：[{ id, title, sub, price, img, alt, pos, tabPos, services }]；哪一类一个项目都没有就不出那一类 */
export async function loadServiceCats(locale) {
  const [massage, more, t, tc, tAlt] = await Promise.all([
    loadPublicServiceMenu(),
    loadBeautyMenu(),
    getTranslations({ locale, namespace: 'beauty' }),
    getTranslations({ locale, namespace: 'common' }),
    getTranslations({ locale, namespace: 'services.photoAlt' }),
  ]);
  // 三类大图的说明；按摩那张就是瑞典按摩的图
  const catAlt = { massage: tAlt('swedish'), beauty: t('beauty.alt'), styling: t('styling.alt') };
  // 名字、介绍按语言在 messages/<语言>/beauty.json；后台新加、还没翻的项目先显示后台原文
  const local = (service, cat) => ({
    ...service,
    local: {
      name: t.has(`items.${service.id}.name`) ? t(`items.${service.id}.name`) : service.name,
      description: t.has(`items.${service.id}.text`) ? t(`items.${service.id}.text`) : service.description,
      photo: ITEM_PHOTOS.has(service.id)
        ? { src: `/global/photos/beauty/${service.id}-1222.webp`, alt: t(`items.${service.id}.alt`) }
        : { src: LOOK[cat].img, alt: catAlt[cat] },
    },
  });
  const lists = { massage, beauty: more.beauty.map((s) => local(s, 'beauty')), styling: more.styling.map((s) => local(s, 'styling')) };
  return Object.keys(LOOK).filter((id) => lists[id].length).map((id) => ({
    id,
    ...LOOK[id],
    alt: catAlt[id],
    title: t(`${id}.title`),
    sub: t(`${id}.sub`),
    price: tc('fromPrice', { price: peso(lowest(lists[id])) }),
    services: lists[id],
  }));
}

/** 按摩这个时长最便宜的一档，不写就是 60 分钟（首页大图、标题和简介里的「多少钱起」）；没有就回 null */
export function massageFrom(cats, minutes = 60) {
  const prices = (cats.find((cat) => cat.id === 'massage')?.services || [])
    .flatMap((s) => s.durationOptions || [])
    .filter((o) => Number(o.durationMinutes) === minutes)
    .map((o) => Number(o.price))
    .filter((p) => p > 0);
  return prices.length ? Math.min(...prices) : null;
}
