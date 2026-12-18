import type { Faq } from '@/customer-lp/lib/faq'
import type { Book3Copy, Vars } from '../BookView3'

// 客人广告页·简体 /zh/book（12-17 晚第三版起是母版，深夜第五版）：老板「以中文版为母版」，中文写成正式成品，别的七种语言照这份一句一句译。
// 12-18 老板「客人跟技师不一样」：简体客人页跟另外七种一样是正式语言页（只有招技师中文页 /zh/join 永不上正式站）。
//   原来叫 bookZhCheck.ts（中文核对页），12-18 挪进 book3/ 改名 zh.ts，跟别的语言同一种写法。
// 第五版的字照主窗口交接文件「第五版」那段；第六版（12-18 老板「改」）：去掉「你担心的」、今晚 9 点改成「如何预约」五步、推荐那块照 /join 重做。
// 说法照 App 简体中文版的叫法（立即上门、预约上门、开工码、加钟、合作、找朋友付……），截图也是简体中文 App。
// ⛔ 不用「她」指技师（有男技师），一律写「技师」。不写车费规则（还没定）。
// 标题里有英文字母、数字的，前后用不断行空格：中文标题按词拆成小块（.w 是 inline-block），普通空格落在块尾会被吃掉
const faq = (id: string, q: string, a: string): Faq => ({ id, q, a, group: 'booking' })

export const BOOK3_ZH = (v: Vars): Book3Copy => ({
  shotLang: 'zh',
  badge: '全菲律宾上门按摩',
  // 第七版（12-18 老板「改」）：第一屏三行字照主窗口抄
  title: '足不出户，享受按摩',
  title2: 'EasyGoSpa 上门按摩服务',
  lead: '下载 App，可查看您附近的技师',
  tap: `${v.minutes} 分钟 ${v.from} 起`,
  heroAlt: '傍晚在家阳台躺椅上，旁边一杯红酒，拿手机在 EasyGoSpa App 上看技师',
  // 第一屏下面一排信任标签（12-18 老板「展示出客人想要的几个点」→「做 做的好看点」）：大厂短叫法，标题四字 + 一行小字；都是页面和问答里现有的规矩，没另编承诺
  trust: [
    { key: 'legit', title: '正规专业', text: '仅提供正规按摩服务' },
    { key: 'licensed', title: '持证上岗', text: '实名认证，资质逐一审核' },
    { key: 'price', title: '明码标价', text: '下单前确认总价' },
    { key: 'person', title: '本人上门', text: '非本人上门，全额退款' },
    // 12-18 老板「好评你是不是忘记了？你的评价对于我们很重要」→「做」：跟英文页 Real reviews only 同一条规矩
    { key: 'reviews', title: '真实评价', text: '仅限完成订单的客人评价' },
  ],
  // 如何预约（12-18 老板「就是让你介绍下我们app的功能」）：五步，不写时间。
  // ① 是不登录拍的真实首页（正式数据：附近 9 位、在线 9 位、全部 36 位），换掉了测试号拍的旧图；② 还用 Mia 详情页（不登录点不开详情，老板「真实的案列 就用mia」）
  howTitle: '如何预约',
  howText: '五步，在家享受专业按摩',
  how: [
    {
      title: '查看附近技师',
      text: '打开 EasyGoSpa，即可查看附近可预约的技师。',
      // 换图一律用新文件名（图片缓存 7 天，原名覆盖老板浏览器里还是旧图）
      shots: [{ name: 'story-nearby-1218', alt: 'EasyGoSpa App 首页：附近可预约的技师' }],
    },
    {
      title: '了解技师',
      text: '除工作照外，还可查看生活照与技师的自我介绍。',
      shots: [
        { name: 'story-detail', alt: 'EasyGoSpa App 技师详情页：工作照' },
        { name: 'story-life', alt: 'EasyGoSpa App 技师详情页里的生活照' },
        { name: 'story-intro-1218', alt: 'EasyGoSpa App 技师的自我介绍' },
      ],
      stack: true,
    },
    {
      title: '选择项目与付款方式',
      text: '支持立即上门与预约上门。可用 GCash、Maya、GrabPay、ShopeePay、网银、扫码或现金付款。',
      shots: [
        { name: 'story-pick', alt: 'EasyGoSpa App 选项目和时长' },
        { name: 'story-now', alt: 'EasyGoSpa App 选择上门时间：立即上门、预约上门' },
        { name: 'story-paysheet', alt: 'EasyGoSpa App 付款方式' },
      ],
    },
    {
      title: '实时追踪订单',
      text: '接单、出发、到达，订单进度实时更新。',
      shots: [{ name: 'story-onway', alt: 'EasyGoSpa App 预约进度' }],
    },
    {
      title: '专属开工码，服务时长清晰可见',
      text: '线上付款后获得专属开工码，见到技师本人后告知，即开始服务。服务时长实时显示，如需延长，可在 App 内加钟。服务结束后，你的评价对我们很重要。',
      shots: [
        { name: 'story-code-mark', alt: 'EasyGoSpa App 订单页上的开工码' },
        { name: 'story-timer', alt: 'EasyGoSpa App 服务中：剩余时间、加钟' },
      ],
    },
  ],
  priceTitle: '项目和价钱',
  priceText: '每位技师价钱都一样。下单前，App 里就写清总价。',
  // 每项一句：意思照官网项目说明（这套字典 serviceCopy 里的 tagline + goodFor），只压短，不另编功效
  svcUse: {
    'swedish-massage': '手法轻柔连贯，让全身慢慢松下来。适合第一次按、想好好放松。',
    'deep-tissue-massage': '力度沉稳，按进紧绷的地方。适合久坐肩颈僵硬、运动后肌肉发紧。',
    'thai-dry-massage': '不用精油，按压加拉伸。适合全身发僵、不想脱衣服。',
    'hot-stone-massage': '温热的石头配合缓慢手法。适合肩背发紧、在空调房待了一整天。',
    'aromatherapy-massage': '天然精油，配合非常轻柔的手法。适合压力大、晚上不容易睡着。',
    'shiatsu-massage': '日式手指和掌心按压，不用精油。适合顽固结节、喜欢力度大一点。',
  },
  checkTitle: '每位技师我们怎么把关',
  checks: [
    { key: 'licensed', title: '持证上岗', text: '技师都受过培训、持证上岗。每位技师的资料都经我们审核，才能接单。' },
    { key: 'id', title: '证件和自拍都核过', text: '每位技师接第一单之前，证件和自拍都核对过。你看到的是本人真实照片。' },
    { key: 'lessons', title: '先学完必修课', text: '新技师要先在 App 里学完必修课，才能接第一单。' },
    { key: 'credit', title: '爽约要扣信用分', text: '技师爽约，或接了单又取消，都会扣信用分。扣多了会停接单一段时间。' },
    {
      key: 'badge',
      title: '金牌银牌靠真实好评',
      text: v.goldRate === null ? '客人每次按完都给技师打分。挑之前先看评价。' : `最近好评超过 ${v.goldRate}% 的技师，才拿得到金牌、银牌。`,
    },
  ],
  // 一次邀请，两年分红（12-18 主窗口整批）：照正式站招技师页 /join 推荐那块的样子——算账卡、计算器、七步截图（招技师中文页那七张示例图）、规则小字
  refer: {
    title: '一次邀请，两年分红',
    // 12-18 老板「这个不说好友 是通过你的链接注册的客户 或者技师」
    text: '通过你的链接注册的客人或技师，两年内每完成一单，你都拿 ₱100，直接进你的钱包。',
    rest: '分享一次就够，对方一直在约、一直在接单，你就一直有收入。',
    boxTitle: '不是一次性奖励，是每一单',
    examples: ['1 位客人，两年内约 100 次', '1 位技师，两年内完成 100 单'],
    toYou: '归你',
    noLimit: '不封顶，邀请得越多，赚得越多。',
    calc: {
      title: '推荐计算器',
      customers: '邀请几位客人',
      custTimes: '每人每月约几次',
      therapists: '邀请几位技师',
      therBookings: '每人每月几单',
      result: '每月多赚 {x}',
      total: '两年共 {y}',
      fine: '按你填的数估算',
      less: '减少',
      more: '增加',
    },
    tryHint: '点 ＋ − 试试',
    sample: '示例',
    sampleNote: '名字和金额为示例',
    steps: [
      { title: '点分享', text: '在「合作」页点「分享邀请卡」，选邀请客人还是邀请技师。', src: '/images/lpc1218/join/refer-share-zh.webp' },
      { title: '发出去', text: '发到 Facebook、WhatsApp 或群聊。', src: '/images/lpc1218/join/refer-card-zh.webp' },
      { title: '对方注册', text: '进度显示「已注册」。', src: '/images/lpc1218/join/refer-signed-zh.webp' },
      { title: '对方下单', text: '进度显示「已下单」。', src: '/images/lpc1218/join/refer-booked-zh.webp' },
      { title: '钱到账', text: '对方每完成一单，₱100 进你的钱包，有到账通知。', src: '/images/lpc1218/book/zh/refer-banner-1218.webp' },
      { title: '每一单都有记录', text: '每笔佣金都有明细。', src: '/images/lpc1218/join/refer-zh-3.webp' },
      { title: '提现', text: '满 ₱100 可提现到 GCash、Maya 或银行卡，几分钟到账。', src: '/images/lpc1218/join/refer-zh-7.webp' },
    ],
    rules: [
      '仅限新注册用户。',
      '技师审核通过、开始接单后才算。',
      '取消、退款的单不算。',
      '两年从对方注册那天算起。',
      '先点了谁的链接，就算谁的。',
      '佣金由平台出，不从技师收入里扣。',
      '每笔提现手续费 ₱15。',
    ],
  },
  letterTitle: '写给第一次用的你',
  letter: {
    body: [
      '你好。',
      '上门按摩，大家最怕三件事：来的人跟照片不一样，到了临时加价，时间按不满。',
      'EasyGoSpa 就是冲着这三件事做的：来的人跟照片上不是同一位，就全额退款；价钱下单前就定了；报了开工码才开始计时，App 上看得见。',
      '我们的技师都经过实名审核，靠手艺和评价接单，你的每一条评价都很重要。',
      '累了，就在家好好按一次。',
    ],
    sign: '—— EasyGoSpa 团队',
  },
  faqTitle: '常问的问题',
  faqs: [
    faq('same', '来的不是我约的技师怎么办？', '全额退款。上门的必须是你在 App 里选的那一位，跟技师照片上是同一个人。'),
    faq('cancel', '怎么取消？', '技师接单前，在 App 里自己取消，不收钱。接单后要取消，联系客服。技师出发后取消，要收取消费。'),
    faq('tomorrow', '能约明天吗？', '能。选「预约上门」，可以约今天、明天，最早 1 小时后，半小时一格。'),
    faq('paid', '线上付了，到了还要付现金吗？', '不用。把订单页上的开工码报给技师，就开始服务。'),
    faq('fee', '手续费谁出？', '线上付的支付平台手续费 EasyGoSpa 出，App 上写多少就付多少。'),
    faq('friend', '不想用自己的手机付？', '选「找朋友付」，发一个付款链接给朋友。'),
    faq('time', '时间怎么算？', '按摩开始才开始计时。App 里看得到还剩几分钟、几点结束。约 90 分钟，就按足 90 分钟。'),
    faq('bring', '技师带什么？', '毛巾和按摩油技师带，你不用准备。技师不带按摩床，有个能躺的地方就行，一般就在你自己的床上。'),
    faq('stay', '我住酒店或公寓，能来吗？', '能。住酒店：把酒店名和房号写进地址备注，有些酒店要在前台登记访客。住公寓：有些楼要先跟大堂或保安说一声有访客。'),
    faq('gender', '有男技师、女技师吗？', '都有。App 里能看到每位技师的照片和资料。现在附近有谁，以 App 里显示的为准。'),
    faq('tips', '要给小费吗？', '不用，按 App 上显示的金额付就行。你愿意给小费的话，全部归技师，EasyGoSpa 一分不抽，技师也不会主动要。'),
    faq('two', '我们两个人都想按，怎么约？', '约两张单，一人一张，各选一位技师、选同一个时间。一张单只来一位技师。新账号一次只能有 1 张单，所以第一次约的话，另一位用自己的账号约。'),
    faq('health', '我怀孕了或有伤，怎么办？', '请如实告诉技师，包括受伤、过敏或别的身体状况。可以写在给技师的备注里，也可以在技师接单后发消息说。不适合按的，技师可以拒绝。'),
    faq('areas', '哪些地方能约？', `全菲律宾都能约。打开 EasyGoSpa 就能看到你附近有空的技师；技师最远去 ${v.maxKm} 公里，App 里会显示谁能到你那儿。`),
  ],
  areasTitle: '热门地区',
  getApp: '下载 EasyGoSpa，现在就约',
  tabs: { how: '如何预约', promise: '保障', prices: '价格', getApp: '下载 App' },
  headGet: { full: '下载 App', short: '下载 App', tiny: '下载' },
})
