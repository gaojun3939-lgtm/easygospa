// 英文原文：网站现在的每一句英文都在这里，一字不改。
// 中文 / 韩语 / 日语三个文件照这个的结构翻，少一条就编译不过。
// 写法约定：
//   *这样*         标题里要强调的那几个字（英文显示成斜体）
//   (v) => `…`     带数字的句子，数字全部来自 App（价格、车费、公里数、时间），不许写死
import type { AreaLocalWords } from '@/customer-lp/lib/areaLocal'
import { hourLabel, peso } from '@/customer-lp/lib/format'

type Fact = { big: string; small: string }
type Step = { title: string; text: string }
/** 「为什么放心」四块：字 + 配图（App 截图）的替代文字 */
type Trust = { title: string; text: string; alt: string }
type Tier = { fee: number; maxKm: number }
/** 问答里用到的数字，先按当前语言排好再传进来 */
export type FaqVars = { nightWindow: string; nightFee: string; travelLine: string; maxKm: number; areaList: string }
export type FaqId =
  | 'book' | 'later' | 'hours' | 'fast' | 'noaccept' | 'cancel' | 'multi'
  | 'pay' | 'travel' | 'night' | 'same' | 'tips' | 'addon'
  | 'verified' | 'choose' | 'bring' | 'pro' | 'review'
  | 'areas' | 'condo' | 'hotel' | 'outside'
/** 区页的写法：英文从 lib/areas.ts 读，别的语言写在各自字典里 */
/** keyword = 这一区页面的网页标题（搜索结果里那行大字） */
export type AreaWords = { name: string; short: string; intro: string; keyword: string }
/** 项目的名字和介绍：英文从 App 库读，别的语言照 App 里的翻译 */
export type ServiceWords = { name: string; short: string; description: string }
/** 项目页自己的说明（英文在 lib/serviceCopy.ts） */
export type ServiceCopyWords = { label: string; tagline: string; feel: string; goodFor: string[]; prepare: string[] }

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

const en = {
  // ── 通用的写法 ──
  /** 钟点：0 → midnight，6 → 6 AM */
  hour: (h: number) => hourLabel(h),
  /** 夜间费的时段 */
  nightWindow: (from: number, to: number) => `${hourLabel(from)} to ${hourLabel(to)}`,
  /** 车费几档连成一句 */
  travelLine: (tiers: Tier[]) => tiers.map((t) => `${peso(t.fee)} within ${t.maxKm} km`).join(', '),
  /** 几个地名连成一串 */
  areaList: (names: string[]) => names.join(', '),
  min: (m: number) => `${m} min`,
  km: (n: number) => `${n} km`,

  // ── 顶栏、页脚、下载区这些每页都有的 ──
  header: {
    homeAria: 'EasyGoSpa home',
    navAria: 'Main',
    services: 'Services',
    prices: 'Prices',
    how: 'How it works',
    areas: 'Areas',
    faq: 'FAQ',
    getApp: 'Get the app',
    /** 菜单、圆章里名字下面那行小字 */
    tagline: 'Home Massage',
    /** 手机上右上角菜单按钮（读屏念的） */
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    langAria: 'Language',
  },
  footer: {
    homeAria: 'EasyGoSpa home',
    intro: 'Home service massage in Metro Manila, 24/7. A verified therapist comes to your condo, house or hotel. Book in the EasyGoSpa app and pay online (QR Ph, GCash, Maya) or in cash when your therapist arrives.',
    facebook: 'Facebook',
    instagram: 'Instagram',
    maps: 'EasyGoSpa on Google Maps',
    massageAria: 'Massage',
    massage: 'Massage',
    hotel: 'Hotel massage',
    prices: 'Prices',
    areasAria: 'Areas',
    areasHead: 'Home service massage in',
    companyAria: 'Company',
    company: 'Company',
    about: 'About us',
    join: 'Become a therapist',
    questions: 'Questions',
    contact: 'Contact',
    phone: 'Phone · WhatsApp',
    email: 'Email',
    hours: 'Hours',
    open: 'Open 24/7',
    whatsapp: 'Chat on WhatsApp',
    legal: (company: string, reg: string, year: string) => `© ${year} ${company} · SEC Reg. No. ${reg}`,
    policiesAria: 'Policies',
    privacy: 'Privacy',
    terms: 'Terms',
    refunds: 'Refunds',
  },
  getApp: {
    title: 'Get EasyGoSpa',
    storeBoth: 'EasyGoSpa works on Android phones and iPhone. Free on Google Play (Android) and the App Store (iPhone).',
    storePlay: 'Free on Google Play. Coming soon to the App Store.',
    storeApple: 'Free on the App Store. Coming soon to Google Play.',
    storeNone: 'Coming soon to Google Play and the App Store.',
    phoneBoth: 'your phone',
    phonePlay: 'your Android phone',
    phoneApple: 'your iPhone',
    /** 二维码旁边的两行字 */
    scan: (phone: string): [string, string] => [`Scan with ${phone}`, 'to get the app'],
  },
  /** 商店按钮上面那行小字（下面一行是 Google Play / App Store 不翻） */
  badges: {
    play: 'GET IT ON',
    playSoon: 'COMING SOON ON',
    apple: 'Download on the',
    appleSoon: 'Coming soon on the',
    soon: 'Coming soon',
  },
  blocks: {
    crumbAria: 'Breadcrumb',
    glanceAria: 'At a glance',
    massage: 'Massage',
  },
  calc: {
    massage: 'Massage',
    duration: 'Duration',
    distance: 'Distance',
    start: 'Start time',
    within: (km: number) => `Within ${km} km`,
    /** 「6 AM to midnight」这种时段选项 */
    range: (from: number, to: number) => `${cap(hourLabel(from))} to ${hourLabel(to)}`,
    travel: 'Travel fee',
    night: 'Night fee',
    total: 'Total',
    pay: 'Pay online in the app, or in cash when your therapist arrives.',
    note: 'The full price is shown in the app before you confirm.',
  },
  picker: {
    from: (price: string) => `from ${price}`,
  },
  appSteps: {
    title: 'Booked in three steps',
    steps: [
      { title: 'Download EasyGoSpa', alt: 'EasyGoSpa app welcome screen' },
      { title: 'Choose a therapist and a treatment', alt: 'Choosing a treatment and duration in the EasyGoSpa app' },
      { title: 'Pay online or in cash when your therapist arrives', alt: 'Reviewing the full price before confirming in the EasyGoSpa app' },
    ],
  },
  map: {
    title: 'Areas we cover',
    aria: 'Map of the Metro Manila areas EasyGoSpa covers',
    focusAria: (name: string) => `Map of ${name} in Metro Manila`,
    credit: 'Map data ©',
    osm: 'OpenStreetMap contributors',
  },
  film: {
    aria: 'EasyGoSpa — massage at home in Metro Manila',
    eyebrow: 'Home service massage · Metro Manila · 24/7',
    h1: 'Home service massage, booked in the app',
    line1: 'Verified therapists come to your condo, house or hotel.',
    line2: 'Pay online in the app, or in cash when your therapist arrives.',
    get: 'Get EasyGoSpa',
    chaptersAria: 'Film chapters',
    chapters: ['Manila', 'Verified', 'Online or cash', 'Get app'],
    play: 'Play',
    pause: 'Pause',
    replay: 'Replay',
  },

  // ── 好几页都用的句子 ──
  common: {
    /** 「Home service massage in Makati」：区页链接、区卡片标题 */
    inArea: (name: string) => `Home service massage in ${name}`,
    /** 一串区名前面的小标题 */
    areasChips: 'Home service massage in',
    aboutEach: 'About each massage',
    chooseMassage: 'Choose your massage',
    questions: 'Questions',
    costTitle: 'What will it cost?',
    costText: 'Choose your massage and see the full price.',
    /** 「More in all questions.」：中间那段是链接 */
    moreIn: ['More in ', 'all questions', '.'] as [string, string, string],
    areaNote: (maxKm: number) => `Therapists travel up to ${maxKm} km. The app shows who can reach you.`,
    confidenceTitle: 'Why you can book with confidence',
    confidence: [
      { title: 'ID checked', text: "Every therapist's ID is checked.", alt: 'Therapist profile in the EasyGoSpa app with the EasyGoSpa verified therapist badge' },
      { title: 'Reviewed by our team', text: 'Every profile is reviewed before they can take bookings.', alt: 'ID review progress in the EasyGoSpa app after a therapist submits their ID' },
      { title: 'Price before you confirm', text: 'Treatment, travel and night fee are shown first.', alt: 'Treatment fee, travel fee and total shown in the EasyGoSpa app before you confirm' },
      { title: 'Pick a therapist you like', text: 'See photos and ratings, then choose. Only the one you pick comes.', alt: 'Therapist card in the EasyGoSpa app with photo, rating and availability' },
    ] as Trust[],
    payCash: { big: 'Online or cash', small: 'QR Ph, GCash, Maya or cash on arrival' } as Fact,
    /** 给谷歌读的结构化数据里，项目的叫法 */
    ldService: (service: string) => `Home service ${service}`,
    ldOffer: (minutes: number) => `${minutes} minutes`,
    ldAreaServed: (area: string) => `${area}, Metro Manila`,
  },

  // ── 问答（全站同一份） ──
  faq: {
    groups: { booking: 'Booking', price: 'Prices and payment', therapist: 'Therapists and safety', area: 'Where we go' },
    items: (v: FaqVars): Record<FaqId, { q: string; a: string }> => ({
      book: { q: 'How do I book?', a: 'Download the EasyGoSpa app, choose a therapist near you and a treatment, then confirm. You can book for now or for later.' },
      later: { q: 'Can I book for later?', a: 'Yes. Book for right now, or pick a time today or tomorrow, at least 1 hour ahead. Your booking is set once your therapist accepts it.' },
      hours: { q: 'Are you open 24 hours?', a: `Yes, 24/7. Book any time in the app, for right now or for later. Sessions starting ${v.nightWindow} add a ${v.nightFee} night fee, shown before you confirm.` },
      fast: { q: 'How soon can a therapist come?', a: 'Choose “Right now” and the therapist you picked has 15 minutes to accept. Once they accept, the app shows an estimated arrival time based on how far away they are.' },
      noaccept: { q: 'What if my therapist does not accept?', a: 'The booking is cancelled automatically and nothing is charged. The app then shows nearby therapists who are free right now, so you can pick another one with the same treatment already filled in.' },
      cancel: { q: 'Can I cancel?', a: 'Before your therapist accepts, yes, free of charge, in the app. After they accept, use “Problem with this booking?” on the booking page to reach support, who can cancel or change the time, address or treatment for you.' },
      multi: { q: 'Can I book more than one massage?', a: 'Yes. Each booking is separate, with its own therapist and its own payment. You can have up to 3 active bookings; first-time customers have 1 until their first massage is done.' },
      pay: { q: 'How do I pay?', a: 'Online in the app when you book (QR Ph, GCash or Maya), or in cash to your therapist when they arrive. If you paid online, no cash is needed: when your therapist arrives, tell them the 4-digit “Start code” on your booking page and the session starts. Paying online costs nothing extra. The full price — treatment, travel fee and any night fee — is shown in the app before you confirm.' },
      travel: { q: 'How much is the travel fee?', a: `It depends on how far your therapist is from you: ${v.travelLine}.` },
      night: { q: 'Is there a night fee?', a: `Yes. Sessions starting ${v.nightWindow} cost ${v.nightFee} more. The app shows it before you confirm.` },
      same: { q: 'Are prices the same for every therapist?', a: 'Yes. Prices are set per treatment and duration, and every therapist charges the same. Only the travel fee changes, with distance.' },
      tips: { q: 'Do I need to tip?', a: 'No. Tips are not required. You pay the amount shown in the app, nothing more.' },
      addon: { q: 'Can I add time or another treatment during the massage?', a: 'Yes. You or your therapist can add it in the app, at app prices. It is added only if the other person accepts within 5 minutes. You choose each time: pay the extra online, or in cash at the end of the session. If you pay online, you have 5 minutes to pay after the request is accepted, or nothing is added.' },
      verified: { q: 'Are therapists verified?', a: "Yes. Every therapist's ID is checked and every profile is reviewed by our team before they can take bookings." },
      choose: { q: 'Do I choose my therapist?', a: 'Yes. You pick a therapist from the list, and only that therapist receives your booking. Nobody else can take it.' },
      bring: { q: 'What does the therapist bring?', a: 'What is needed for your massage. You only need a space to lie down.' },
      pro: { q: 'Is it professional massage only?', a: 'Yes. EasyGoSpa is for relaxation and wellness massage. Nothing else is offered. You can end a session and contact support at any time.' },
      review: { q: 'Can I leave a review?', a: 'After the massage, once per booking: 1 to 5 stars, a few tags and a short note. Your therapist does not see which customer wrote it, and other people see only your first initial.' },
      areas: { q: 'Which areas do you cover?', a: `${v.areaList}. Therapists travel up to ${v.maxKm} km. The app shows who can reach you.` },
      condo: { q: 'Do you come to condos?', a: `Yes — condos, houses and hotels across Metro Manila, up to ${v.maxKm} km from your therapist. Some buildings ask you to tell the lobby that you are expecting a visitor.` },
      hotel: { q: 'Do you come to hotels?', a: 'Yes. Book to your room and put the hotel name and room number in the address notes. Some hotels ask guests to register visitors at the front desk.' },
      outside: { q: 'What if I am outside your areas?', a: `The app checks your address against the therapists' own ranges, up to ${v.maxKm} km. If nobody can reach you yet, the app tells you before you book.` },
    }),
  },

  // ── 17 个区、4 个项目：英文用现成的，这里空着（别的语言必须写全） ──
  areas: {} as Record<string, AreaWords>,
  /** 区页「这一带」的介绍、注意事项、问答：英文在 lib/areaLocal.ts，其他六种语言在各自字典里（11-20 写齐） */
  areaLocal: {} as Record<string, AreaLocalWords>,
  services: {} as Record<string, ServiceWords>,
  serviceCopy: {} as Record<string, ServiceCopyWords>,
  serviceCopyFallback: null as ServiceCopyWords | null,

  // ── 技师页（11-10 架子：App 里有审核通过的真技师才出现，没有就什么都不显示） ──
  therapists: {
    footerLink: 'Our therapists',
    indexMetaTitle: 'Home Service Massage Therapists in Metro Manila',
    indexMetaDesc: (n: number) =>
      `${n} verified massage therapists in Metro Manila who come to your condo, house or hotel. See photos, treatments and reviews, then book in the EasyGoSpa app.`,
    crumb: 'Therapists',
    indexEyebrow: 'Therapists · Metro Manila',
    indexTitle: 'Verified massage *therapists*',
    indexLead: 'Every therapist here passed our ID check and profile review. Choose one in the EasyGoSpa app and only they receive your booking.',
    areaTitle: (name: string) => `Therapists who can come to *${name}*`,
    areaText: 'Verified therapists whose travel range reaches this area. The app checks your exact address before you book.',
    seeAll: 'See all therapists',
    isNew: 'New',
    reviewCount: (n: number) => (n === 1 ? '1 review' : `${n} reviews`),
    doneLabel: 'bookings completed',
    levels: { gold: 'Gold', silver: 'Silver' } as Record<string, string>,
    rangeLabel: 'travel range',
    joinedLabel: 'joined EasyGoSpa',
    photoAlt: (name: string) => `${name}, EasyGoSpa massage therapist`,
    profileMetaTitle: (name: string, place: string) => `${name} – Home Service Massage Therapist${place ? `, ${place}` : ''}`,
    profileMetaDesc: (name: string, treatments: string, from: string) =>
      `${name} is a verified EasyGoSpa massage therapist offering ${treatments} at your condo, house or hotel in Metro Manila.${from ? ` From ${from}.` : ''} Book in the app, pay online or cash on arrival.`,
    profileEyebrow: 'Verified therapist · Metro Manila',
    verified: 'ID checked · Profile reviewed by our team',
    aboutTitle: (name: string) => `About ${name}`,
    treatmentsTitle: 'Treatments and prices',
    treatmentsText: 'The same prices as every EasyGoSpa therapist. The app shows the full total before you confirm.',
    bookTitle: (name: string) => `Book ${name}`,
    bookSteps: (name: string): Step[] => [
      { title: 'Open EasyGoSpa', text: `Find ${name} on the list of therapists near you.` },
      { title: 'Choose a treatment and time', text: 'Book for right now, or for a time today or tomorrow. See the full price first.' },
      { title: 'Pay online or in cash', text: `Only ${name} receives your booking. Pay online when you book, or in cash when they arrive.` },
    ],
    reviewsTitle: 'Customer reviews',
    noReviews: 'No reviews yet. Reviews appear here after the first session.',
    /** 评价标签：跟 App 一样存代号、按语言显示（只列好评那几个，差评标签原样不翻） */
    tags: { skilled: 'Skilled technique', on_time: 'On time', pressure_right: 'Pressure just right', relaxing: 'Very relaxing', friendly: 'Friendly', clean: 'Clean & tidy', book_again: 'Would book again' } as Record<string, string>,
    others: 'Other therapists',
    ldJob: 'Massage therapist',
  },

  // ── 首页 ──
  home: {
    metaTitle: 'Home Service Massage in Metro Manila | EasyGoSpa App',
    metaDesc: 'Verified massage therapists come to your condo, house or hotel in Metro Manila, 24/7. See prices, then book in the EasyGoSpa app and pay online or in cash when your therapist arrives.',
    ogDesc: 'Verified therapists come to your condo, house or hotel, 24/7. Book in the app, pay online or cash on arrival.',
    factsAria: 'Why EasyGoSpa',
    facts: (v: { cheapest: string; minutes: number; maxKm: number }): Fact[] => [
      { big: `From ${v.cheapest}`, small: `${v.minutes}-minute massage` },
      { big: 'Online or cash', small: 'QR Ph, GCash, Maya or cash on arrival' },
      { big: 'Open 24/7', small: 'book right away or pick a time' },
      { big: `Up to ${v.maxKm} km`, small: 'therapists near you' },
    ],
    needTitle: 'What does your body need today?',
    needText: 'Same prices as in the EasyGoSpa app.',
    statement: 'The traffic stays outside.',
    statementText: 'Your therapist comes to your condo, house or hotel.',
    scenesTitle: 'Made for days like these',
    scenes: [
      { title: 'After a long week', text: 'A whole week on your feet, and your legs feel it. Sit back and let the massage come to you.' },
      { title: "When you can't go out", text: 'Kids asleep, or you just want to stay home.' },
      { title: 'Staying at a hotel', text: 'Book to your room after a flight or a long day of meetings.' },
    ] as Step[],
    compareTitle: 'Not your *usual* spa trip',
    compareSpa: 'Going to a spa',
    compareUs: 'EasyGoSpa',
    compare: [
      { row: 'Getting there', spa: 'Traffic and parking', us: 'Your therapist comes to you' },
      { row: 'Where', spa: 'Their room', us: 'Your condo, house or hotel' },
      { row: 'After your massage', spa: 'The trip back home', us: 'You are already home' },
      { row: 'Paying', spa: 'At the counter', us: 'Online in the app, or cash on arrival' },
    ],
    firstTitle: 'Your first booking',
    first: [
      { title: 'Book in the app', text: 'Choose your therapist, treatment and time. See the full price first.' },
      { title: 'Tell your lobby', text: 'Some buildings ask you to tell the lobby that you are expecting a visitor.' },
      { title: 'Your therapist arrives', text: 'They bring what is needed for your massage.' },
      { title: 'Online or cash', text: 'Pay online when you book, or pay your therapist when they arrive.' },
    ] as Step[],
    proTitle: 'Professional massage only',
    proText: 'EasyGoSpa is for relaxation and wellness massage. Nothing else is offered.',
    /** 各块标题上面的小胶囊（11-15 照 easygospa.com 的模版加的） */
    pills: {
      massage: 'Our massages',
      stats: 'Metro Manila · 24/7',
      needs: 'Find your massage',
      places: 'At your place',
      compare: 'Home vs spa',
      cost: 'Clear prices',
      first: 'First time?',
      standard: 'Professional home massage',
    },
    /** 「身体需要什么」卡片下面那行 */
    more: 'See this massage',
    /** 手机上每块标题右边那个「全部 ›」 */
    all: 'See all',
  },

  // ── 地区总页 ──
  areasIndex: {
    metaTitle: 'Home Service Massage in Metro Manila – 17 Areas',
    metaDesc: (areaList: string, cheapest: string) => `Home service massage in ${areaList}, 24/7. From ${cheapest}, pay online or cash on arrival. Book in the EasyGoSpa app.`,
    crumb: 'Areas',
    facts: (v: { cheapest: string; minutes: number; count: number }): Fact[] => [
      { big: `From ${v.cheapest}`, small: `${v.minutes}-minute massage` },
      { big: `${v.count} areas`, small: 'across Metro Manila' },
      { big: 'Online or cash', small: 'QR Ph, GCash, Maya or cash on arrival' },
      { big: 'Open 24/7', small: 'book now, or pick a time' },
    ],
    ldListName: 'Home service massage areas in Metro Manila',
    eyebrow: 'Areas · Metro Manila',
    title: 'Home service massage across *Metro Manila*',
    lead: 'Seventeen cities and towns, one app. Pick your area to see what it costs, how a visit works and the neighbourhoods therapists reach.',
    pick: 'Pick your area',
    faqTitle: 'Questions about where we go',
  },

  // ── 各区页（17 个区同一套） ──
  area: {
    /** 网页标题，也是谷歌搜索结果里那行大字 */
    metaTitle: (name: string, keyword: string) => keyword || `Home Service Massage ${name}`,
    metaDesc: (name: string, cheapest: string) =>
      `Home service massage in ${name} from ${cheapest}, 24/7. Verified therapists come to your condo, house or hotel; pay online or cash on arrival. Book in the EasyGoSpa app.`,
    facts: (v: { cheapest: string; minutes: number; firstFee: string; firstKm: number; lastFee: string; maxKm: number }): Fact[] => [
      { big: `From ${v.cheapest}`, small: `${v.minutes}-minute massage` },
      { big: `${v.firstFee} travel fee`, small: `within ${v.firstKm} km, up to ${v.lastFee} within ${v.maxKm} km` },
      { big: 'Online or cash', small: 'QR Ph, GCash, Maya or cash on arrival' },
      { big: 'Open 24/7', small: 'book now, or pick a time today or tomorrow' },
    ],
    /** 这一区客人多住哪里 */
    homes: { 'condo-hotel': 'condo or hotel room', 'condo-house': 'condo or house', 'house-condo': 'house or condo' },
    stepBook: (short: string): Step => ({ title: 'Book in the app', text: `Choose a therapist who can reach your address in ${short}, a treatment and a time. See the full price first.` }),
    stepHouse: { title: 'Help them find you', text: 'Gate, street or landmark details go in the address notes. Only your therapist sees them.' } as Step,
    stepLobby: { title: 'Tell your lobby or front desk', text: 'Some buildings ask you to tell the lobby that you are expecting a visitor. Room or unit number goes in the address notes.' } as Step,
    stepArrive: { title: 'Your therapist arrives', text: 'They bring what is needed for your massage. You only need a space to lie down.' } as Step,
    stepPay: { title: 'Online or cash', text: 'Pay the amount shown in the app — online when you book, or in cash when your therapist arrives. Tips are not required.' } as Step,
    coverQ: (name: string) => `Do you cover all of ${name}?`,
    coverA: (maxKm: number) =>
      `Each therapist sets how far they travel, up to ${maxKm} km from where they start, so it depends on who is on shift near you. Type your address in the app and it shows exactly who can reach you.`,
    ldNameSuffix: (name: string) => ` in ${name}`,
    eyebrow: (name: string) => `Home service massage · ${name}`,
    title: (name: string) => `Home service massage in *${name}*`,
    lead: (intro: string, homes: string) => `${intro} A verified therapist comes to your ${homes}. See the full price in the app; pay online when you book or in cash when they arrive.`,
    whereTitle: (name: string) => `Where in *${name}*`,
    whereText: (maxKm: number) => `Therapists travel up to ${maxKm} km from where they start. The app checks your exact address and shows who can reach you.`,
    /** 在服务范围边上的区（areas.ts 里 edge）用这句代替 whereText */
    edgeText: (maxKm: number) =>
      `This area is at the edge of where our therapists go: each one travels up to ${maxKm} km from where they start. Type your address in the app first; if nobody can reach you yet, the app tells you before you book.`,
    placesNote: (name: string) => `Neighbourhoods and districts in ${name}, as named on OpenStreetMap:`,
    nearby: 'Also nearby',
    pricesTitle: (short: string) => `Prices in ${short}`,
    pricesText: 'The same everywhere in Metro Manila, and the same as in the app. Swedish and Deep Tissue are full body massages. Only the travel fee changes with distance.',
    firstTitle: (short: string) => `Your first booking in ${short}`,
    faqTitle: (short: string) => `Questions about ${short}`,
    otherAreas: 'Other areas',
    getTitle: (short: string) => `Get EasyGoSpa in ${short}`,
    localTitle: (name: string) => `Around *${name}*`,
    spotsText: (name: string) => `Hotels, condos and landmarks in ${name}, as named on OpenStreetMap. Each hotel and building sets its own visitor rules.`,
    hotelsLabel: 'Hotels',
    homesLabel: 'Condos and residences',
    placesLabel: 'Malls and landmarks',
    tipsTitle: (short: string) => `Before your therapist arrives in ${short}`,
    distTitle: (short: string) => `How far from ${short}`,
    distNote: 'Straight-line distance between area centres.',
    km: (km: string) => `${km} km`,
    pricesLine: (cheapest: string, minutes: number) => `A ${minutes}-minute massage starts at ${cheapest}, the same price across Metro Manila. Only the travel fee changes with distance.`,
    pricesLink: 'See all prices',
    servicesLink: 'See all massages',
  },

  // ── 项目总页 ──
  massage: {
    metaTitle: 'Home Service Massage Treatments & Prices – Metro Manila',
    metaDesc: (shortNames: string[], cheapest: string) =>
      `${shortNames.join(', ')} massage, home service across Metro Manila from ${cheapest}, 24/7. Same price for every therapist; pay online or cash on arrival.`,
    crumb: 'Massage',
    facts: (v: { count: number; cheapest: string; minutes: number }): Fact[] => [
      { big: `${v.count} massages`, small: 'all home service' },
      { big: `From ${v.cheapest}`, small: `${v.minutes}-minute massage` },
      { big: 'Same price', small: 'for every therapist' },
      { big: 'Open 24/7', small: 'book now, or pick a time' },
    ],
    eyebrow: 'Treatments · Metro Manila',
    title: 'Every massage, *one price list*',
    lead: 'Deep tissue, hot stone, aromatherapy, shiatsu, Swedish and Thai, all home service. Same price for every therapist, and the full total before you confirm.',
    needTitle: 'What does your body need today?',
    needText: 'Pick a need, see the massage and its prices. Swedish and Deep Tissue are full body massages.',
    priceTitle: 'Price list',
    priceText: 'Per treatment and duration, the same as in the app.',
    costText: 'Massage price plus travel fee, and a night fee after midnight.',
  },

  // ── 各项目页 ──
  service: {
    metaTitle: (id: string, name: string, price: string, minutes: number) =>
      id === 'thai-dry-massage' ? `Thai Massage Home Service (Dry, No Oil) ${price} / ${minutes} min – Metro Manila`
      // 名字太长的先写价，不然谷歌会把价截掉
      : name.length > 32 ? `${name} ${price} / ${minutes} min – Home Service Metro Manila`
      : `${name} Home Service ${price} / ${minutes} min – Metro Manila`,
    metaDesc: (tagline: string, price: string, minutes: number) =>
      `${tagline} From ${price} for ${minutes} minutes, 24/7. A verified therapist comes to your condo, house or hotel; pay online or cash on arrival.`,
    crumb: 'Massage',
    factSmall: (minutes: number) => `${minutes} minutes`,
    steps: (short: string): Step[] => [
      { title: 'Pick a therapist', text: `Open the app, choose a therapist near you who offers ${short}, and a duration.` },
      { title: 'Now or later', text: 'Book for right now, or pick a time today or tomorrow, at least 1 hour ahead.' },
      { title: 'Your therapist arrives', text: 'They bring what is needed. Say how much pressure you like.' },
      { title: 'Online or cash', text: 'Pay the amount shown in the app — online when you book, or in cash when they arrive.' },
    ],
    eyebrow: 'Home service massage · Metro Manila',
    title: (name: string) => `${name}, *home service*`,
    lead: (tagline: string, threeAreas: string) => `${tagline} A verified therapist comes to your condo, house or hotel in ${threeAreas} and the rest of Metro Manila.`,
    feelTitle: 'What it feels like',
    goodFor: 'Good for',
    prepare: 'What to prepare',
    costTitle: (short: string) => `What will ${short} cost?`,
    costText: 'Massage price plus travel fee, and a night fee after midnight. The app shows the same total before you confirm.',
    allTitle: 'All treatments',
    allText: 'Same prices for every therapist, everywhere in Metro Manila.',
    others: 'Other massages',
    bookingTitle: (short: string) => `Booking ${short} at home`,
    areasChips: (name: string) => `${name} at home in`,
  },

  // ── 价格页 ──
  prices: {
    metaTitle: 'Home Service Massage Price List – Metro Manila',
    metaDesc: (v: { cheapest: string; firstFee: string; lastFee: string; nightFee: string; nightFrom: string }) =>
      `Massage from ${v.cheapest} for 60 minutes. Travel fee ${v.firstFee} to ${v.lastFee} by distance, night fee ${v.nightFee} from ${v.nightFrom}. Same price for every therapist. Pay online or cash on arrival.`,
    crumb: 'Prices',
    fees: (v: { travelLine: string; maxKm: number; nightWindow: string; nightFee: string }): Step[] => [
      { title: 'Travel fee', text: `Depends on how far your therapist is from you: ${v.travelLine}. Beyond ${v.maxKm} km the app will not match you.` },
      { title: 'Night fee', text: `Sessions starting ${v.nightWindow} cost ${v.nightFee} more. For a booking made for later, it goes by the start time you chose.` },
      { title: 'No tips required', text: 'You pay the amount shown in the app — online when you book, or in cash when your therapist arrives. Nothing is added afterwards.' },
      { title: 'Adding during the massage', text: 'You or your therapist can add time or another treatment in the app, at app prices. It is added only when the other person accepts. Pay the extra online, or in cash at the end of the session.' },
    ],
    eyebrow: 'Prices · Metro Manila',
    title: 'Home service massage *prices*',
    lead: 'Every price on this page comes straight from the EasyGoSpa app and is the same for every therapist. The total you see in the app is what you pay — online when you book, or in cash when your therapist arrives. Paying online costs nothing extra.',
    massageTitle: 'Massage prices',
    massageText: 'Per treatment and duration. Pick a longer session in the app if you want more time on one area.',
    feesTitle: 'What gets added, and what does not',
    totalTitle: 'Work out your total',
    totalText: 'Choose your massage, how far your therapist is, and the time.',
    faqTitle: 'Questions about paying',
  },

  // ── 酒店页 ──
  hotel: {
    metaTitle: 'Hotel Massage in Makati, BGC, Pasay & Manila – To Your Room',
    metaDesc: (v: { cheapest: string; nightFee: string; nightFrom: string }) =>
      `A verified therapist comes to your hotel room in Makati, BGC, Pasay or Manila, 24/7. From ${v.cheapest}, night fee ${v.nightFee} from ${v.nightFrom}. Book in the EasyGoSpa app, pay online or cash on arrival.`,
    crumb: 'Hotel massage',
    /** 酒店多的几个区，和为什么（地理事实，不写酒店名） */
    areas: {
      makati: 'Business hotels and serviced apartments around Ayala and Makati Avenue.',
      'bgc-taguig': 'Newer hotels in Bonifacio Global City and McKinley.',
      pasay: 'Hotels by the bay at Mall of Asia and in Newport City by the airport.',
      manila: 'Malate and Ermita along Roxas Boulevard, and the older hotels downtown.',
      paranaque: 'The resort hotels at Entertainment City and the airport hotels.',
    } as Record<'makati' | 'bgc-taguig' | 'pasay' | 'manila' | 'paranaque', string>,
    facts: (v: { cheapest: string; minutes: number; maxKm: number }): Fact[] => [
      { big: `From ${v.cheapest}`, small: `${v.minutes}-minute massage` },
      { big: 'Online or cash', small: 'QR Ph, GCash, Maya or cash on arrival' },
      { big: 'Open 24/7', small: 'after a flight or a long day' },
      { big: `Up to ${v.maxKm} km`, small: 'therapists near your hotel' },
    ],
    steps: [
      { title: 'Book to your room', text: 'Choose a therapist and a treatment. Put the hotel name and your room number in the address notes; only your therapist sees them.' },
      { title: 'Tell the front desk', text: 'Some hotels ask guests to register visitors. A quick word at reception means no wait at the door.' },
      { title: 'Your therapist arrives', text: 'They bring what is needed for your massage. The bed in your room is enough.' },
      { title: 'Online or cash', text: 'Pay the amount shown in the app — online when you book, or in cash when they arrive. Tips are not required.' },
    ] as Step[],
    ldNameSuffix: ' in your hotel room',
    eyebrow: 'Hotels and serviced apartments · Metro Manila',
    title: 'Hotel massage in Makati, BGC, Pasay and Manila, *in your room*',
    lead: 'Staying in Makati, BGC, Pasay or along the bay? A verified therapist comes to your hotel room. See the full price in the app; pay online when you book or in cash when they arrive.',
    howTitle: 'How it works at a hotel',
    areasTitle: 'Hotel areas we go to',
    areasText: (maxKm: number) => `Therapists travel up to ${maxKm} km. The app shows who can reach your hotel.`,
    lateTitle: 'Landed late?',
    lateText: (nightWindow: string, nightFee: string) => `Open 24/7. Sessions starting ${nightWindow} add a ${nightFee} night fee, shown before you confirm.`,
    faqTitle: 'Questions from hotel guests',
    getTitle: 'Get EasyGoSpa before you land',
  },

  // ── 问答总页 ──
  faqPage: {
    metaTitle: 'Home Service Massage FAQ – Booking, Prices, Therapists',
    metaDesc: 'How booking works, what it costs, how you pay, who the therapists are and where they go. Everything to know before your first EasyGoSpa massage at home in Metro Manila.',
    crumb: 'Questions',
    eyebrow: 'Questions · EasyGoSpa',
    title: 'Home service massage: everything before you *book*',
    lead: 'Short answers, the same rules as in the app. If yours is not here, support is one tap away inside the app once you have a booking.',
  },

  // ── 关于我们 ──
  about: {
    metaTitle: 'About EasyGoSpa – Home Service Massage App in Metro Manila',
    metaDesc: (company: string) =>
      `EasyGoSpa is a home service massage app for Metro Manila, run by ${company}, registered with the SEC. Verified therapists, one price list, pay online or cash on arrival.`,
    crumb: 'About',
    ldName: 'About EasyGoSpa',
    facts: (reg: string): Fact[] => [
      { big: 'SEC registered', small: `Reg. No. ${reg}` },
      { big: 'One price list', small: 'the same for every therapist' },
      { big: 'Online or cash', small: 'QR Ph, GCash, Maya or cash on arrival' },
      { big: '10 AM–11 PM', small: 'Support by WhatsApp, phone or email' },
    ],
    steps: [
      { title: 'Sign up in the app', text: 'Therapists register in the same EasyGoSpa app you book in.' },
      { title: 'ID checked by hand', text: 'A valid Philippine ID, front and back, plus a selfie. Our team checks every one by hand.' },
      { title: 'One real photo', text: 'Each therapist uploads one clear photo of themselves. We turn it into their profile photo in the EasyGoSpa style, so you see who is coming.' },
      { title: 'Approved, then bookable', text: 'Only approved therapists with a profile photo can go online and take bookings.' },
    ] as Step[],
    promises: [
      { title: 'You choose who comes', text: 'Only the therapist you pick receives your booking.' },
      { title: 'Price before you confirm', text: 'Treatment, travel and night fee are shown first.' },
      { title: 'Online or cash', text: 'QR Ph, GCash, Maya or cash on arrival. You choose each time you book.' },
      { title: 'Reviews you can trust', text: 'One review per booking, and your therapist does not see who wrote it.' },
    ] as Step[],
    details: {
      company: 'Company',
      reg: 'SEC Reg. No.',
      office: 'Registered office',
      phone: 'Phone and WhatsApp',
      whatsapp: 'Chat on WhatsApp',
      email: 'Email',
      hours: 'Support hours',
      hoursValue: '10 AM–11 PM, every day',
      follow: 'Follow us',
    },
    eyebrow: 'About EasyGoSpa · Metro Manila',
    title: 'About *EasyGoSpa*',
    lead: 'EasyGoSpa is a home service massage app for Metro Manila. You choose a verified therapist in the app, see the full price first, and pay online when you book or in cash when they arrive at your condo, house or hotel.',
    whatTitle: 'What we do',
    /** 几个项目名连成「A, B, C and D」 */
    nameList: (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0]),
    /** 几个时长连成「60, 90 or 120 minutes」 */
    minuteList: (minutes: number[]) => (minutes.length > 1 ? `${minutes.slice(0, -1).join(', ')} or ${minutes[minutes.length - 1]} minutes` : `${minutes[0]} minutes`),
    what1: (names: string, minutes: string) => `EasyGoSpa sends a massage therapist to you. Book in the app for right now, or for a time today or tomorrow. Choose ${names}, in ${minutes}.`,
    what2: 'Prices are set per treatment and duration and are the same for every therapist. Only the travel fee changes with distance. The app shows the full total before you confirm, you pay that amount online or in cash, and tips are not required.',
    what3: 'EasyGoSpa is for relaxation and wellness massage. Nothing else is offered.',
    /** 「See the treatments or the full price list.」第 2、4 段是链接 */
    seeLinks: ['See the treatments', ' or ', 'the full price list', '.'] as [string, string, string, string],
    whereTitle: 'Where we go',
    whereText: (maxKm: number) => `Each therapist travels up to ${maxKm} km from where they start. The app checks your exact address and shows who can reach you.`,
    joinTitle: 'How therapists join',
    joinText: 'Every therapist goes through the same steps before you can book them.',
    promisesTitle: 'What you can count on',
    detailsTitle: 'Company details',
    more: 'More',
    questions: 'Questions',
    terms: 'Terms',
    privacy: 'Privacy',
    refunds: 'Refunds',
  },

  // ── 招技师：技师是菲律宾人，招技师页只有英文 /join 和他加禄语 /tl/join 两版。
  //    别的语言写 null，那几种语言的页面就不放招技师的横条和那两句话 ──
  recruit: {
    path: '/join',
    bandTitle: 'Are you a therapist?',
    bandText: 'Join EasyGoSpa and get bookings near you.',
    bandBtn: 'How to join',
    /** 关于页「Want to work with us? Become a therapist.」：中间那段是链接 */
    aboutLine: ['Want to work with us? ', 'Become a therapist', '.'],
    /** 问答页「Are you a therapist? See how to join EasyGoSpa.」：中间那段是链接 */
    faqLine: ['Are you a therapist? See ', 'how to join EasyGoSpa', '.'],
    /** 顶栏菜单最后一项（12-15 老板要顶上就看得到招技师入口，照 Grab / Lalamove 顶上单放一项） */
    navLabel: 'Become a therapist',
    /** 首页问答前那块带团队合照的招人区；from = 一单最少能拿多少（60 分钟价的六成 + 最低车费） */
    teamTitle: 'Join the EasyGoSpa team',
    teamLine: (from: string) => `Be your own boss. ${from} or more every booking.`,
    teamBtn: 'Become a therapist',
    teamAlt: 'EasyGoSpa massage therapists in uniform, laughing together outside a condo building',
    /** 页脚单独一栏：报名页、技师教学、另一种语言的报名页 */
    footHead: 'For therapists',
    footJoin: 'Become a therapist',
    footGuide: 'Therapist guide',
    guidePath: '/join/guide',
    other: { label: 'Filipino', path: '/tl/join', lang: 'tl' },
  } as Recruit | null,
}

type Recruit = {
  path: string
  bandTitle: string
  bandText: string
  bandBtn: string
  aboutLine: [string, string, string]
  faqLine: [string, string, string]
  navLabel: string
  teamTitle: string
  teamLine: (from: string) => string
  teamBtn: string
  teamAlt: string
  footHead: string
  footJoin: string
  footGuide: string
  guidePath: string
  other: { label: string; path: string; lang: string }
}

export type Dict = typeof en
export default en
