import { COMPANY } from '@/lib/contactConfig'

// 首页「常见问题」的顺序。看得见的那块（GoodToKnow）和给搜索引擎看的那份（lib/schema.js）都按这个，字在 messages 的 home.faq
export const FAQ_KEYS = ['beauty', 'legit', 'pay', 'tips', 'where', 'choose', 'when', 'ondemand', 'hotel', 'mobile', 'fullbody']

// 「靠谱吗」那条（2026-12-29：谷歌上有人搜我们的名字、接着搜 is this legit）里的公司名、注册号、城市，跟页脚同一份资料；
// 字照 easygospa.ph 的问答，长地址只写城市（完整的页脚有），电脑上轮播才不会高一截
export const FAQ_VALUES = { company: COMPANY.name, number: COMPANY.secNo, city: COMPANY.city }
