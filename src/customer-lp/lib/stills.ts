// 自家静物图（11-11 老板给 easygospa.com 挑定的那套，11-15「照 .com 重做」搬到 .ph）：
// 同一张台面、同一种傍晚窗光、深绿莲花包、橄榄绿条纹毛巾、橄榄枝，没有人脸、没有按摩床。
// 项目和图片以官网为准（11-15 老板「所有的项目 以 官网为主」），图跟官网 public/global/photos 同一批文件。
// svc = 项目卡和项目页用的横图；need = 「身体需要什么」卡片用的方图。App 以后加新项目，没配到的先用精油那张。
const STILLS: Record<string, { svc: string; need: string }> = {
  'swedish-massage': { svc: '/images/lpc1218/still/svc-swedish.webp', need: '/images/lpc1218/still/need-relax.webp' },
  'deep-tissue-massage': { svc: '/images/lpc1218/still/svc-deep.webp', need: '/images/lpc1218/still/need-muscles.webp' },
  'thai-dry-massage': { svc: '/images/lpc1218/still/svc-thai.webp', need: '/images/lpc1218/still/need-stretch.webp' },
  'hot-stone-massage': { svc: '/images/lpc1218/still/svc-stone.webp', need: '/images/lpc1218/still/need-warmth.webp' },
  'aromatherapy-massage': { svc: '/images/lpc1218/still/svc-aroma.webp', need: '/images/lpc1218/still/need-calm.webp' },
  'shiatsu-massage': { svc: '/images/lpc1218/still/svc-shiatsu.webp', need: '/images/lpc1218/still/need-pressure.webp' },
}
const FALLBACK = { svc: '/images/lpc1218/still/svc-swedish.webp', need: '/images/lpc1218/still/need-relax.webp' }

export const serviceStill = (id: string, kind: 'svc' | 'need' = 'svc') => (STILLS[id] ?? FALLBACK)[kind]
