// 页脚那一排城区链接，链到菲律宾本地站 easygospa.ph 的城区页（2026-12-02 老板在窗口 8 定「加，交窗口 5」）。
// 网址尾巴和七种语言的区名都照窗口 8 给的那份单子，顺序一一对应。繁体链 /zh-tw（12-29 起，.ph 有繁体了）。
// 「服务范围」页那 29 个城市链接也从这里拿网址（phCityHref），链接文字在 messages/<语言>/coverage.json 的 cities。
const SLUGS = [
  'makati', 'bgc-taguig', 'pasay', 'manila', 'mandaluyong', 'pasig',
  'quezon-city', 'paranaque', 'san-juan', 'pateros', 'marikina', 'las-pinas',
  'muntinlupa', 'caloocan', 'malabon', 'navotas', 'valenzuela',
]

const PREFIX = { en: '', 'zh-Hans': '/zh', 'zh-Hant': '/zh-tw', ja: '/ja', ko: '/ko', vi: '/vi', th: '/th' }

const NAMES = {
  en: [
    'Makati', 'BGC, Taguig', 'Pasay', 'Manila', 'Mandaluyong', 'Pasig',
    'Quezon City', 'Parañaque', 'San Juan', 'Pateros', 'Marikina', 'Las Piñas',
    'Muntinlupa', 'Caloocan', 'Malabon', 'Navotas', 'Valenzuela',
  ],
  'zh-Hans': [
    '马卡蒂', 'BGC（达义）', '帕赛', '马尼拉市', '曼达卢永', '帕西格',
    '奎松市', '帕拉纳克', '圣胡安', '帕特罗斯', '马里基纳', '拉斯皮尼亚斯',
    '蒙廷卢帕', '卡洛奥坎', '马拉邦', '纳沃塔斯', '巴伦苏埃拉',
  ],
  'zh-Hant': [
    '馬卡蒂', 'BGC（達義）', '帕賽', '馬尼拉市', '曼達盧永', '帕西格',
    '奎松市', '帕拉納克', '聖胡安', '帕特羅斯', '馬里基納', '拉斯皮尼亞斯',
    '蒙廷盧帕', '卡洛奧坎', '馬拉邦', '納沃塔斯', '巴倫蘇埃拉',
  ],
  ja: [
    'マカティ', 'BGC・タギッグ', 'パサイ', 'マニラ市', 'マンダルヨン', 'パシッグ',
    'ケソン市', 'パラニャーケ', 'サン・フアン', 'パテロス', 'マリキナ', 'ラス・ピニャス',
    'モンテンルパ', 'カローカン', 'マラボン', 'ナボタス', 'バレンズエラ',
  ],
  ko: [
    '마카티', 'BGC·타기그', '파사이', '마닐라', '만달루용', '파식',
    '케손시티', '파라냐케', '산후안', '파테로스', '마리키나', '라스피냐스',
    '문틴루파', '칼로오칸', '말라본', '나보타스', '발렌수엘라',
  ],
  th: [
    'มากาติ', 'BGC ตากิก', 'ปาไซ', 'มะนิลา', 'มันดาลูยอง', 'ปาซิก',
    'เกซอนซิตี', 'ปารัญญาเก', 'ซานฮวน', 'ปาเตโรส', 'มาริกินา', 'ลัสปิญาส',
    'มุนตินลูปา', 'คาโลโอคัน', 'มาลาบอน', 'นาโวตัส', 'บาเลนซูเอลา',
  ],
}
// 越南文的区名跟英文一样
NAMES.vi = NAMES.en

/** easygospa.ph 上这个城市的「上门按摩」页，跟当前语言走 */
export const phCityHref = (locale, slug) => `https://easygospa.ph${PREFIX[locale] ?? ''}/home-service-massage/${slug}`

export function phDistricts(locale) {
  const names = NAMES[locale] || NAMES.en
  return SLUGS.map((slug, i) => ({ slug, name: names[i], href: phCityHref(locale, slug) }))
}
