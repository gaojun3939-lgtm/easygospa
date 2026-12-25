// 简体中文（大陆用法）：结构、键名、函数和 en.ts 一一对应，少一条就编译不过。
// 术语跟 App 的 zh-CN.ts 走：上门按摩 / 车费 / 夜间费 / 线上付或到场付现金 / 认证技师 /「现在就来」「约个时间」/「分享行程」/「同意」。
// 价格、车费、公里数、钟点全部来自函数参数，不许写死。
import { peso } from '@/customer-lp/lib/format'
import type { Dict } from './en'

/**
 * 插进句子的值和中文挨着时，中间自动空一格（跟 App 一样：「15 分钟」「用 iPhone 扫码」「BGC 的价格」）。
 * 只处理插值两边；全角标点（，。（））旁边不加。
 */
const CJK_END = /[㐀-鿿]$/
const CJK_START = /^[㐀-鿿]/
const LATIN_END = /[A-Za-z0-9]$/
const LATIN_START = /^[A-Za-z0-9₱]/
const gap = (a: string, b: string) => ((CJK_END.test(a) && LATIN_START.test(b)) || (LATIN_END.test(a) && CJK_START.test(b)) ? ' ' : '')
const z = (strs: TemplateStringsArray, ...vals: (string | number)[]) =>
  strs.reduce((out, s, i) => {
    if (i === 0) return s
    const v = String(vals[i - 1])
    return out + gap(out, v) + v + gap(v, s) + s
  }, '')

/** 钟点：0 → 凌晨 0 点，6 → 早上 6 点，10 → 上午 10 点，12 → 中午 12 点，15 → 下午 3 点，18 → 晚上 6 点 */
const period = (h: number) => (h < 6 ? '凌晨' : h < 9 ? '早上' : h < 12 ? '上午' : h === 12 ? '中午' : h < 18 ? '下午' : '晚上')
const clock = (h: number) => (h > 12 ? h - 12 : h)
const hourZh = (h: number) => `${period(h)} ${clock(h)} 点`
/** 时段：「凌晨 0 点到早上 6 点」「早上 6 点到晚上 12 点」「晚上 10 点到 12 点」（同一段的不重复说「晚上」） */
const spanZh = (from: number, to: number) => {
  const end = to === 0 ? { p: '晚上', n: 12 } : { p: period(to), n: clock(to) }
  const endText = end.p === period(from) ? ` ${end.n} 点` : `${end.p} ${end.n} 点`
  return `${hourZh(from)}到${endText}`
}

const COMMON_PREPARE = ['一个能躺下的地方，床就可以。', '如果大堂或前台要登记访客，提前跟他们说一声。', '付现金的话，备好刚好的金额，确认前 App 里就能看到；线上付过的不用准备。']

const zh: Dict = {
  // ── 通用的写法 ──
  hour: (h) => hourZh(h),
  nightWindow: (from, to) => spanZh(from, to),
  travelLine: (tiers) => tiers.map((t) => z`${t.maxKm}公里内${peso(t.fee)}`).join('，'),
  areaList: (names) => names.join('、'),
  min: (m) => z`${m}分钟`,
  km: (n) => z`${n}公里`,

  // ── 顶栏、页脚、下载区这些每页都有的 ──
  header: {
    homeAria: 'EasyGoSpa 首页',
    navAria: '主导航',
    services: '按摩项目',
    prices: '价格',
    how: '预约流程',
    areas: '服务区域',
    faq: '常见问题',
    getApp: '下载 App',
    /** 菜单、圆章里名字下面那行小字 */
    tagline: '上门按摩',
    /** 手机上右上角菜单按钮（读屏念的） */
    openMenu: '打开菜单',
    closeMenu: '关闭菜单',
    langAria: '语言',
  },
  footer: {
    homeAria: 'EasyGoSpa 首页',
    intro: '大马尼拉上门按摩，24 小时营业。认证技师到您的公寓、住宅或酒店上门服务。在 EasyGoSpa App 预约，可线上付（扫码、GCash、Maya），也可技师到场后付现金。',
    facebook: 'Facebook',
    instagram: 'Instagram',
    maps: '在 Google 地图上查看 EasyGoSpa',
    massageAria: '按摩',
    massage: '按摩项目',
    hotel: '酒店按摩',
    prices: '价格',
    areasAria: '服务区域',
    areasHead: '上门按摩服务区域',
    companyAria: '公司',
    company: '公司',
    about: '关于我们',
    join: '成为技师',
    questions: '常见问题',
    contact: '联系我们',
    phone: '电话 · WhatsApp',
    email: '邮箱',
    hours: '营业时间',
    open: '24 小时营业',
    whatsapp: 'WhatsApp 联系我们',
    legal: (company, reg, year) => `© ${year} ${company} · SEC 注册号 ${reg}`,
    policiesAria: '政策',
    privacy: '隐私政策',
    terms: '服务条款',
    refunds: '退款政策',
  },
  getApp: {
    title: '下载 EasyGoSpa',
    storeBoth: 'EasyGoSpa 安卓手机和苹果手机（iPhone）都能用，在 Google Play（安卓）和 App Store（苹果）免费下载。',
    storePlay: 'Google Play 免费下载，App Store 即将上线。',
    storeApple: 'App Store 免费下载，Google Play 即将上线。',
    storeNone: '即将登陆 Google Play 和 App Store。',
    phoneBoth: '手机',
    phonePlay: '安卓手机',
    phoneApple: 'iPhone',
    scan: (phone) => [z`用${phone}扫码`, '下载 App'],
  },
  badges: {
    play: '下载应用，请到',
    playSoon: '即将登陆',
    apple: '下载应用，请到',
    appleSoon: '即将登陆',
    soon: '即将上线',
  },
  // 招技师页只有英文和他加禄语，这个语言的页面不放招技师的横条和那两句话
  recruit: null,
  blocks: {
    crumbAria: '当前位置',
    glanceAria: '概览',
    massage: '按摩',
  },
  calc: {
    massage: '按摩项目',
    duration: '时长',
    distance: '距离',
    start: '开始时间',
    within: (km) => z`${km}公里内`,
    range: (from, to) => spanZh(from, to),
    travel: '车费',
    night: '夜间费',
    total: '合计',
    pay: '可在 App 里线上付，也可技师到场后付现金。',
    note: '确认预约前，App 里会显示全部价格。',
  },
  picker: {
    from: (price) => z`${price}起`,
  },
  appSteps: {
    title: '三步约好',
    steps: [
      { title: '下载 EasyGoSpa', alt: 'EasyGoSpa App 欢迎页' },
      { title: '选技师、选项目', alt: '在 EasyGoSpa App 里选择项目和时长' },
      { title: '线上付或到场付现金', alt: '在 EasyGoSpa App 里确认前查看全部价格' },
    ],
  },
  map: {
    title: '服务区域',
    aria: 'EasyGoSpa 在大马尼拉的服务区域地图',
    focusAria: (name) => z`${name}在大马尼拉的位置图`,
    credit: '地图数据 ©',
    osm: 'OpenStreetMap 贡献者',
  },
  film: {
    aria: 'EasyGoSpa —— 大马尼拉上门按摩',
    eyebrow: '上门按摩 · 大马尼拉 · 24 小时',
    h1: '上门按摩，在 App 里约',
    line1: '认证技师到您的公寓、住宅或酒店。',
    line2: '可在 App 里线上付，也可技师到场后付现金。',
    get: '下载 EasyGoSpa',
    chaptersAria: '影片章节',
    chapters: ['马尼拉', '认证技师', '线上付或付现', '下载'],
    play: '播放',
    pause: '暂停',
    replay: '重播',
  },

  // ── 好几页都用的句子 ──
  common: {
    inArea: (name) => z`${name}上门按摩`,
    areasChips: '上门按摩服务区域',
    aboutEach: '了解每种按摩',
    chooseMassage: '选择按摩项目',
    questions: '常见问题',
    costTitle: '一共多少钱？',
    costText: '选好项目，马上看到总价。',
    moreIn: ['更多问题，请看', '全部问答', '。'],
    areaNote: (maxKm) => z`技师最远上门${maxKm}公里，App 会显示哪些技师能到您那里。`,
    confidenceTitle: '为什么可以放心预约',
    confidence: [
      { title: '身份已核验', text: '每位技师都核验过身份证件。', alt: 'EasyGoSpa App 技师资料页上的「EasyGoSpa 实名认证技师」标记' },
      { title: '团队人工审核', text: '每份资料都经我们团队审核，通过后才能接单。', alt: '技师提交证件后，EasyGoSpa App 里显示平台审核中的进度' },
      { title: '确认前先看价格', text: '项目费、车费和夜间费，都先列清楚。', alt: '确认预约前，EasyGoSpa App 列出的项目费、车费和合计' },
      { title: '挑选您满意的技师', text: '看照片和评分再挑，您选谁就是谁来。', alt: 'EasyGoSpa App 里的技师卡片，有照片、评分和现在是否有空' },
    ],
    payCash: { big: '线上付或付现金', small: '扫码、GCash、Maya 或到场付现金' },
    ldService: (service) => z`上门${service}`,
    ldOffer: (minutes) => z`${minutes}分钟`,
    ldAreaServed: (area) => `${area}（大马尼拉）`,
  },

  // ── 问答（全站同一份） ──
  faq: {
    groups: { booking: '预约', price: '价格和付款', therapist: '技师和安全', area: '服务范围' },
    items: (v) => ({
      book: { q: '怎么预约？', a: '下载 EasyGoSpa App，选一位附近的技师和按摩项目，确认就好。可以「现在就来」，也可以「约个时间」。' },
      later: { q: '可以提前预约吗？', a: '可以。除了现在就来，也可以约今天或明天的时间，最早 1 小时后。技师接单后，预约就定下来了。' },
      hours: { q: '24 小时营业吗？', a: z`是的，全天 24 小时。随时都能在 App 里预约，现在就来或约个时间都行。${v.nightWindow}开始的服务加收${v.nightFee}夜间费，确认前会显示。` },
      fast: { q: '技师多快能到？', a: '选「现在就来」后，您选的技师有 15 分钟时间接单。接单后，App 会按距离显示预计到达时间。' },
      noaccept: { q: '技师没接单怎么办？', a: '预约会自动取消，不收任何费用。App 接着会列出附近现在有空的技师，项目已经帮您填好，换一位就行。' },
      cancel: { q: '可以取消吗？', a: '技师接单前可以，直接在 App 里免费取消。技师接单后，请在预约进度页点「这一单遇到问题？」联系客服，客服可以帮您取消，或修改时间、地址、项目。' },
      multi: { q: '可以同时约多个按摩吗？', a: '可以。每个预约分开算，各有各的技师、各自付款。最多可以同时有 3 个进行中的预约；第一次下单的客人，第一单做完之前只能约 1 个。' },
      pay: { q: '怎么付款？', a: '两种都行：下单时在 App 里线上付（扫码、GCash 或 Maya），或技师到场时付现金。线上付过的，不用再付现金；技师到了，把订单页上的 4 位「开工码」报给技师，就开始服务。线上付也不多收钱。全部价格——项目费、车费，以及夜间费（如有）——确认前都会在 App 里显示。' },
      travel: { q: '车费多少？', a: z`看技师离您多远：${v.travelLine}。` },
      night: { q: '有夜间费吗？', a: z`有。${v.nightWindow}开始的服务，加收${v.nightFee}。确认前 App 会显示。` },
      same: { q: '每位技师价格都一样吗？', a: '一样。价格按项目和时长定，每位技师收费相同，只有车费按距离变化。' },
      tips: { q: '要给小费吗？', a: '不用，不需要给小费。按 App 上显示的金额付款就好，不会多收。' },
      addon: { q: '按摩中途可以加钟或加项目吗？', a: '可以。您和技师都可以在 App 里加，价格按 App 价目；对方 5 分钟内同意才会加上。加的钱可以线上付，也可以服务结束后付现金，每次由您自己选。选线上付的，对方同意后有 5 分钟付款，付了才会加上。' },
      verified: { q: '技师都经过认证吗？', a: '是的。每位技师都核验过身份证件，每份资料都经我们团队审核，通过后才能接单。' },
      choose: { q: '可以自己选技师吗？', a: '可以。您从列表里挑一位技师，预约只发给这位技师，别人接不了。' },
      bring: { q: '技师会带什么？', a: '按摩需要的东西，技师都会带。您只要准备一个能躺下的地方。' },
      pro: { q: '只提供正规按摩吗？', a: '是的。EasyGoSpa 只提供放松和保健按摩，不提供其他服务。您随时可以结束服务并联系客服。' },
      review: { q: '可以写评价吗？', a: '按摩结束后，每个预约可以评价一次：1 到 5 星、选几个标签、再写几句话。技师看不到是哪位客人写的，其他人只能看到您名字的首字母。' },
      areas: { q: '服务哪些区域？', a: z`${v.areaList}。技师最远上门${v.maxKm}公里，App 会显示哪些技师能到您那里。` },
      condo: { q: '公寓能上门吗？', a: z`能。大马尼拉的公寓、住宅和酒店都可以，离技师${v.maxKm}公里以内就行。有些大楼要求您提前跟大堂说一声有访客。` },
      hotel: { q: '酒店能上门吗？', a: '能。地址选您住的酒店房间，在地址备注里写上酒店名和房间号。有些酒店要求客人在前台登记访客。' },
      outside: { q: '我不在服务区域怎么办？', a: z`App 会拿您的地址对照每位技师自己设的服务范围，最远${v.maxKm}公里。如果暂时没有技师能到，预约前 App 就会告诉您。` },
    }),
  },

  // ── 17 个区、4 个项目 ──
  areaLocal: {
    makati: {
      about: '马卡蒂是大马尼拉的商务区。酒店和酒店式公寓集中在阿亚拉大道（Ayala Avenue）、Greenbelt 和 Glorietta 一带；萨尔塞多村（Salcedo Village）、莱加斯皮村（Legazpi Village）和洛克威尔（Rockwell）多是公寓楼；福布斯公园（Forbes Park）、达斯马里尼亚斯（Dasmariñas）、乌尔达内塔（Urdaneta）和贝尔艾尔（Bel-Air）是有门卫的独栋住宅区。',
      tips: [
        '住酒店：地址备注里写上酒店名和房间号，并提前告诉前台有访客。各家酒店的访客规矩不一样。',
        '住萨尔塞多、莱加斯皮或洛克威尔的公寓：先在大堂或礼宾台登记访客，地址里写楼名和单元号。',
        '住福布斯公园、达斯马里尼亚斯、乌尔达内塔或贝尔艾尔这类有门卫的住宅区：提前告诉门卫有访客，写清楚走哪个门。',
      ],
      faqs: [
        { q: '住在阿亚拉一带的酒店，能叫上门按摩到房间吗？', a: '能。地址备注里写上酒店名和房间号，提前告诉前台有访客。可下单时线上付，也可技师到场后付现金。' },
        { q: '我在洛克威尔或萨尔塞多的公寓门禁很严，技师进得去吗？', a: '能，只要大堂知道有人来。请先在大堂或礼宾台登记访客，地址备注里写楼名和单元号。' },
        { q: '福布斯公园、达斯马里尼亚斯、贝尔艾尔能来吗？', a: '能。请提前告诉住宅区门卫有访客，并在地址备注里写清楚走哪个门，免得技师在门口被拦。' },
      ],
    },
    'bgc-taguig': {
      about: '博尼法西奥环球城（BGC）是规划出来的新区，公寓楼、写字楼和商场围着 Bonifacio High Street、Uptown 和 Serendra 一带。麦金利山（McKinley Hill）有自己的公寓和别墅区，达义（Taguig）往 Lower Bicutan 方向多是独栋住宅。',
      tips: [
        '住 BGC 的公寓：大堂一般每位访客都要登记。写上楼名、栋号和单元号，并告诉礼宾台技师要来。',
        '住酒店：地址备注里写上酒店名和房间号，并提前告诉前台有访客。各家酒店的访客规矩不一样。',
        '住麦金利山或达义更外面的住宅区：提前告诉门卫有访客，地址备注里写一个地标。',
      ],
      faqs: [
        { q: 'BGC 的公寓能上门吗？', a: '能，直接到您的单元。请先在大堂或礼宾台登记访客，地址备注里写楼名和单元号。' },
        { q: '住在 BGC 的酒店能预约吗？', a: '能。地址备注里写上酒店名和房间号，提前告诉前台有访客。' },
        { q: '麦金利山和达义其他地方也能来吗？', a: '能，要看您附近有哪些技师在班。在 App 里输入地址，就能看到谁能到。' },
      ],
    },
    pasay: {
      about: '帕赛从机场一直延伸到马尼拉湾。大酒店和公寓集中在亚洲商城（Mall of Asia）和海湾一带，以及机场 3 号航站楼对面的 Newport City；老街区沿着 Taft 大道、罗哈斯大道（Roxas Boulevard）和 EDSA。',
      tips: [
        '住酒店：地址备注里写上酒店名和房间号，并提前告诉前台有访客。各家酒店的访客规矩不一样。',
        '刚下飞机？可以现在就叫，也可以约今天晚些或明天的时间，到酒店就能按。',
        '住公寓：大多数大堂会登记访客。写上楼名和单元号，并告诉大堂或礼宾台技师要来。',
      ],
      faqs: [
        { q: 'Newport City 机场旁的酒店能叫上门按摩吗？', a: '能。地址备注里写上酒店名和房间号，提前告诉前台有访客。' },
        { q: '我的航班深夜才到，还能约吗？', a: '能，我们 24 小时营业。现在就叫或约个时间都行；深夜如有夜间费，确认前 App 会先显示。' },
        { q: '亚洲商城附近的公寓能来吗？', a: '能。请先在大堂登记访客，地址备注里写楼名和单元号。' },
      ],
    },
    manila: {
      about: '马尼拉市老城区多、房子密。酒店沿着马拉迪（Malate）和埃尔米塔（Ermita）的罗哈斯大道；岷伦洛（Binondo）是老唐人街；三巴洛（Sampaloc）和大学带到处是学生公寓和宿舍；通多（Tondo）和圣安娜（Santa Ana）多是热闹街道上的住宅。',
      tips: [
        '住酒店：地址备注里写上酒店名和房间号，并提前告诉前台有访客。各家酒店的访客规矩不一样。',
        '住大学附近的学生公寓或宿舍：预约前先确认楼里的访客规矩。',
        '住小街上的房子：在地址备注里写一个地标（教堂、学校或商店）和大门颜色，技师一次就能找到。',
      ],
      faqs: [
        { q: '罗哈斯大道上的酒店能上门吗？', a: '能。地址备注里写上酒店名和房间号，提前告诉前台有访客。' },
        { q: '我家在岷伦洛或通多的小巷里，技师找得到吗？', a: '在地址备注里写一个地标（教堂、学校或商店）和大门颜色。技师路上也可以在 App 里给您发消息。' },
        { q: '我住在圣托马斯大学（UST）或大学带附近，公寓能来吗？', a: '能，只要您的大楼允许访客。请先确认楼里的规矩，地址备注里写楼名和单元号。' },
      ],
    },
    mandaluyong: {
      about: '曼达卢永夹在马卡蒂和奥蒂加斯（Ortigas）之间。靠奥蒂加斯那边，Shaw 大道、SM Megamall 和 Shangri-La Plaza 一带是高楼和商场；Boni 和 Pioneer 有较新的公寓；Wack Wack 和 Addition Hills 是住宅区。',
      tips: [
        '住公寓：大多数大堂会登记访客。写上楼名和单元号，并告诉大堂或礼宾台技师要来。',
        '住酒店：地址备注里写上酒店名和房间号，并提前告诉前台有访客。各家酒店的访客规矩不一样。',
        '住 Wack Wack 这类有门卫的住宅区：提前告诉门卫有访客，写清楚走哪个门。',
      ],
      faqs: [
        { q: 'Shaw 大道或 Boni 一带的公寓能来吗？', a: '能。请先在大堂登记访客，地址备注里写楼名和单元号。' },
        { q: '住在 Shangri-La Plaza 附近的酒店能约吗？', a: '能。地址备注里写上酒店名和房间号，提前告诉前台有访客。' },
        { q: 'Wack Wack 或 Addition Hills 的住宅能来吗？', a: '能。提前告诉门卫有访客，地址备注里写一个地标。' },
      ],
    },
    pasig: {
      about: '帕西格包括奥蒂加斯中心（Ortigas Center）的写字楼和公寓楼、美食街区卡皮托约（Kapitolyo）、C-5 和 Ugong 沿线较新的楼盘，以及往 Rosario、Santolan 方向的 Valle Verde 等有门卫的住宅区。',
      tips: [
        '住公寓：大多数大堂会登记访客。写上楼名和单元号，并告诉大堂或礼宾台技师要来。',
        '住 Valle Verde 这类有门卫的住宅区：提前告诉门卫有访客，写清楚走哪个门。',
        '住小街上的房子：在地址备注里写一个地标（教堂、学校或商店）和大门颜色，技师一次就能找到。',
      ],
      faqs: [
        { q: '奥蒂加斯中心的公寓能来吗？', a: '能。请先在大堂登记访客，地址备注里写楼名和单元号。' },
        { q: 'Valle Verde 或其他有门卫的住宅区能来吗？', a: '能。提前告诉门卫有访客，地址备注里写清楚走哪个门。' },
        { q: '我住在卡皮托约，技师怎么找到我家？', a: '在地址备注里写附近的地标和大门颜色。技师路上也可以在 App 里给您发消息。' },
      ],
    },
    'quezon-city': {
      about: '奎松市是大马尼拉最大的城市。公寓集中在 Eastwood、Vertis North 和库宝（Cubao）的 Araneta City 一带；迪利曼（Diliman）和卡蒂普南（Katipunan）是大学城；Tomas Morato 和 Timog 是餐厅街；White Plains、Corinthian Gardens、Teachers Village 等住宅区多是独栋房子。',
      tips: [
        '住公寓：大多数大堂会登记访客。写上楼名和单元号，并告诉大堂或礼宾台技师要来。',
        '住 White Plains、Corinthian Gardens 这类有门卫的住宅区：提前告诉门卫有访客，写清楚走哪个门。',
        '奎松市很大：在 App 里输入准确地址，看看哪些技师离您够近。',
      ],
      faqs: [
        { q: '奎松市全区都能来吗？', a: '奎松市很大：南边离奥蒂加斯和马卡蒂近，北边的 Fairview 和 Novaliches 就远得多。在 App 里输入地址，就能看到谁能到。' },
        { q: 'Eastwood、Vertis North 或库宝的公寓能来吗？', a: '能。请先在大堂登记访客，地址备注里写楼名和单元号。' },
        { q: 'White Plains 或 Corinthian Gardens 的住宅能来吗？', a: '能。提前告诉门卫有访客，地址备注里写清楚走哪个门。' },
      ],
    },
    paranaque: {
      about: '帕拉纳克有海湾边娱乐城（Entertainment City）的赌场度假酒店、机场附近和 Sucat 路沿线的公寓，还有 BF Homes、Merville、Multinational Village、Moonwalk、Sun Valley 这些大型住宅区。',
      tips: [
        '住酒店：地址备注里写上酒店名和房间号，并提前告诉前台有访客。各家酒店的访客规矩不一样。',
        '住 BF Homes 或其他大型住宅区：提前告诉门卫有访客，地址备注里写期数（Phase）和街名。',
        '住公寓：大多数大堂会登记访客。写上楼名和单元号，并告诉大堂或礼宾台技师要来。',
      ],
      faqs: [
        { q: '娱乐城的度假酒店能叫上门按摩吗？', a: '能。地址备注里写上酒店名和房间号，提前告诉前台有访客。' },
        { q: 'BF Homes 能来吗？', a: '能。BF Homes 很大，地址备注里请写期数、街名和一个地标，并告诉门卫有访客。' },
        { q: '我住在机场附近，深夜能约吗？', a: '能，我们 24 小时营业。深夜如有夜间费，确认前 App 会先显示。' },
      ],
    },
    'san-juan': {
      about: '圣胡安是个小城，以住宅为主。绿山（Greenhills）是中心，购物中心周围都是公寓；North Greenhills、West Crame 和 Little Baguio 是绿树成荫的住宅区；Pinaglabanan 一带是老街区。',
      tips: [
        '住公寓：大多数大堂会登记访客。写上楼名和单元号，并告诉大堂或礼宾台技师要来。',
        '住 North Greenhills 或 Little Baguio 这类住宅区：提前告诉门卫有访客，写清楚走哪个门。',
      ],
      faqs: [
        { q: '绿山一带的公寓能来吗？', a: '能。请先在大堂登记访客，地址备注里写楼名和单元号。' },
        { q: '绿山的住宅区能来吗？', a: '能。提前告诉门卫有访客，地址备注里写清楚走哪个门。' },
        { q: '圣胡安离你们的技师近吗？', a: '圣胡安夹在曼达卢永、奎松市和马尼拉市之间。在 App 里输入地址，就能准确看到谁能到。' },
      ],
    },
    pateros: {
      about: '帕特罗斯是大马尼拉现在唯一的「镇」：夹在帕西格和达义之间的河边小地方，一直以养鸭和鸭仔蛋（balut）出名。这里多是窄街上的住宅和小区，离 BGC 和 C-5 很近。',
      tips: [
        '住小街上的房子：在地址备注里写一个地标（教堂、学校或商店）和大门颜色，技师一次就能找到。',
        '住小区：提前告诉门卫有访客，写清楚走哪个门。',
      ],
      faqs: [
        { q: '帕特罗斯能来吗？', a: '能。它就在 BGC 和帕西格旁边。在 App 里输入地址，就能看到哪些技师能到。' },
        { q: '我家街道很窄，技师找得到吗？', a: '在地址备注里写一个地标和大门颜色。技师路上也可以在 App 里给您发消息。' },
        { q: '帕特罗斯的价格一样吗？', a: '一样。大马尼拉各区同价，只有车费按距离变化，下单前 App 会显示。' },
      ],
    },
    marikina: {
      about: '马里基纳是奎松市东边的河边城市，以做鞋和河滨公园出名。住处多是 Marikina Heights、Concepcion、Parang 等住宅区里的独栋房子；老城在 San Roque 和 Santa Elena 一带。',
      tips: [
        '住小街上的房子：在地址备注里写一个地标（教堂、学校或商店）和大门颜色，技师一次就能找到。',
        '住小区：提前告诉门卫有访客，写清楚走哪个门。',
        '下大雨时河边的路会慢；技师要是晚到，会在 App 里给您发消息。',
      ],
      faqs: [
        { q: '马里基纳能来吗？', a: '能，要看您附近有哪些技师在班。在 App 里输入地址，就能看到谁能到。' },
        { q: 'Marikina Heights 或 Concepcion 的住宅能来吗？', a: '能。提前告诉门卫有访客，地址备注里写一个地标。' },
        { q: '马里基纳要加钱吗？', a: '没有按区加价，只有车费按距离变化，下单前 App 会显示全部价格。' },
      ],
    },
    'las-pinas': {
      about: '拉斯皮尼亚斯是南边一座以住宅区和小区为主的城市：BF Resort、Almanza、Talon、Pamplona，沿着 Alabang–Zapote 路和 Daang Hari。老城在竹管风琴（Bamboo Organ）教堂一带。',
      tips: [
        '住住宅区或小区：提前告诉门卫有访客，地址备注里写期数（Phase）和街名。',
        '住小街上的房子：在地址备注里写一个地标（教堂、学校或商店）和大门颜色，技师一次就能找到。',
      ],
      faqs: [
        { q: '拉斯皮尼亚斯能来吗？', a: '能，要看您附近有哪些技师在班。在 App 里输入地址，就能看到谁能到。' },
        { q: 'BF Resort 或 Almanza 的住宅能来吗？', a: '有技师够近就能。提前告诉门卫有访客，地址备注里写期数和街名。' },
        { q: '这么南边，价格会贵吗？', a: '按摩价格到哪都一样，只有车费按距离变化，下单前 App 会显示。' },
      ],
    },
    muntinlupa: {
      about: '蒙廷卢帕是大马尼拉最南端，大家更常叫它阿拉邦（Alabang）。Ayala Alabang 和 Alabang Hills 是有门卫的独栋住宅区；Filinvest City 有酒店、公寓和写字楼；再往南的 Cupang、Putatan、Tunasan 是老街区。',
      tips: [
        '住酒店：地址备注里写上酒店名和房间号，并提前告诉前台有访客。各家酒店的访客规矩不一样。',
        '住 Ayala Alabang 这类有门卫的住宅区：提前告诉门卫有访客，写清楚走哪个门。',
      ],
      faqs: [
        { q: '阿拉邦能来吗？', a: '阿拉邦在服务范围边缘。请先在 App 里输入地址，App 会马上显示有没有技师能到。' },
        { q: 'Filinvest City 的酒店能约吗？', a: '有技师够近就能。地址备注里写上酒店名和房间号，提前告诉前台有访客。' },
        { q: 'Ayala Alabang 住宅区能来吗？', a: '有技师够近就能。提前告诉门卫有访客，写清楚走哪个门。' },
      ],
    },
    caloocan: {
      about: '卡洛奥坎南部以 EDSA 和黎刹大道（Rizal Avenue）交汇的 Monumento 为中心，Grace Park、Sangandaan、Maypajo、Bagong Barrio、Balintawak 多是热闹街道上的住宅。北卡洛奥坎（Bagong Silang、Camarin 一带）目前离我们的技师太远。',
      tips: [
        '住小街上的房子：在地址备注里写一个地标（教堂、学校或商店）和大门颜色，技师一次就能找到。',
      ],
      faqs: [
        { q: '卡洛奥坎能来吗？', a: '南卡洛奥坎（Monumento 一带）在服务范围边缘，北卡洛奥坎目前太远。请在 App 里输入地址确认。' },
        { q: '我家在 Monumento 附近，技师怎么找到？', a: '在地址备注里写一个地标和大门颜色。技师路上也可以在 App 里给您发消息。' },
        { q: '卡洛奥坎价格一样吗？', a: '一样。只有车费按距离变化，下单前 App 会显示。' },
      ],
    },
    malabon: {
      about: '马拉邦是马尼拉北边的老河港和渔镇，以马拉邦炒面（pancit Malabon）出名。住处多是 Concepcion、San Agustin、Tugatog、Potrero 一带窄街上的房子，有些低洼街道大雨时会淹水。',
      tips: [
        '住小街上的房子：在地址备注里写一个地标（教堂、学校或商店）和大门颜色，技师一次就能找到。',
        '下大雨时路上会慢；技师要是晚到，会在 App 里给您发消息。',
      ],
      faqs: [
        { q: '马拉邦能来吗？', a: '马拉邦在服务范围边缘。请先在 App 里输入地址；如果暂时没有技师能到，下单前 App 会告诉您。' },
        { q: '淹水了怎么办？', a: '您那条街淹水的话，请在 App 里给技师发消息。您和技师的安全最要紧。' },
        { q: '技师怎么找到我家？', a: '在地址备注里写一个地标和大门颜色。技师路上也可以给您发消息。' },
      ],
    },
    navotas: {
      about: '纳沃塔斯是马尼拉湾边的渔港城市，紧挨着马拉邦。住处多是渔港、San Jose、San Roque、Tangos 和 Tanza 一带挨得很近的房子。',
      tips: [
        '住小街上的房子：在地址备注里写一个地标（教堂、学校或商店）和大门颜色，技师一次就能找到。',
      ],
      faqs: [
        { q: '纳沃塔斯能来吗？', a: '纳沃塔斯在服务范围边缘。请先在 App 里输入地址；如果暂时没有技师能到，下单前 App 会告诉您。' },
        { q: '我家在渔港附近，技师怎么找到？', a: '在地址备注里写一个地标和大门颜色。技师路上也可以在 App 里给您发消息。' },
        { q: '纳沃塔斯价格一样吗？', a: '一样。只有车费按距离变化，下单前 App 会显示。' },
      ],
    },
    valenzuela: {
      about: '巴伦苏埃拉是北边沿麦克阿瑟公路（MacArthur Highway）和北吕宋高速（NLEX）的工业城市。住处多是 Malinta、Karuhatan、Marulas、Dalandanan 一带小区里的房子。',
      tips: [
        '住小区：提前告诉门卫有访客，地址备注里写期数（Phase）和街名。',
        '住小街上的房子：在地址备注里写一个地标（教堂、学校或商店）和大门颜色，技师一次就能找到。',
      ],
      faqs: [
        { q: '巴伦苏埃拉能来吗？', a: '巴伦苏埃拉在服务范围边缘。请先在 App 里输入地址；如果暂时没有技师能到，下单前 App 会告诉您。' },
        { q: 'Malinta 或 Karuhatan 的小区能来吗？', a: '有技师够近就能。提前告诉门卫有访客，地址备注里写街名。' },
        { q: '巴伦苏埃拉价格一样吗？', a: '一样。只有车费按距离变化，下单前 App 会显示。' },
      ],
    },
  },
  areas: {
    makati: {
      name: '马卡蒂',
      short: '马卡蒂',
      intro: '覆盖阿亚拉（Ayala）、Poblacion、Legazpi Village、Salcedo Village 和洛克威尔（Rockwell）一带的公寓和酒店，也包括外围更清静的住宅区。',
      keyword: '马卡蒂（Makati）上门按摩',
    },
    'bgc-taguig': {
      name: 'BGC（达义）',
      short: 'BGC',
      intro: '覆盖博尼法西奥环球城（BGC）和麦金利山（McKinley Hill）、Fort Bonifacio 沿线的公寓，以及往 Lower Bicutan 方向的达义（Taguig）其他地方。',
      keyword: 'BGC 达义（Taguig）上门按摩',
    },
    pasay: {
      name: '帕赛',
      short: '帕赛',
      intro: '覆盖海湾边亚洲商城（Mall of Asia）一带和机场旁 Newport City 的酒店和公寓，以及 Taft 大道、EDSA 沿线的街区。',
      keyword: '帕赛（Pasay）上门按摩',
    },
    manila: {
      name: '马尼拉市',
      short: '马尼拉市',
      intro: '马尼拉市本身：海湾边的 Malate 和 Ermita，唐人街岷伦洛（Binondo）和王城区（Intramuros），大学集中的 Sampaloc 和 Santa Mesa，以及中间的各个街区。',
      keyword: '马尼拉市（Manila）上门按摩',
    },
    mandaluyong: {
      name: '曼达卢永',
      short: '曼达卢永',
      intro: '覆盖靠奥蒂加斯（Ortigas）一侧的 Shaw 大道和 EDSA 沿线、Boni 和 Pioneer 一带的公寓，以及后面的住宅街区。',
      keyword: '曼达卢永（Mandaluyong）上门按摩',
    },
    pasig: {
      name: '帕西格',
      short: '帕西格',
      intro: '覆盖奥蒂加斯中心（Ortigas Center）和 Kapitolyo、C-5 公路和 Ugong 一带的公寓，以及往 Rosario、Santolan 方向的住宅区。',
      keyword: '帕西格（Pasig）上门按摩',
    },
    'quezon-city': {
      name: '奎松市',
      short: '奎松市',
      intro: '大马尼拉最大的城市：Diliman 和 Katipunan，Cubao 和 Eastwood，Tomas Morato 和 Timog，一直到 Fairview 和 Novaliches。',
      keyword: '奎松市（Quezon City）上门按摩',
    },
    paranaque: {
      name: '帕拉纳克',
      short: '帕拉纳克',
      intro: '覆盖 BF Homes 以及 Sucat、Doña Soledad 沿线的住宅区，Baclaran 和娱乐城（Entertainment City）海湾边的酒店，还有机场附近的公寓。',
      keyword: '帕拉纳克（Parañaque）上门按摩',
    },
    // 11-13 补的 9 个（卡洛奥坎只写南边）
    'san-juan': {
      name: '圣胡安',
      short: '圣胡安',
      intro: '绿山（Greenhills）及购物中心周边的公寓，West Crame 和 Little Baguio 的住宅区，以及 Pinaglabanan 周边的居民街区。',
      keyword: '圣胡安（San Juan）上门按摩',
    },
    pateros: {
      name: '帕特罗斯',
      short: '帕特罗斯',
      intro: '大马尼拉唯一的「镇」，夹在帕西格和达义之间：河边的老镇中心（Poblacion）、Santa Ana 和 Santo Rosario 的居民街区，以及靠近达义的住宅小区。',
      keyword: '帕特罗斯（Pateros）上门按摩',
    },
    marikina: {
      name: '马里基纳',
      short: '马里基纳',
      intro: 'Marikina Heights、Concepcion 和 Parang 的住宅区，河边 San Roque、Santa Elena 一带的老城，以及马科斯公路（Marcos Highway）沿线的公寓。',
      keyword: '马里基纳（Marikina）上门按摩',
    },
    'las-pinas': {
      name: '拉斯皮尼亚斯',
      short: '拉斯皮尼亚斯',
      intro: 'BF Resort 和 Alabang–Zapote 路沿线的住宅区，Pamplona、Talon、Almanza 一带，以及竹风琴教堂（Bamboo Organ）周边的老城区。',
      keyword: '拉斯皮尼亚斯（Las Piñas）上门按摩',
    },
    muntinlupa: {
      name: '蒙廷卢帕',
      short: '蒙廷卢帕',
      intro: '阿拉邦（Alabang）：Ayala Alabang 住宅区、Filinvest City 的公寓和酒店，以及更南边的 Cupang、Putatan 和 Tunasan。',
      keyword: '蒙廷卢帕 · 阿拉邦（Muntinlupa, Alabang）上门按摩',
    },
    caloocan: {
      name: '卡洛奥坎',
      short: '卡洛奥坎',
      intro: '卡洛奥坎南部、Monumento 一带：Grace Park、Sangandaan、Maypajo、Bagong Barrio 和 Balintawak。北部的 Bagong Silang、Camarin 一带目前太远，技师暂时去不了。',
      keyword: '卡洛奥坎（Caloocan）上门按摩',
    },
    malabon: {
      name: '马拉邦',
      short: '马拉邦',
      intro: '河边的老城：Concepcion 和 San Agustin、Tugatog 和 Potrero，一直到 Tinajeros 和 Longos 一带。',
      keyword: '马拉邦（Malabon）上门按摩',
    },
    navotas: {
      name: '纳沃塔斯',
      short: '纳沃塔斯',
      intro: '海湾边的渔港城市：Navotas East 和 West、San Jose 和 San Roque，以及 Tangos、Tanza 一带。',
      keyword: '纳沃塔斯（Navotas）上门按摩',
    },
    valenzuela: {
      name: '巴伦苏埃拉',
      short: '巴伦苏埃拉',
      intro: '大马尼拉北部的城市，沿麦克阿瑟公路（MacArthur Highway）和北吕宋高速（NLEX）：Malinta 和 Karuhatan、Dalandanan 和 Marulas，一直到 Canumay 和 Lawang Bato。',
      keyword: '巴伦苏埃拉（Valenzuela）上门按摩',
    },
  },
  // 项目名字和介绍照官网原文（11-15 老板「所有的项目 以 官网为主」），顺序照官网；足底按摩已下架
  services: {
    'deep-tissue-massage': {
      name: '深层按摩',
      short: '深层按摩',
      description: '以扎实、精准的按压缓解长期肌肉紧张，帮助减轻僵硬、改善活动度，舒缓深层酸痛。',
    },
    'hot-stone-massage': {
      name: '热石按摩',
      short: '热石按摩',
      description: '温热的火山石配合舒缓按摩，帮助放松紧绷的肌肉、促进血液循环、缓解压力，带来深度宁静的体验。',
    },
    'aromatherapy-massage': {
      name: '尊享芳香疗法全身按摩',
      short: '芳香精油',
      description: '以天然植物精油带来极致舒缓的感官体验。非常轻柔的按摩手法与疗愈香气相辅相成，安抚心绪、缓解焦虑、滋养肌肤，让神经系统深度放松。',
    },
    'shiatsu-massage': {
      name: '指压按摩（无油）',
      short: '指压按摩',
      description: '传统日式干式按摩（不用精油），以手指和掌心进行精准按压。深度松解顽固的肌肉结节，恢复身体的能量流动。适合想要强力深层按压、又不喜欢精油滑腻感的您。',
    },
    'swedish-massage': {
      name: '瑞典按摩',
      short: '瑞典按摩',
      description: '使用按摩油、以流畅顺滑的手法进行的轻柔放松全身按摩。有助于促进血液循环、消除日常压力、舒缓轻度肌肉紧张。纯粹放松的理想之选，也非常适合初次体验者。',
    },
    'thai-dry-massage': {
      name: '泰式干推',
      short: '泰式干推',
      description: '常被称为“懒人瑜伽”，这是一种不用精油的主动式按摩，将深层按压与全身拉伸、屈曲相结合。缓解关节僵硬，大幅提升柔韧度，让您重新焕发活力。',
    },
  },
  serviceCopy: {
    'swedish-massage': {
      label: '放松一下',
      tagline: '手法轻柔连贯，力度轻到中等，让全身慢慢松下来。',
      feel: '经典的全身按摩。技师用缓慢、均匀的手法照顾全身，重在让您慢慢放松下来，而不是往深处按。',
      goodFor: ['忙了一周，想好好放松', '第一次在家做按摩', '睡前总是放松不下来', '全身发紧，没有哪里特别不舒服'],
      prepare: COMMON_PREPARE,
    },
    'deep-tissue-massage': {
      label: '松开紧绷肌肉',
      tagline: '力度沉稳，慢慢按进紧绷的地方。',
      feel: '力度更重的全身按摩。技师会在打结的部位多花时间——通常是肩、颈和下背——按得更深。想要多大力度直接跟技师说：应该是酸胀有力，而不是疼。',
      goodFor: ['久坐办公，肩颈僵硬', '长途开车或坐飞机后腰背酸痛', '运动后肌肉一直发紧', '嫌瑞典按摩力度太轻'],
      prepare: COMMON_PREPARE,
    },
    'thai-dry-massage': {
      label: '拉伸，不用油',
      tagline: '不用精油，穿宽松衣服，按压加拉伸。',
      feel: '隔着衣服做，不用精油。技师沿着身体按压，再带您做轻柔的拉伸，做完整个人更松快、更舒展。',
      goodFor: ['全身发僵', '不想脱衣服', '做完没时间洗澡', '久坐姿势不好、髋部发紧'],
      prepare: ['穿宽松舒服、方便拉伸的衣服。', ...COMMON_PREPARE],
    },
    'hot-stone-massage': {
      label: '暖暖地放松',
      tagline: '温热的石头配合缓慢手法，放松紧绷的肌肉。',
      feel: '全身按摩，配合温热光滑的石头。热度让紧绷的肌肉更快放松，不用很大力也能按得透。',
      goodFor: ['肩背发紧', '在空调房待了一整天，身上发凉', '想安安静静放松一个晚上', '想按透又怕太用力'],
      prepare: COMMON_PREPARE,
    },
    'aromatherapy-massage': {
      label: '让心静下来',
      tagline: '天然精油，配合非常轻柔的手法。',
      feel: '缓慢、非常轻柔的全身按摩，用天然植物精油。轻柔的手法和舒缓的香气，帮您放下心事、睡得更好。',
      goodFor: ['压力大，脑子停不下来', '晚上不容易睡着', '想要最轻柔的按摩', '出差旅行后想好好休息'],
      prepare: COMMON_PREPARE,
    },
    'shiatsu-massage': {
      label: '力度足，不用油',
      tagline: '日式手指和掌心按压，不用精油。',
      feel: '传统日式按摩，隔着衣服做。技师用手指和掌心沿着身体按压，把顽固的结节慢慢按开，不用精油。',
      goodFor: ['脖子、背上的顽固结节', '喜欢力度大一点', '不想用精油', '久坐办公的僵硬'],
      prepare: ['穿宽松舒服的衣服。', ...COMMON_PREPARE],
    },
  },
  serviceCopyFallback: {
    label: '',
    tagline: '专业按摩，上门到您那里。',
    feel: '需要的东西技师都会带，按您的节奏来。',
    goodFor: ['在家放松', '缓解日常的疲劳和紧绷'],
    prepare: COMMON_PREPARE,
  },

  // ── 技师页 ──
  therapists: {
    footerLink: '我们的技师',
    indexMetaTitle: '大马尼拉上门按摩技师',
    indexMetaDesc: (n) => z`大马尼拉${n}位认证按摩技师，上门到您的公寓、住宅或酒店。看照片、项目和评价，在 EasyGoSpa App 预约。`,
    crumb: '技师',
    indexEyebrow: '技师 · 大马尼拉',
    indexTitle: '认证*按摩技师*',
    indexLead: '这里每一位技师都通过了身份核验和资料审核。在 EasyGoSpa App 里选一位，预约只发给这位技师。',
    areaTitle: (name) => z`能到*${name}*的技师`,
    areaText: '上门范围能覆盖这一区的认证技师。预约前 App 会核对您的具体地址。',
    seeAll: '查看全部技师',
    isNew: '新技师',
    reviewCount: (n) => z`${n}条评价`,
    doneLabel: '已完成订单',
    levels: { gold: '金牌', silver: '银牌' },
    rangeLabel: '最远上门距离',
    joinedLabel: '加入 EasyGoSpa',
    photoAlt: (name) => z`EasyGoSpa 按摩技师${name}`,
    profileMetaTitle: (name, place) => (place ? z`${name} · ${place}上门按摩技师` : z`${name} · 上门按摩技师`),
    profileMetaDesc: (name, treatments, from) => z`${name}是 EasyGoSpa 认证按摩技师，提供${treatments}，上门到您在大马尼拉的公寓、住宅或酒店。${from ? z`${from}起，` : ''}在 App 预约，线上付或到场付现金。`,
    profileEyebrow: '认证技师 · 大马尼拉',
    verified: '身份已核验 · 资料经团队审核',
    aboutTitle: (name) => z`关于${name}`,
    treatmentsTitle: '项目和价格',
    treatmentsText: '和 EasyGoSpa 每位技师同一个价，确认前 App 会显示总价。',
    bookTitle: (name) => z`预约${name}`,
    bookSteps: (name) => [
      { title: '打开 EasyGoSpa', text: z`在附近的技师列表里找到${name}。` },
      { title: '选项目和时间', text: '现在就来，或约今天、明天的时间。先看全部价格。' },
      { title: '线上付或付现金', text: z`预约只发给${name}。下单时线上付，或技师到了再付现金。` },
    ],
    reviewsTitle: '客户评价',
    noReviews: '还没有评价。做完第一单，客户的评价会出现在这里。',
    tags: { skilled: '手法专业', on_time: '很准时', pressure_right: '力度刚刚好', relaxing: '很放松', friendly: '亲切友好', clean: '干净整洁', book_again: '会再预约' },
    others: '其他技师',
    ldJob: '按摩技师',
  },

  // ── 首页 ──
  home: {
    metaTitle: '大马尼拉上门按摩 · 24 小时认证技师到家 | EasyGoSpa',
    metaDesc: '认证按摩技师到您在大马尼拉的公寓、住宅或酒店上门服务，24 小时营业。先看价格，再在 EasyGoSpa App 预约，线上付或技师到场后付现金。',
    ogDesc: '认证技师到您的公寓、住宅或酒店上门，24 小时营业。App 里预约，线上付或到场付现金。',
    factsAria: '为什么选 EasyGoSpa',
    facts: (v) => [
      { big: z`${v.cheapest}起`, small: z`${v.minutes}分钟按摩` },
      { big: '线上付或付现金', small: '扫码、GCash、Maya 或到场付现金' },
      { big: '24 小时营业', small: '现在就来，或约个时间' },
      { big: z`最远${v.maxKm}公里`, small: '附近的技师上门' },
    ],
    needTitle: '今天身体需要什么？',
    needText: '价格和 EasyGoSpa App 里一样。',
    statement: '堵车，留在门外。',
    statementText: '技师到您的公寓、住宅或酒店上门。',
    scenesTitle: '为这样的日子准备',
    scenes: [
      { title: '忙完一周', text: '走了一整周，腿脚早就酸了。靠着坐好，让按摩上门。' },
      { title: '出不了门的时候', text: '孩子睡了，或者只是想待在家。' },
      { title: '住在酒店', text: '下了飞机，或开了一整天会，直接约到房间。' },
    ],
    compareTitle: '按摩，*不必出门*',
    compareSpa: '去按摩店',
    compareUs: 'EasyGoSpa',
    compare: [
      { row: '怎么去', spa: '堵车、找车位', us: '技师上门' },
      { row: '在哪里', spa: '店里的房间', us: '您的公寓、住宅或酒店' },
      { row: '按完以后', spa: '还得赶回家', us: '人已经在家' },
      { row: '付款', spa: '柜台结账', us: 'App 里线上付，或到场付现金' },
    ],
    firstTitle: '第一次预约',
    first: [
      { title: '在 App 预约', text: '选好技师、项目和时间，先看全部价格。' },
      { title: '跟大堂说一声', text: '有些大楼要求您提前告诉大堂有访客。' },
      { title: '技师上门', text: '按摩需要的东西，技师都会带。' },
      { title: '线上付或付现金', text: '下单时线上付，或技师到了当面付给技师。' },
    ],
    proTitle: '只做正规按摩',
    proText: 'EasyGoSpa 只提供放松和保健按摩，不提供其他服务。',
    /** 各块标题上面的小胶囊（11-15 照 easygospa.com 的模版加的） */
    pills: {
      massage: '按摩项目',
      stats: '大马尼拉 · 24 小时',
      needs: '选按摩',
      places: '到您住的地方',
      compare: '上门和去店里',
      cost: '价格透明',
      first: '第一次用？',
      standard: '专业上门按摩',
    },
    /** 「身体需要什么」卡片下面那行 */
    more: '看这个项目',
    /** 手机上每块标题右边那个「全部 ›」 */
    all: '全部',
  },

  // ── 地区总页 ──
  areasIndex: {
    metaTitle: '大马尼拉上门按摩 · 17 个服务区域',
    metaDesc: (areaList, cheapest) => z`${areaList}上门按摩，24 小时营业。${cheapest}起，线上付或到场付现金。在 EasyGoSpa App 预约。`,
    crumb: '服务区域',
    facts: (v) => [
      { big: z`${v.cheapest}起`, small: z`${v.minutes}分钟按摩` },
      { big: z`${v.count}个区域`, small: '遍布大马尼拉' },
      { big: '线上付或付现金', small: '扫码、GCash、Maya 或到场付现金' },
      { big: '24 小时营业', small: '现在就来，或约个时间' },
    ],
    ldListName: '大马尼拉上门按摩服务区域',
    eyebrow: '服务区域 · 大马尼拉',
    title: '上门按摩，覆盖*大马尼拉*',
    lead: '17 个市镇，一个 App。选您所在的区域，看看价格、上门流程，以及技师能到的街区。',
    pick: '选择您的区域',
    faqTitle: '关于服务范围的问题',
  },

  // ── 各区页（17 个区同一套） ──
  area: {
    metaTitle: (name, keyword) => keyword || z`${name}上门按摩`,
    metaDesc: (name, cheapest) => z`${name}上门按摩，${cheapest}起，24 小时营业。认证技师到您的公寓、住宅或酒店上门，线上付或到场付现金。在 EasyGoSpa App 预约。`,
    facts: (v) => [
      { big: z`${v.cheapest}起`, small: z`${v.minutes}分钟按摩` },
      { big: z`车费${v.firstFee}起`, small: z`${v.firstKm}公里内；最远${v.maxKm}公里，最多${v.lastFee}` },
      { big: '线上付或付现金', small: '扫码、GCash、Maya 或到场付现金' },
      { big: '24 小时营业', small: '现在就来，或约今天、明天' },
    ],
    homes: { 'condo-hotel': '公寓或酒店房间', 'condo-house': '公寓或住宅', 'house-condo': '住宅或公寓' },
    stepBook: (short) => ({ title: '在 App 预约', text: z`选一位能到您在${short}住处的技师，再选项目和时间。先看全部价格。` }),
    stepHouse: { title: '让技师找到您', text: '大门、街道或地标写在地址备注里，只有您的技师看得到。' },
    stepLobby: { title: '告诉大堂或前台', text: '有些大楼要求您提前告诉大堂有访客。房间号或单元号写在地址备注里。' },
    stepArrive: { title: '技师上门', text: '按摩需要的东西，技师都会带。您只要准备一个能躺下的地方。' },
    stepPay: { title: '线上付或付现金', text: '按 App 上显示的金额付：下单时线上付，或技师到场后付现金。不需要给小费。' },
    coverQ: (name) => z`${name}全区都能上门吗？`,
    coverA: (maxKm) =>
      z`每位技师自己设定上门距离，从出发地算最远${maxKm}公里，所以要看您附近有哪些技师在班。在 App 里输入地址，就能准确看到谁能到。`,
    ldNameSuffix: (name) => ` · ${name}`,
    eyebrow: (name) => `上门按摩 · ${name}`,
    title: (name) => z`*${name}*上门按摩`,
    lead: (intro, homes) => z`${intro}认证技师会到您的${homes}上门服务。先在 App 里看清全部价格，下单时线上付，或技师到场后付现金。`,
    whereTitle: (name) => z`*${name}*服务范围`,
    whereText: (maxKm) => z`技师从出发地最远上门${maxKm}公里。App 会核对您的具体地址，显示谁能到。`,
    edgeText: (maxKm) => z`这一区位于我们服务范围的边缘：每位技师从出发地最远上门${maxKm}公里。请先在 App 里输入地址，如果暂时没有技师能到，App 会在下单前告诉您。`,
    placesNote: (name) => z`${name}的街区和地区（名称以 OpenStreetMap 为准）：`,
    nearby: '附近区域',
    pricesTitle: (short) => z`${short}的价格`,
    pricesText: '大马尼拉各区都是一个价，和 App 里一样。瑞典按摩和深层按摩都是全身按摩。只有车费按距离变化。',
    firstTitle: (short) => z`在${short}第一次预约`,
    faqTitle: (short) => z`关于${short}的问题`,
    otherAreas: '其他区域',
    getTitle: (short) => z`人在${short}？下载 EasyGoSpa`,
    localTitle: (name) => z`*${name}*这一带`,
    spotsText: (name) => z`${name}常见的酒店、公寓和地标（名称以 OpenStreetMap 为准）。各家酒店和大楼的访客规矩不一样。`,
    hotelsLabel: '酒店',
    homesLabel: '公寓和住宅',
    placesLabel: '商场和地标',
    tipsTitle: (short) => z`技师到${short}之前`,
    distTitle: (short) => z`从${short}到周边`,
    distNote: '按各区中心算的直线距离。',
    km: (km) => `${km} 公里`,
    pricesLine: (cheapest, minutes) => z`${minutes}分钟按摩${cheapest}起，大马尼拉各区同价，只有车费按距离变化。`,
    pricesLink: '看全部价格',
    servicesLink: '看全部项目',
  },

  // ── 项目总页 ──
  massage: {
    metaTitle: '上门按摩项目和价格 · 大马尼拉',
    metaDesc: (shortNames, cheapest) => z`${shortNames.join('、')}，大马尼拉上门服务，${cheapest}起，24 小时营业。每位技师同一个价，线上付或到场付现金。`,
    crumb: '按摩项目',
    facts: (v) => [
      { big: z`${v.count}种按摩`, small: '全部上门服务' },
      { big: z`${v.cheapest}起`, small: z`${v.minutes}分钟按摩` },
      { big: '同一个价', small: '每位技师都一样' },
      { big: '24 小时营业', small: '现在就来，或约个时间' },
    ],
    eyebrow: '按摩项目 · 大马尼拉',
    title: '所有按摩，*一张价目表*',
    lead: '深层按摩、热石按摩、芳香精油按摩、指压按摩、瑞典按摩和泰式干推，全部上门服务。每位技师同一个价，确认前就能看到总价。',
    needTitle: '今天身体需要什么？',
    needText: '选一个需要，看对应的按摩和价格。瑞典按摩和深层按摩都是全身按摩。',
    priceTitle: '价目表',
    priceText: '按项目和时长定价，和 App 里一样。',
    costText: '按摩费加车费，深夜开始的服务另加夜间费。',
  },

  // ── 各项目页 ──
  service: {
    metaTitle: (id, name, price, minutes) =>
      id === 'thai-dry-massage' ? z`泰式按摩上门（干推，不用精油）${minutes}分钟 ${price} · 大马尼拉` : z`${name}上门服务 ${minutes}分钟 ${price} · 大马尼拉`,
    metaDesc: (tagline, price, minutes) => z`${tagline}${minutes}分钟${price}起，24 小时营业。认证技师到您的公寓、住宅或酒店上门，线上付或到场付现金。`,
    crumb: '按摩项目',
    factSmall: (minutes) => z`${minutes}分钟`,
    steps: (short) => [
      { title: '选技师', text: z`打开 App，选一位附近提供${short}的技师，再选时长。` },
      { title: '现在或预约', text: '现在就来，或约今天、明天的时间，最早 1 小时后。' },
      { title: '技师上门', text: '需要的东西技师都会带。力度轻重，直接跟技师说。' },
      { title: '线上付或付现金', text: '按 App 上显示的金额付：下单时线上付，或技师到场后付现金。' },
    ],
    eyebrow: '上门按摩 · 大马尼拉',
    title: (name) => z`${name}，*上门服务*`,
    lead: (tagline, threeAreas) => z`${tagline}认证技师到您在${threeAreas}及大马尼拉其他地方的公寓、住宅或酒店上门服务。`,
    feelTitle: '是什么感觉',
    goodFor: '适合',
    prepare: '需要准备什么',
    costTitle: (short) => z`${short}多少钱？`,
    costText: '按摩费加车费，深夜开始的服务另加夜间费。确认前 App 会显示同样的总价。',
    allTitle: '全部项目',
    allText: '每位技师同一个价，大马尼拉各区都一样。',
    others: '其他按摩',
    bookingTitle: (short) => z`预约上门${short}`,
    areasChips: (name) => z`${name}上门服务区域`,
  },

  // ── 价格页 ──
  prices: {
    metaTitle: '大马尼拉上门按摩价格表',
    metaDesc: (v) =>
      z`按摩 60 分钟${v.cheapest}起。车费按距离${v.firstFee}到${v.lastFee}，${v.nightFrom}起加收夜间费${v.nightFee}。每位技师同一个价，线上付或到场付现金。`,
    crumb: '价格',
    fees: (v) => [
      { title: '车费', text: z`按技师离您的距离算：${v.travelLine}。超过${v.maxKm}公里，App 不会为您匹配。` },
      { title: '夜间费', text: z`${v.nightWindow}开始的服务，加收${v.nightFee}。约个时间的预约，按您选的开始时间算。` },
      { title: '不需要小费', text: '按 App 上显示的金额付——下单时线上付，或技师到场时付现金，事后不会再加任何费用。' },
      { title: '按摩中途加钟', text: '您和技师都可以在 App 里加时长或加项目，价格按 App 价目，对方同意才会加上。加的钱可以线上付，也可以服务结束后付现金。' },
    ],
    eyebrow: '价格 · 大马尼拉',
    title: '上门按摩*价格*',
    lead: '本页每个价格都直接来自 EasyGoSpa App，每位技师都一样。App 里看到的总价就是您要付的钱——下单时线上付，或技师到场时付现金。线上付不多收钱。',
    massageTitle: '按摩价格',
    massageText: '按项目和时长定价。想在某个部位多按一会儿，在 App 里选长一点的时长。',
    feesTitle: '会加什么，不会加什么',
    totalTitle: '算算总价',
    totalText: '选好按摩项目、技师离您多远，还有开始时间。',
    faqTitle: '关于付款的问题',
  },

  // ── 酒店页 ──
  hotel: {
    metaTitle: '酒店按摩上门到房间 · 马卡蒂、BGC、帕赛、马尼拉',
    metaDesc: (v) =>
      z`认证技师到您在马卡蒂、BGC、帕赛或马尼拉市的酒店房间上门，24 小时营业。${v.cheapest}起，${v.nightFrom}起加收夜间费${v.nightFee}。在 EasyGoSpa App 预约，线上付或到场付现金。`,
    crumb: '酒店按摩',
    areas: {
      makati: '阿亚拉（Ayala）和马卡蒂大道（Makati Avenue）一带的商务酒店和酒店式公寓。',
      'bgc-taguig': '博尼法西奥环球城（BGC）和麦金利（McKinley）一带较新的酒店。',
      pasay: '海湾边亚洲商城（Mall of Asia）一带，以及机场旁 Newport City 的酒店。',
      manila: 'Roxas 大道沿线的 Malate 和 Ermita，以及市中心的老牌酒店。',
      paranaque: '娱乐城（Entertainment City）的度假酒店和机场酒店。',
    },
    facts: (v) => [
      { big: z`${v.cheapest}起`, small: z`${v.minutes}分钟按摩` },
      { big: '线上付或付现金', small: '扫码、GCash、Maya 或到场付现金' },
      { big: '24 小时营业', small: '下了飞机或忙完一天' },
      { big: z`最远${v.maxKm}公里`, small: '酒店附近的技师' },
    ],
    steps: [
      { title: '约到房间', text: '选好技师和项目。地址备注里写上酒店名和房间号，只有您的技师看得到。' },
      { title: '跟前台说一声', text: '有些酒店要求客人登记访客。先跟前台打个招呼，技师到了不用在门口等。' },
      { title: '技师上门', text: '按摩需要的东西，技师都会带。房间里的床就够了。' },
      { title: '线上付或付现金', text: '按 App 上显示的金额付：下单时线上付，或技师到场后付现金。不需要给小费。' },
    ],
    ldNameSuffix: ' · 酒店房间上门',
    eyebrow: '酒店和酒店式公寓 · 大马尼拉',
    title: '马卡蒂、BGC、帕赛、马尼拉酒店按摩，*到您房间*',
    lead: '住在马卡蒂、BGC、帕赛或海湾边？认证技师到您的酒店房间上门。先在 App 里看清全部价格，下单时线上付，或技师到场后付现金。',
    howTitle: '在酒店怎么约',
    areasTitle: '我们去的酒店区域',
    areasText: (maxKm) => z`技师最远上门${maxKm}公里，App 会显示谁能到您的酒店。`,
    lateTitle: '航班落地晚了？',
    lateText: (nightWindow, nightFee) => z`24 小时营业。${nightWindow}开始的服务加收${nightFee}夜间费，确认前会显示。`,
    faqTitle: '酒店客人常问',
    getTitle: '落地前，先下载 EasyGoSpa',
  },

  // ── 问答总页 ──
  faqPage: {
    metaTitle: '上门按摩常见问题 · 预约、价格、技师',
    metaDesc: '怎么预约、多少钱、怎么付款、技师是谁、去哪些地方。在大马尼拉第一次约 EasyGoSpa 上门按摩前，要知道的都在这里。',
    crumb: '常见问题',
    eyebrow: '常见问题 · EasyGoSpa',
    title: '上门按摩：*预约*前要知道的',
    lead: '简短回答，规则和 App 里一样。这里没找到答案？有了预约后，在 App 里一点就能找到客服。',
  },

  // ── 关于我们 ──
  about: {
    metaTitle: '关于 EasyGoSpa · 大马尼拉上门按摩 App',
    metaDesc: (company) =>
      z`EasyGoSpa 是大马尼拉的上门按摩 App，由${company}运营，已在菲律宾证券交易委员会（SEC）注册。认证技师，统一价目表，线上付或到场付现金。`,
    crumb: '关于我们',
    ldName: '关于 EasyGoSpa',
    facts: (reg) => [
      { big: 'SEC 注册', small: z`注册号${reg}` },
      { big: '统一价目表', small: '每位技师都一样' },
      { big: '线上付或付现金', small: '扫码、GCash、Maya 或到场付现金' },
      { big: '10:00–23:00', small: '客服：WhatsApp、电话或邮件' },
    ],
    steps: [
      { title: '在 App 里注册', text: '技师在您预约用的同一个 EasyGoSpa App 里注册。' },
      { title: '人工核验身份', text: '有效的菲律宾身份证件正反面，再加一张自拍。每一份都由我们团队人工核对。' },
      { title: '一张真实照片', text: '每位技师上传一张清楚的本人照片，我们把它做成统一风格的 EasyGoSpa 形象照，让您看清来的是谁。' },
      { title: '审核通过才能接单', text: '只有审核通过、有形象照的技师，才能上线接单。' },
    ],
    promises: [
      { title: '您选谁就是谁', text: '预约只发给您选的那位技师。' },
      { title: '确认前先看价格', text: '项目费、车费和夜间费，都先列清楚。' },
      { title: '线上付或付现金', text: '扫码、GCash、Maya 或到场付现金，每次下单自己选。' },
      { title: '可信的评价', text: '每个预约只能评价一次，技师看不到是谁写的。' },
    ],
    details: {
      company: '公司',
      reg: 'SEC 注册号',
      office: '注册地址',
      phone: '电话和 WhatsApp',
      whatsapp: 'WhatsApp 联系我们',
      email: '邮箱',
      hours: '客服时间',
      hoursValue: '每天早上 10 点到晚上 11 点',
      follow: '关注我们',
    },
    eyebrow: '关于 EasyGoSpa · 大马尼拉',
    title: '关于 *EasyGoSpa*',
    lead: 'EasyGoSpa 是大马尼拉的上门按摩 App。您在 App 里选一位认证技师，先看全部价格，下单时线上付，或技师到您的公寓、住宅或酒店后再付现金。',
    whatTitle: '我们做什么',
    nameList: (names) => (names.length > 1 ? z`${names.slice(0, -1).join('、')}和${names[names.length - 1]}` : names[0]),
    minuteList: (minutes) => (minutes.length > 1 ? `${minutes.slice(0, -1).join('、')} 或 ${minutes[minutes.length - 1]} 分钟` : `${minutes[0]} 分钟`),
    what1: (names, minutes) => z`EasyGoSpa 派按摩技师上门。在 App 里可以现在就约，也可以约今天或明天的时间。项目有${names}，时长${minutes}。`,
    what2: '价格按项目和时长定，每位技师都一样，只有车费按距离变化。确认前 App 会显示全部总价，您按这个金额线上付或付现金，不需要给小费。',
    what3: 'EasyGoSpa 只提供放松和保健按摩，不提供其他服务。',
    seeLinks: ['看看全部按摩项目', '，或查看', '完整价目表', '。'],
    whereTitle: '服务范围',
    whereText: (maxKm) => z`每位技师从出发地最远上门${maxKm}公里。App 会核对您的具体地址，显示谁能到。`,
    joinTitle: '技师怎么加入',
    joinText: '每位技师都要走完同样的步骤，您才能约到。',
    promisesTitle: '您可以放心的地方',
    detailsTitle: '公司信息',
    more: '更多',
    questions: '常见问题',
    terms: '服务条款',
    privacy: '隐私政策',
    refunds: '退款政策',
  },
}

export default zh
