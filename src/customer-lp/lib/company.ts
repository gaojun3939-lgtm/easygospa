// 公司和联系方式：全部照已经公开的地方抄（谷歌商店页「关于开发者」、.com 官网页脚和联系页、隐私政策），
// 三处写的一样。改了要三处一起改。
export const COMPANY = {
  legalName: 'EASYGOSPA HOME MASSAGE SERVICES OPC',
  secRegNo: '2026060255013-01',
  street: 'Unit 706, Medical Towers Makati, 103 Rufino Street, Legazpi Village, Bel-Air',
  city: 'Makati City',
  region: 'Metro Manila',
  postalCode: '1209',
  country: 'PH',
  phone: '+63 964 857 0967',
  phoneHref: 'tel:+639648570967',
  whatsapp: 'https://wa.me/639648570967',
  email: 'services@easygospa.com',
  facebook: 'https://www.facebook.com/easygospa',
  instagram: 'https://www.instagram.com/easygospa_services',
  /** 谷歌地图上的商家页（公司账号 easygospainfo 管理的那个，cid 是它的编号） */
  googleMaps: 'https://www.google.com/maps?cid=17123112383852714850',
  refunds: 'https://www.easygospa.com/terms-of-service#refunds',
  terms: 'https://www.easygospa.com/terms-of-service',
  privacy: 'https://www.easygospa.com/privacy-policy',
} as const

export const COMPANY_ADDRESS = `${COMPANY.street}, ${COMPANY.city}, ${COMPANY.region} ${COMPANY.postalCode}, Philippines`
