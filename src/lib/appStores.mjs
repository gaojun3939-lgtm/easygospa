// App 两家商店（推荐页、首页「下载 App」、页脚、/app 二维码跳转共用一份）。
// 谷歌也直接当已上架（12-25 改）：原来每小时去谷歌商店现查一次，谷歌慢了超过 3 秒就当成没上架，
// 那一页会写「即将上架」最多一小时，安卓手机点下载还会被送回首页。App 早就上架了，跟苹果、.ph 一样不查。
// 苹果 2026-11-10 已过审上架（老板：「苹果过审了，把连接换成真实的」），直接当已上架；
// 原来查 iTunes 接口，刚过审那几天接口还返回「查不到」，按钮会一直写「即将上架」，所以不查了。
// 同日上架国家放开到 147 国（不含欧盟、中国大陆），全球站用不带国家的通用网址，苹果按客人所在地打开对应商店页。
export const PACKAGE = 'com.easygospa.app';
export const IOS_APP_ID = '6828713492';
export const APP_STORE_URL = `https://apps.apple.com/app/id${IOS_APP_ID}`;

// referrer 会被谷歌商店带进 App（推荐码就是这样传的）；官网来的只标来源
export function playStoreUrl(referrer = 'utm_source=website') {
  return `https://play.google.com/store/apps/details?id=${PACKAGE}&referrer=${encodeURIComponent(referrer)}`;
}

export const isOnAppStore = async () => true;
export const isOnGooglePlay = async () => true;
