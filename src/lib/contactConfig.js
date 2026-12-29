// EasyGoSpa 官网联系信息中央配置(老板 2026-07-19 更新)。所有电话/社媒/邮箱都从这里取,
// 改一处全站生效。WhatsApp 一键联系 + 联系表单/订阅改走 WhatsApp(无需邮件服务即刻送达)。
export const COMPANY_PHONE = '+63 964 857 0967';
export const WHATSAPP_NUMBER = '639648570967'; // wa.me 用的纯数字(去空格去+号)
export const FACEBOOK_URL = 'https://web.facebook.com/easygospa';
export const INSTAGRAM_URL = 'https://www.instagram.com/easygospa_services';
export const YOUTUBE_URL = 'https://www.youtube.com/@easygospa'; // 只写进给谷歌看的公司资料（lib/schema.js），页面上不显示
export const CONTACT_EMAIL = 'services@easygospa.com';
// 谷歌地图上的商家页（cid 是它的编号）
export const GOOGLE_MAPS_URL = 'https://www.google.com/maps?cid=17123112383852714850';
// 人工客服每天早上 10 点到晚上 11 点（老板 2026-12-24 定；预约仍是 24 小时）。看得见的那句在 messages 的 contact.hours.note，改了两边一起改
export const SUPPORT_HOURS = { opens: '10:00', closes: '23:00' };
// 公司注册资料（页脚、给搜索引擎看的资料共用），不翻译
export const COMPANY = {
  name: 'EASYGOSPA HOME MASSAGE SERVICES OPC',
  secNo: '2026060255013-01',
  street: 'Unit 706, Medical Towers Makati, 103 Rufino Street, Legazpi Village, Bel-Air',
  city: 'Makati City',
  region: 'Metro Manila',
  postalCode: '1209',
};
export const COMPANY_ADDRESS = `${COMPANY.street}, ${COMPANY.city}, ${COMPANY.region} ${COMPANY.postalCode}`;

export function whatsappLink(text = '') {
  return `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}
