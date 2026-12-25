// 繁體中文（12-11 老闆「網站也加繁體」，跟 App 今天開的繁體對齊）：由 zh.ts 用 App 裝的 OpenCC（簡轉臺灣用詞）轉出來，再照 App 的 zh-TW.ts 改詞：
// 項目（不用「專案」）、審核（不用「稽核」）、查看、打開、聯絡、連結、訊息、社區；飯店（臺灣「酒店」常指有陪酒的店，上門按摩不能用）；
// 大廳、櫃檯、警衛。結構、鍵名、函數和 en.ts 一一對應。zh.ts 改了，這裡也要跟著改（重跑轉換再照上面改詞）。
// 價格、車費、公里數、鐘點全部來自函數參數，不許寫死。
import { peso } from '@/customer-lp/lib/format'
import type { Dict } from './en'

/**
 * 插進句子的值和中文挨著時，中間自動空一格（跟 App 一樣：「15 分鐘」「用 iPhone 掃碼」「BGC 的價格」）。
 * 只處理插值兩邊；全形標點（，。（））旁邊不加。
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

/** 鐘點：0 → 凌晨 0 點，6 → 早上 6 點，10 → 上午 10 點，12 → 中午 12 點，15 → 下午 3 點，18 → 晚上 6 點 */
const period = (h: number) => (h < 6 ? '凌晨' : h < 9 ? '早上' : h < 12 ? '上午' : h === 12 ? '中午' : h < 18 ? '下午' : '晚上')
const clock = (h: number) => (h > 12 ? h - 12 : h)
const hourZh = (h: number) => `${period(h)} ${clock(h)} 點`
/** 時段：「凌晨 0 點到早上 6 點」「早上 6 點到晚上 12 點」「晚上 10 點到 12 點」（同一段的不重複說「晚上」） */
const spanZh = (from: number, to: number) => {
  const end = to === 0 ? { p: '晚上', n: 12 } : { p: period(to), n: clock(to) }
  const endText = end.p === period(from) ? ` ${end.n} 點` : `${end.p} ${end.n} 點`
  return `${hourZh(from)}到${endText}`
}

const COMMON_PREPARE = ['一個能躺下的地方，床就可以。', '如果大廳或櫃檯要登記訪客，提前跟他們說一聲。', '付現金的話，備好剛好的金額，確認前 App 裡就能看到；線上付過的不用準備。']

const zhTW: Dict = {
  // ── 通用的寫法 ──
  hour: (h) => hourZh(h),
  nightWindow: (from, to) => spanZh(from, to),
  travelLine: (tiers) => tiers.map((t) => z`${t.maxKm}公里內${peso(t.fee)}`).join('，'),
  areaList: (names) => names.join('、'),
  min: (m) => z`${m}分鐘`,
  km: (n) => z`${n}公里`,

  // ── 頂欄、頁尾、下載區這些每頁都有的 ──
  header: {
    homeAria: 'EasyGoSpa 首頁',
    navAria: '主導航',
    services: '按摩項目',
    prices: '價格',
    how: '預約流程',
    areas: '服務區域',
    faq: '常見問題',
    getApp: '下載 App',
    /** 選單、圓章裡名字下面那行小字 */
    tagline: '上門按摩',
    /** 手機上右上角選單按鈕（讀屏唸的） */
    openMenu: '打開選單',
    closeMenu: '關閉選單',
    langAria: '語言',
  },
  footer: {
    homeAria: 'EasyGoSpa 首頁',
    intro: '大馬尼拉上門按摩，24 小時營業。認證技師到您的公寓、住宅或飯店上門服務。在 EasyGoSpa App 預約，可線上付（掃碼、GCash、Maya），也可技師到場後付現金。',
    facebook: 'Facebook',
    instagram: 'Instagram',
    maps: '在 Google 地圖上查看 EasyGoSpa',
    massageAria: '按摩',
    massage: '按摩項目',
    hotel: '飯店按摩',
    prices: '價格',
    areasAria: '服務區域',
    areasHead: '上門按摩服務區域',
    companyAria: '公司',
    company: '公司',
    about: '關於我們',
    join: '成為技師',
    questions: '常見問題',
    contact: '聯絡我們',
    phone: '電話 · WhatsApp',
    email: '郵箱',
    hours: '營業時間',
    open: '24 小時營業',
    whatsapp: 'WhatsApp 聯絡我們',
    legal: (company, reg, year) => `© ${year} ${company} · SEC 註冊號 ${reg}`,
    policiesAria: '政策',
    privacy: '隱私政策',
    terms: '服務條款',
    refunds: '退款政策',
  },
  getApp: {
    title: '下載 EasyGoSpa',
    storeBoth: 'EasyGoSpa 安卓（Android）手機和 iPhone 都能用，在 Google Play（Android）和 App Store（iPhone）免費下載。',
    storePlay: 'Google Play 免費下載，App Store 即將上線。',
    storeApple: 'App Store 免費下載，Google Play 即將上線。',
    storeNone: '即將登陸 Google Play 和 App Store。',
    phoneBoth: '手機',
    phonePlay: '安卓手機',
    phoneApple: 'iPhone',
    scan: (phone) => [z`用${phone}掃碼`, '下載 App'],
  },
  badges: {
    play: '下載應用，請到',
    playSoon: '即將登陸',
    apple: '下載應用，請到',
    appleSoon: '即將登陸',
    soon: '即將上線',
  },
  // 招技師頁只有英文和他加祿語，這個語言的頁面不放招技師的橫條和那兩句話
  recruit: null,
  blocks: {
    crumbAria: '當前位置',
    glanceAria: '概覽',
    massage: '按摩',
  },
  calc: {
    massage: '按摩項目',
    duration: '時長',
    distance: '距離',
    start: '開始時間',
    within: (km) => z`${km}公里內`,
    range: (from, to) => spanZh(from, to),
    travel: '車費',
    night: '夜間費',
    total: '合計',
    pay: '可在 App 裡線上付，也可技師到場後付現金。',
    note: '確認預約前，App 裡會顯示全部價格。',
  },
  picker: {
    from: (price) => z`${price}起`,
  },
  appSteps: {
    title: '三步約好',
    steps: [
      { title: '下載 EasyGoSpa', alt: 'EasyGoSpa App 歡迎頁' },
      { title: '選技師、選項目', alt: '在 EasyGoSpa App 裡選擇項目和時長' },
      { title: '線上付或到場付現金', alt: '在 EasyGoSpa App 裡確認前查看全部價格' },
    ],
  },
  map: {
    title: '服務區域',
    aria: 'EasyGoSpa 在大馬尼拉的服務區域地圖',
    focusAria: (name) => z`${name}在大馬尼拉的位置圖`,
    credit: '地圖資料 ©',
    osm: 'OpenStreetMap 貢獻者',
  },
  film: {
    aria: 'EasyGoSpa —— 大馬尼拉上門按摩',
    eyebrow: '上門按摩 · 大馬尼拉 · 24 小時',
    h1: '上門按摩，在 App 裡約',
    line1: '認證技師到您的公寓、住宅或飯店。',
    line2: '可在 App 裡線上付，也可技師到場後付現金。',
    get: '下載 EasyGoSpa',
    chaptersAria: '影片章節',
    chapters: ['馬尼拉', '認證技師', '線上付或付現', '下載'],
    play: '播放',
    pause: '暫停',
    replay: '重播',
  },

  // ── 好幾頁都用的句子 ──
  common: {
    inArea: (name) => z`${name}上門按摩`,
    areasChips: '上門按摩服務區域',
    aboutEach: '瞭解每種按摩',
    chooseMassage: '選擇按摩項目',
    questions: '常見問題',
    costTitle: '一共多少錢？',
    costText: '選好項目，馬上看到總價。',
    moreIn: ['更多問題，請看', '全部問答', '。'],
    areaNote: (maxKm) => z`技師最遠上門${maxKm}公里，App 會顯示哪些技師能到您那裡。`,
    confidenceTitle: '為什麼可以放心預約',
    confidence: [
      { title: '身份已核驗', text: '每位技師都核驗過身份證件。', alt: 'EasyGoSpa App 技師資料頁上的「EasyGoSpa 實名認證技師」標記' },
      { title: '團隊人工審核', text: '每份資料都經我們團隊審核，通過後才能接單。', alt: '技師提交證件後，EasyGoSpa App 裡顯示平臺審核中的進度' },
      { title: '確認前先看價格', text: '項目費、車費和夜間費，都先列清楚。', alt: '確認預約前，EasyGoSpa App 列出的項目費、車費和合計' },
      { title: '挑選您滿意的技師', text: '看照片和評分再挑，您選誰就是誰來。', alt: 'EasyGoSpa App 裡的技師卡片，有照片、評分和現在是否有空' },
    ],
    payCash: { big: '線上付或付現金', small: '掃碼、GCash、Maya 或到場付現金' },
    ldService: (service) => z`上門${service}`,
    ldOffer: (minutes) => z`${minutes}分鐘`,
    ldAreaServed: (area) => `${area}（大馬尼拉）`,
  },

  // ── 問答（全站同一份） ──
  faq: {
    groups: { booking: '預約', price: '價格和付款', therapist: '技師和安全', area: '服務範圍' },
    items: (v) => ({
      book: { q: '怎麼預約？', a: '下載 EasyGoSpa App，選一位附近的技師和按摩項目，確認就好。可以「現在就來」，也可以「約個時間」。' },
      later: { q: '可以提前預約嗎？', a: '可以。除了現在就來，也可以約今天或明天的時間，最早 1 小時後。技師接單後，預約就定下來了。' },
      hours: { q: '24 小時營業嗎？', a: z`是的，全天 24 小時。隨時都能在 App 裡預約，現在就來或約個時間都行。${v.nightWindow}開始的服務加收${v.nightFee}夜間費，確認前會顯示。` },
      fast: { q: '技師多快能到？', a: '選「現在就來」後，您選的技師有 15 分鐘時間接單。接單後，App 會按距離顯示預計到達時間。' },
      noaccept: { q: '技師沒接單怎麼辦？', a: '預約會自動取消，不收任何費用。App 接著會列出附近現在有空的技師，項目已經幫您填好，換一位就行。' },
      cancel: { q: '可以取消嗎？', a: '技師接單前可以，直接在 App 裡免費取消。技師接單後，請在預約進度頁點「這一單遇到問題？」聯絡客服，客服可以幫您取消，或修改時間、地址、項目。' },
      multi: { q: '可以同時約多個按摩嗎？', a: '可以。每個預約分開算，各有各的技師、各自付款。最多可以同時有 3 個進行中的預約；第一次下單的客人，第一單做完之前只能約 1 個。' },
      pay: { q: '怎麼付款？', a: '兩種都行：下單時在 App 裡線上付（掃碼、GCash 或 Maya），或技師到場時付現金。線上付過的，不用再付現金；技師到了，把訂單頁上的 4 位「開工碼」報給技師，就開始服務。線上付也不多收錢。全部價格——項目費、車費，以及夜間費（如有）——確認前都會在 App 裡顯示。' },
      travel: { q: '車費多少？', a: z`看技師離您多遠：${v.travelLine}。` },
      night: { q: '有夜間費嗎？', a: z`有。${v.nightWindow}開始的服務，加收${v.nightFee}。確認前 App 會顯示。` },
      same: { q: '每位技師價格都一樣嗎？', a: '一樣。價格按項目和時長定，每位技師收費相同，只有車費按距離變化。' },
      tips: { q: '要給小費嗎？', a: '不用，不需要給小費。按 App 上顯示的金額付款就好，不會多收。' },
      addon: { q: '按摩中途可以加鐘或加項目嗎？', a: '可以。您和技師都可以在 App 裡加，價格按 App 價目；對方 5 分鐘內同意才會加上。加的錢可以線上付，也可以服務結束後付現金，每次由您自己選。選線上付的，對方同意後有 5 分鐘付款，付了才會加上。' },
      verified: { q: '技師都經過認證嗎？', a: '是的。每位技師都核驗過身份證件，每份資料都經我們團隊審核，通過後才能接單。' },
      choose: { q: '可以自己選技師嗎？', a: '可以。您從列表裡挑一位技師，預約只發給這位技師，別人接不了。' },
      bring: { q: '技師會帶什麼？', a: '按摩需要的東西，技師都會帶。您只要準備一個能躺下的地方。' },
      pro: { q: '只提供正規按摩嗎？', a: '是的。EasyGoSpa 只提供放鬆和保健按摩，不提供其他服務。您隨時可以結束服務並聯絡客服。' },
      review: { q: '可以寫評價嗎？', a: '按摩結束後，每個預約可以評價一次：1 到 5 星、選幾個標籤、再寫幾句話。技師看不到是哪位客人寫的，其他人只能看到您名字的首字母。' },
      areas: { q: '服務哪些區域？', a: z`${v.areaList}。技師最遠上門${v.maxKm}公里，App 會顯示哪些技師能到您那裡。` },
      condo: { q: '公寓能上門嗎？', a: z`能。大馬尼拉的公寓、住宅和飯店都可以，離技師${v.maxKm}公里以內就行。有些大樓要求您提前跟大廳說一聲有訪客。` },
      hotel: { q: '飯店能上門嗎？', a: '能。地址選您住的飯店房間，在地址備註裡寫上飯店名和房間號。有些飯店要求客人在櫃檯登記訪客。' },
      outside: { q: '我不在服務區域怎麼辦？', a: z`App 會拿您的地址對照每位技師自己設的服務範圍，最遠${v.maxKm}公里。如果暫時沒有技師能到，預約前 App 就會告訴您。` },
    }),
  },

  // ── 17 個區、4 個項目 ──
  areaLocal: {
    makati: {
      about: '馬卡蒂是大馬尼拉的商務區。飯店和飯店式公寓集中在阿亞拉大道（Ayala Avenue）、Greenbelt 和 Glorietta 一帶；薩爾塞多村（Salcedo Village）、萊加斯皮村（Legazpi Village）和洛克威爾（Rockwell）多是公寓樓；福布斯公園（Forbes Park）、達斯馬里尼亞斯（Dasmariñas）、烏爾達內塔（Urdaneta）和貝爾艾爾（Bel-Air）是有警衛的獨棟住宅區。',
      tips: [
        '住飯店：地址備註裡寫上飯店名和房間號，並提前告訴櫃檯有訪客。各家飯店的訪客規矩不一樣。',
        '住薩爾塞多、萊加斯皮或洛克威爾的公寓：先在大廳或禮賓臺登記訪客，地址裡寫樓名和單元號。',
        '住福布斯公園、達斯馬里尼亞斯、烏爾達內塔或貝爾艾爾這類有警衛的住宅區：提前告訴警衛有訪客，寫清楚走哪個門。',
      ],
      faqs: [
        { q: '住在阿亞拉一帶的飯店，能叫上門按摩到房間嗎？', a: '能。地址備註裡寫上飯店名和房間號，提前告訴櫃檯有訪客。可下單時線上付，也可技師到場後付現金。' },
        { q: '我在洛克威爾或薩爾塞多的公寓門禁很嚴，技師進得去嗎？', a: '能，只要大廳知道有人來。請先在大廳或禮賓臺登記訪客，地址備註裡寫樓名和單元號。' },
        { q: '福布斯公園、達斯馬里尼亞斯、貝爾艾爾能來嗎？', a: '能。請提前告訴住宅區警衛有訪客，並在地址備註裡寫清楚走哪個門，免得技師在門口被攔。' },
      ],
    },
    'bgc-taguig': {
      about: '博尼法西奧環球城（BGC）是規劃出來的新區，公寓樓、寫字樓和商場圍著 Bonifacio High Street、Uptown 和 Serendra 一帶。麥金利山（McKinley Hill）有自己的公寓和別墅區，達義（Taguig）往 Lower Bicutan 方向多是獨棟住宅。',
      tips: [
        '住 BGC 的公寓：大廳一般每位訪客都要登記。寫上樓名、棟號和單元號，並告訴禮賓臺技師要來。',
        '住飯店：地址備註裡寫上飯店名和房間號，並提前告訴櫃檯有訪客。各家飯店的訪客規矩不一樣。',
        '住麥金利山或達義更外面的住宅區：提前告訴警衛有訪客，地址備註裡寫一個地標。',
      ],
      faqs: [
        { q: 'BGC 的公寓能上門嗎？', a: '能，直接到您的單元。請先在大廳或禮賓臺登記訪客，地址備註裡寫樓名和單元號。' },
        { q: '住在 BGC 的飯店能預約嗎？', a: '能。地址備註裡寫上飯店名和房間號，提前告訴櫃檯有訪客。' },
        { q: '麥金利山和達義其他地方也能來嗎？', a: '能，要看您附近有哪些技師在班。在 App 裡輸入地址，就能看到誰能到。' },
      ],
    },
    pasay: {
      about: '帕賽從機場一直延伸到馬尼拉灣。大飯店和公寓集中在亞洲商城（Mall of Asia）和海灣一帶，以及機場 3 號航站樓對面的 Newport City；老街區沿著 Taft 大道、羅哈斯大道（Roxas Boulevard）和 EDSA。',
      tips: [
        '住飯店：地址備註裡寫上飯店名和房間號，並提前告訴櫃檯有訪客。各家飯店的訪客規矩不一樣。',
        '剛下飛機？可以現在就叫，也可以約今天晚些或明天的時間，到飯店就能按。',
        '住公寓：大多數大廳會登記訪客。寫上樓名和單元號，並告訴大廳或禮賓臺技師要來。',
      ],
      faqs: [
        { q: 'Newport City 機場旁的飯店能叫上門按摩嗎？', a: '能。地址備註裡寫上飯店名和房間號，提前告訴櫃檯有訪客。' },
        { q: '我的航班深夜才到，還能約嗎？', a: '能，我們 24 小時營業。現在就叫或約個時間都行；深夜如有夜間費，確認前 App 會先顯示。' },
        { q: '亞洲商城附近的公寓能來嗎？', a: '能。請先在大廳登記訪客，地址備註裡寫樓名和單元號。' },
      ],
    },
    manila: {
      about: '馬尼拉市老城區多、房子密。飯店沿著馬拉迪（Malate）和埃爾米塔（Ermita）的羅哈斯大道；岷倫洛（Binondo）是老唐人街；三巴洛（Sampaloc）和大學帶到處是學生公寓和宿舍；通多（Tondo）和聖安娜（Santa Ana）多是熱鬧街道上的住宅。',
      tips: [
        '住飯店：地址備註裡寫上飯店名和房間號，並提前告訴櫃檯有訪客。各家飯店的訪客規矩不一樣。',
        '住大學附近的學生公寓或宿舍：預約前先確認樓裡的訪客規矩。',
        '住小街上的房子：在地址備註裡寫一個地標（教堂、學校或商店）和大門顏色，技師一次就能找到。',
      ],
      faqs: [
        { q: '羅哈斯大道上的飯店能上門嗎？', a: '能。地址備註裡寫上飯店名和房間號，提前告訴櫃檯有訪客。' },
        { q: '我家在岷倫洛或通多的小巷裡，技師找得到嗎？', a: '在地址備註裡寫一個地標（教堂、學校或商店）和大門顏色。技師路上也可以在 App 裡給您發訊息。' },
        { q: '我住在聖托馬斯大學（UST）或大學帶附近，公寓能來嗎？', a: '能，只要您的大樓允許訪客。請先確認樓裡的規矩，地址備註裡寫樓名和單元號。' },
      ],
    },
    mandaluyong: {
      about: '曼達盧永夾在馬卡蒂和奧蒂加斯（Ortigas）之間。靠奧蒂加斯那邊，Shaw 大道、SM Megamall 和 Shangri-La Plaza 一帶是高樓和商場；Boni 和 Pioneer 有較新的公寓；Wack Wack 和 Addition Hills 是住宅區。',
      tips: [
        '住公寓：大多數大廳會登記訪客。寫上樓名和單元號，並告訴大廳或禮賓臺技師要來。',
        '住飯店：地址備註裡寫上飯店名和房間號，並提前告訴櫃檯有訪客。各家飯店的訪客規矩不一樣。',
        '住 Wack Wack 這類有警衛的住宅區：提前告訴警衛有訪客，寫清楚走哪個門。',
      ],
      faqs: [
        { q: 'Shaw 大道或 Boni 一帶的公寓能來嗎？', a: '能。請先在大廳登記訪客，地址備註裡寫樓名和單元號。' },
        { q: '住在 Shangri-La Plaza 附近的飯店能約嗎？', a: '能。地址備註裡寫上飯店名和房間號，提前告訴櫃檯有訪客。' },
        { q: 'Wack Wack 或 Addition Hills 的住宅能來嗎？', a: '能。提前告訴警衛有訪客，地址備註裡寫一個地標。' },
      ],
    },
    pasig: {
      about: '帕西格包括奧蒂加斯中心（Ortigas Center）的寫字樓和公寓樓、美食街區卡皮托約（Kapitolyo）、C-5 和 Ugong 沿線較新的樓盤，以及往 Rosario、Santolan 方向的 Valle Verde 等有警衛的住宅區。',
      tips: [
        '住公寓：大多數大廳會登記訪客。寫上樓名和單元號，並告訴大廳或禮賓臺技師要來。',
        '住 Valle Verde 這類有警衛的住宅區：提前告訴警衛有訪客，寫清楚走哪個門。',
        '住小街上的房子：在地址備註裡寫一個地標（教堂、學校或商店）和大門顏色，技師一次就能找到。',
      ],
      faqs: [
        { q: '奧蒂加斯中心的公寓能來嗎？', a: '能。請先在大廳登記訪客，地址備註裡寫樓名和單元號。' },
        { q: 'Valle Verde 或其他有警衛的住宅區能來嗎？', a: '能。提前告訴警衛有訪客，地址備註裡寫清楚走哪個門。' },
        { q: '我住在卡皮托約，技師怎麼找到我家？', a: '在地址備註裡寫附近的地標和大門顏色。技師路上也可以在 App 裡給您發訊息。' },
      ],
    },
    'quezon-city': {
      about: '奎松市是大馬尼拉最大的城市。公寓集中在 Eastwood、Vertis North 和庫寶（Cubao）的 Araneta City 一帶；迪利曼（Diliman）和卡蒂普南（Katipunan）是大學城；Tomas Morato 和 Timog 是餐廳街；White Plains、Corinthian Gardens、Teachers Village 等住宅區多是獨棟房子。',
      tips: [
        '住公寓：大多數大廳會登記訪客。寫上樓名和單元號，並告訴大廳或禮賓臺技師要來。',
        '住 White Plains、Corinthian Gardens 這類有警衛的住宅區：提前告訴警衛有訪客，寫清楚走哪個門。',
        '奎松市很大：在 App 裡輸入準確地址，看看哪些技師離您夠近。',
      ],
      faqs: [
        { q: '奎松市全區都能來嗎？', a: '奎松市很大：南邊離奧蒂加斯和馬卡蒂近，北邊的 Fairview 和 Novaliches 就遠得多。在 App 裡輸入地址，就能看到誰能到。' },
        { q: 'Eastwood、Vertis North 或庫寶的公寓能來嗎？', a: '能。請先在大廳登記訪客，地址備註裡寫樓名和單元號。' },
        { q: 'White Plains 或 Corinthian Gardens 的住宅能來嗎？', a: '能。提前告訴警衛有訪客，地址備註裡寫清楚走哪個門。' },
      ],
    },
    paranaque: {
      about: '帕拉納克有海灣邊娛樂城（Entertainment City）的賭場度假飯店、機場附近和 Sucat 路沿線的公寓，還有 BF Homes、Merville、Multinational Village、Moonwalk、Sun Valley 這些大型住宅區。',
      tips: [
        '住飯店：地址備註裡寫上飯店名和房間號，並提前告訴櫃檯有訪客。各家飯店的訪客規矩不一樣。',
        '住 BF Homes 或其他大型住宅區：提前告訴警衛有訪客，地址備註裡寫期數（Phase）和街名。',
        '住公寓：大多數大廳會登記訪客。寫上樓名和單元號，並告訴大廳或禮賓臺技師要來。',
      ],
      faqs: [
        { q: '娛樂城的度假飯店能叫上門按摩嗎？', a: '能。地址備註裡寫上飯店名和房間號，提前告訴櫃檯有訪客。' },
        { q: 'BF Homes 能來嗎？', a: '能。BF Homes 很大，地址備註裡請寫期數、街名和一個地標，並告訴警衛有訪客。' },
        { q: '我住在機場附近，深夜能約嗎？', a: '能，我們 24 小時營業。深夜如有夜間費，確認前 App 會先顯示。' },
      ],
    },
    'san-juan': {
      about: '聖胡安是個小城，以住宅為主。綠山（Greenhills）是中心，購物中心周圍都是公寓；North Greenhills、West Crame 和 Little Baguio 是綠樹成蔭的住宅區；Pinaglabanan 一帶是老街區。',
      tips: [
        '住公寓：大多數大廳會登記訪客。寫上樓名和單元號，並告訴大廳或禮賓臺技師要來。',
        '住 North Greenhills 或 Little Baguio 這類住宅區：提前告訴警衛有訪客，寫清楚走哪個門。',
      ],
      faqs: [
        { q: '綠山一帶的公寓能來嗎？', a: '能。請先在大廳登記訪客，地址備註裡寫樓名和單元號。' },
        { q: '綠山的住宅區能來嗎？', a: '能。提前告訴警衛有訪客，地址備註裡寫清楚走哪個門。' },
        { q: '聖胡安離你們的技師近嗎？', a: '聖胡安夾在曼達盧永、奎松市和馬尼拉市之間。在 App 裡輸入地址，就能準確看到誰能到。' },
      ],
    },
    pateros: {
      about: '帕特羅斯是大馬尼拉現在唯一的「鎮」：夾在帕西格和達義之間的河邊小地方，一直以養鴨和鴨仔蛋（balut）出名。這裡多是窄街上的住宅和社區，離 BGC 和 C-5 很近。',
      tips: [
        '住小街上的房子：在地址備註裡寫一個地標（教堂、學校或商店）和大門顏色，技師一次就能找到。',
        '住社區：提前告訴警衛有訪客，寫清楚走哪個門。',
      ],
      faqs: [
        { q: '帕特羅斯能來嗎？', a: '能。它就在 BGC 和帕西格旁邊。在 App 裡輸入地址，就能看到哪些技師能到。' },
        { q: '我家街道很窄，技師找得到嗎？', a: '在地址備註裡寫一個地標和大門顏色。技師路上也可以在 App 裡給您發訊息。' },
        { q: '帕特羅斯的價格一樣嗎？', a: '一樣。大馬尼拉各區同價，只有車費按距離變化，下單前 App 會顯示。' },
      ],
    },
    marikina: {
      about: '馬里基納是奎松市東邊的河邊城市，以做鞋和河濱公園出名。住處多是 Marikina Heights、Concepcion、Parang 等住宅區裡的獨棟房子；老城在 San Roque 和 Santa Elena 一帶。',
      tips: [
        '住小街上的房子：在地址備註裡寫一個地標（教堂、學校或商店）和大門顏色，技師一次就能找到。',
        '住社區：提前告訴警衛有訪客，寫清楚走哪個門。',
        '下大雨時河邊的路會慢；技師要是晚到，會在 App 裡給您發訊息。',
      ],
      faqs: [
        { q: '馬里基納能來嗎？', a: '能，要看您附近有哪些技師在班。在 App 裡輸入地址，就能看到誰能到。' },
        { q: 'Marikina Heights 或 Concepcion 的住宅能來嗎？', a: '能。提前告訴警衛有訪客，地址備註裡寫一個地標。' },
        { q: '馬里基納要加錢嗎？', a: '沒有按區加價，只有車費按距離變化，下單前 App 會顯示全部價格。' },
      ],
    },
    'las-pinas': {
      about: '拉斯皮尼亞斯是南邊一座以住宅區和社區為主的城市：BF Resort、Almanza、Talon、Pamplona，沿著 Alabang–Zapote 路和 Daang Hari。老城在竹管風琴（Bamboo Organ）教堂一帶。',
      tips: [
        '住住宅區或社區：提前告訴警衛有訪客，地址備註裡寫期數（Phase）和街名。',
        '住小街上的房子：在地址備註裡寫一個地標（教堂、學校或商店）和大門顏色，技師一次就能找到。',
      ],
      faqs: [
        { q: '拉斯皮尼亞斯能來嗎？', a: '能，要看您附近有哪些技師在班。在 App 裡輸入地址，就能看到誰能到。' },
        { q: 'BF Resort 或 Almanza 的住宅能來嗎？', a: '有技師夠近就能。提前告訴警衛有訪客，地址備註裡寫期數和街名。' },
        { q: '這麼南邊，價格會貴嗎？', a: '按摩價格到哪都一樣，只有車費按距離變化，下單前 App 會顯示。' },
      ],
    },
    muntinlupa: {
      about: '蒙廷盧帕是大馬尼拉最南端，大家更常叫它阿拉邦（Alabang）。Ayala Alabang 和 Alabang Hills 是有警衛的獨棟住宅區；Filinvest City 有飯店、公寓和寫字樓；再往南的 Cupang、Putatan、Tunasan 是老街區。',
      tips: [
        '住飯店：地址備註裡寫上飯店名和房間號，並提前告訴櫃檯有訪客。各家飯店的訪客規矩不一樣。',
        '住 Ayala Alabang 這類有警衛的住宅區：提前告訴警衛有訪客，寫清楚走哪個門。',
      ],
      faqs: [
        { q: '阿拉邦能來嗎？', a: '阿拉邦在服務範圍邊緣。請先在 App 裡輸入地址，App 會馬上顯示有沒有技師能到。' },
        { q: 'Filinvest City 的飯店能約嗎？', a: '有技師夠近就能。地址備註裡寫上飯店名和房間號，提前告訴櫃檯有訪客。' },
        { q: 'Ayala Alabang 住宅區能來嗎？', a: '有技師夠近就能。提前告訴警衛有訪客，寫清楚走哪個門。' },
      ],
    },
    caloocan: {
      about: '卡洛奧坎南部以 EDSA 和黎剎大道（Rizal Avenue）交匯的 Monumento 為中心，Grace Park、Sangandaan、Maypajo、Bagong Barrio、Balintawak 多是熱鬧街道上的住宅。北卡洛奧坎（Bagong Silang、Camarin 一帶）目前離我們的技師太遠。',
      tips: [
        '住小街上的房子：在地址備註裡寫一個地標（教堂、學校或商店）和大門顏色，技師一次就能找到。',
      ],
      faqs: [
        { q: '卡洛奧坎能來嗎？', a: '南卡洛奧坎（Monumento 一帶）在服務範圍邊緣，北卡洛奧坎目前太遠。請在 App 裡輸入地址確認。' },
        { q: '我家在 Monumento 附近，技師怎麼找到？', a: '在地址備註裡寫一個地標和大門顏色。技師路上也可以在 App 裡給您發訊息。' },
        { q: '卡洛奧坎價格一樣嗎？', a: '一樣。只有車費按距離變化，下單前 App 會顯示。' },
      ],
    },
    malabon: {
      about: '馬拉邦是馬尼拉北邊的老河港和漁鎮，以馬拉邦炒麵（pancit Malabon）出名。住處多是 Concepcion、San Agustin、Tugatog、Potrero 一帶窄街上的房子，有些低窪街道大雨時會淹水。',
      tips: [
        '住小街上的房子：在地址備註裡寫一個地標（教堂、學校或商店）和大門顏色，技師一次就能找到。',
        '下大雨時路上會慢；技師要是晚到，會在 App 裡給您發訊息。',
      ],
      faqs: [
        { q: '馬拉邦能來嗎？', a: '馬拉邦在服務範圍邊緣。請先在 App 裡輸入地址；如果暫時沒有技師能到，下單前 App 會告訴您。' },
        { q: '淹水了怎麼辦？', a: '您那條街淹水的話，請在 App 裡給技師發訊息。您和技師的安全最要緊。' },
        { q: '技師怎麼找到我家？', a: '在地址備註裡寫一個地標和大門顏色。技師路上也可以給您發訊息。' },
      ],
    },
    navotas: {
      about: '納沃塔斯是馬尼拉灣邊的漁港城市，緊挨著馬拉邦。住處多是漁港、San Jose、San Roque、Tangos 和 Tanza 一帶捱得很近的房子。',
      tips: [
        '住小街上的房子：在地址備註裡寫一個地標（教堂、學校或商店）和大門顏色，技師一次就能找到。',
      ],
      faqs: [
        { q: '納沃塔斯能來嗎？', a: '納沃塔斯在服務範圍邊緣。請先在 App 裡輸入地址；如果暫時沒有技師能到，下單前 App 會告訴您。' },
        { q: '我家在漁港附近，技師怎麼找到？', a: '在地址備註裡寫一個地標和大門顏色。技師路上也可以在 App 裡給您發訊息。' },
        { q: '納沃塔斯價格一樣嗎？', a: '一樣。只有車費按距離變化，下單前 App 會顯示。' },
      ],
    },
    valenzuela: {
      about: '巴倫蘇埃拉是北邊沿麥克阿瑟公路（MacArthur Highway）和北呂宋高速（NLEX）的工業城市。住處多是 Malinta、Karuhatan、Marulas、Dalandanan 一帶社區裡的房子。',
      tips: [
        '住社區：提前告訴警衛有訪客，地址備註裡寫期數（Phase）和街名。',
        '住小街上的房子：在地址備註裡寫一個地標（教堂、學校或商店）和大門顏色，技師一次就能找到。',
      ],
      faqs: [
        { q: '巴倫蘇埃拉能來嗎？', a: '巴倫蘇埃拉在服務範圍邊緣。請先在 App 裡輸入地址；如果暫時沒有技師能到，下單前 App 會告訴您。' },
        { q: 'Malinta 或 Karuhatan 的社區能來嗎？', a: '有技師夠近就能。提前告訴警衛有訪客，地址備註裡寫街名。' },
        { q: '巴倫蘇埃拉價格一樣嗎？', a: '一樣。只有車費按距離變化，下單前 App 會顯示。' },
      ],
    },
  },
  areas: {
    makati: {
      name: '馬卡蒂',
      short: '馬卡蒂',
      intro: '覆蓋阿亞拉（Ayala）、Poblacion、Legazpi Village、Salcedo Village 和洛克威爾（Rockwell）一帶的公寓和飯店，也包括外圍更清靜的住宅區。',
      keyword: '馬卡蒂（Makati）上門按摩',
    },
    'bgc-taguig': {
      name: 'BGC（達義）',
      short: 'BGC',
      intro: '覆蓋博尼法西奧環球城（BGC）和麥金利山（McKinley Hill）、Fort Bonifacio 沿線的公寓，以及往 Lower Bicutan 方向的達義（Taguig）其他地方。',
      keyword: 'BGC 達義（Taguig）上門按摩',
    },
    pasay: {
      name: '帕賽',
      short: '帕賽',
      intro: '覆蓋海灣邊亞洲商城（Mall of Asia）一帶和機場旁 Newport City 的飯店和公寓，以及 Taft 大道、EDSA 沿線的街區。',
      keyword: '帕賽（Pasay）上門按摩',
    },
    manila: {
      name: '馬尼拉市',
      short: '馬尼拉市',
      intro: '馬尼拉市本身：海灣邊的 Malate 和 Ermita，唐人街岷倫洛（Binondo）和王城區（Intramuros），大學集中的 Sampaloc 和 Santa Mesa，以及中間的各個街區。',
      keyword: '馬尼拉市（Manila）上門按摩',
    },
    mandaluyong: {
      name: '曼達盧永',
      short: '曼達盧永',
      intro: '覆蓋靠奧蒂加斯（Ortigas）一側的 Shaw 大道和 EDSA 沿線、Boni 和 Pioneer 一帶的公寓，以及後面的住宅街區。',
      keyword: '曼達盧永（Mandaluyong）上門按摩',
    },
    pasig: {
      name: '帕西格',
      short: '帕西格',
      intro: '覆蓋奧蒂加斯中心（Ortigas Center）和 Kapitolyo、C-5 公路和 Ugong 一帶的公寓，以及往 Rosario、Santolan 方向的住宅區。',
      keyword: '帕西格（Pasig）上門按摩',
    },
    'quezon-city': {
      name: '奎松市',
      short: '奎松市',
      intro: '大馬尼拉最大的城市：Diliman 和 Katipunan，Cubao 和 Eastwood，Tomas Morato 和 Timog，一直到 Fairview 和 Novaliches。',
      keyword: '奎松市（Quezon City）上門按摩',
    },
    paranaque: {
      name: '帕拉納克',
      short: '帕拉納克',
      intro: '覆蓋 BF Homes 以及 Sucat、Doña Soledad 沿線的住宅區，Baclaran 和娛樂城（Entertainment City）海灣邊的飯店，還有機場附近的公寓。',
      keyword: '帕拉納克（Parañaque）上門按摩',
    },
    // 11-13 補的 9 個（卡洛奧坎只寫南邊）
    'san-juan': {
      name: '聖胡安',
      short: '聖胡安',
      intro: '綠山（Greenhills）及購物中心周邊的公寓，West Crame 和 Little Baguio 的住宅區，以及 Pinaglabanan 周邊的居民街區。',
      keyword: '聖胡安（San Juan）上門按摩',
    },
    pateros: {
      name: '帕特羅斯',
      short: '帕特羅斯',
      intro: '大馬尼拉唯一的「鎮」，夾在帕西格和達義之間：河邊的老鎮中心（Poblacion）、Santa Ana 和 Santo Rosario 的居民街區，以及靠近達義的住宅社區。',
      keyword: '帕特羅斯（Pateros）上門按摩',
    },
    marikina: {
      name: '馬里基納',
      short: '馬里基納',
      intro: 'Marikina Heights、Concepcion 和 Parang 的住宅區，河邊 San Roque、Santa Elena 一帶的老城，以及馬科斯公路（Marcos Highway）沿線的公寓。',
      keyword: '馬里基納（Marikina）上門按摩',
    },
    'las-pinas': {
      name: '拉斯皮尼亞斯',
      short: '拉斯皮尼亞斯',
      intro: 'BF Resort 和 Alabang–Zapote 路沿線的住宅區，Pamplona、Talon、Almanza 一帶，以及竹風琴教堂（Bamboo Organ）周邊的老城區。',
      keyword: '拉斯皮尼亞斯（Las Piñas）上門按摩',
    },
    muntinlupa: {
      name: '蒙廷盧帕',
      short: '蒙廷盧帕',
      intro: '阿拉邦（Alabang）：Ayala Alabang 住宅區、Filinvest City 的公寓和飯店，以及更南邊的 Cupang、Putatan 和 Tunasan。',
      keyword: '蒙廷盧帕 · 阿拉邦（Muntinlupa, Alabang）上門按摩',
    },
    caloocan: {
      name: '卡洛奧坎',
      short: '卡洛奧坎',
      intro: '卡洛奧坎南部、Monumento 一帶：Grace Park、Sangandaan、Maypajo、Bagong Barrio 和 Balintawak。北部的 Bagong Silang、Camarin 一帶目前太遠，技師暫時去不了。',
      keyword: '卡洛奧坎（Caloocan）上門按摩',
    },
    malabon: {
      name: '馬拉邦',
      short: '馬拉邦',
      intro: '河邊的老城：Concepcion 和 San Agustin、Tugatog 和 Potrero，一直到 Tinajeros 和 Longos 一帶。',
      keyword: '馬拉邦（Malabon）上門按摩',
    },
    navotas: {
      name: '納沃塔斯',
      short: '納沃塔斯',
      intro: '海灣邊的漁港城市：Navotas East 和 West、San Jose 和 San Roque，以及 Tangos、Tanza 一帶。',
      keyword: '納沃塔斯（Navotas）上門按摩',
    },
    valenzuela: {
      name: '巴倫蘇埃拉',
      short: '巴倫蘇埃拉',
      intro: '大馬尼拉北部的城市，沿麥克阿瑟公路（MacArthur Highway）和北呂宋高速（NLEX）：Malinta 和 Karuhatan、Dalandanan 和 Marulas，一直到 Canumay 和 Lawang Bato。',
      keyword: '巴倫蘇埃拉（Valenzuela）上門按摩',
    },
  },
  // 項目名字和介紹照官網原文（11-15 老闆「所有的項目 以 官網為主」），順序照官網；足底按摩已下架
  services: {
    'deep-tissue-massage': {
      name: '深層按摩',
      short: '深層按摩',
      description: '以紮實、精準的按壓緩解長期肌肉緊張，幫助減輕僵硬、改善活動度，舒緩深層痠痛。',
    },
    'hot-stone-massage': {
      name: '熱石按摩',
      short: '熱石按摩',
      description: '溫熱的火山石配合舒緩按摩，幫助放鬆緊繃的肌肉、促進血液循環、緩解壓力，帶來深度寧靜的體驗。',
    },
    'aromatherapy-massage': {
      name: '尊享芳香療法全身按摩',
      short: '芳香精油',
      description: '以天然植物精油帶來極致舒緩的感官體驗。非常輕柔的按摩手法與療愈香氣相輔相成，安撫心緒、緩解焦慮、滋養肌膚，讓神經系統深度放鬆。',
    },
    'shiatsu-massage': {
      name: '指壓按摩（無油）',
      short: '指壓按摩',
      description: '傳統日式乾式按摩（不用精油），以手指和掌心進行精準按壓。深度鬆解頑固的肌肉結節，恢復身體的能量流動。適合想要強力深層按壓、又不喜歡精油滑膩感的您。',
    },
    'swedish-massage': {
      name: '瑞典按摩',
      short: '瑞典按摩',
      description: '使用按摩油、以流暢順滑的手法進行的輕柔放鬆全身按摩。有助於促進血液循環、消除日常壓力、舒緩輕度肌肉緊張。純粹放鬆的理想之選，也非常適合初次體驗者。',
    },
    'thai-dry-massage': {
      name: '泰式乾推',
      short: '泰式乾推',
      description: '常被稱為“懶人瑜伽”，這是一種不用精油的主動式按摩，將深層按壓與全身拉伸、屈曲相結合。緩解關節僵硬，大幅提升柔韌度，讓您重新煥發活力。',
    },
  },
  serviceCopy: {
    'swedish-massage': {
      label: '放鬆一下',
      tagline: '手法輕柔連貫，力度輕到中等，讓全身慢慢鬆下來。',
      feel: '經典的全身按摩。技師用緩慢、均勻的手法照顧全身，重在讓您慢慢放鬆下來，而不是往深處按。',
      goodFor: ['忙了一週，想好好放鬆', '第一次在家做按摩', '睡前總是放鬆不下來', '全身發緊，沒有哪裡特別不舒服'],
      prepare: COMMON_PREPARE,
    },
    'deep-tissue-massage': {
      label: '鬆開緊繃肌肉',
      tagline: '力度沉穩，慢慢按進緊繃的地方。',
      feel: '力度更重的全身按摩。技師會在打結的部位多花時間——通常是肩、頸和下背——按得更深。想要多大力度直接跟技師說：應該是酸脹有力，而不是疼。',
      goodFor: ['久坐辦公，肩頸僵硬', '長途開車或坐飛機後腰背痠痛', '運動後肌肉一直發緊', '嫌瑞典按摩力度太輕'],
      prepare: COMMON_PREPARE,
    },
    'thai-dry-massage': {
      label: '拉伸，不用油',
      tagline: '不用精油，穿寬鬆衣服，按壓加拉伸。',
      feel: '隔著衣服做，不用精油。技師沿著身體按壓，再帶您做輕柔的拉伸，做完整個人更鬆快、更舒展。',
      goodFor: ['全身發僵', '不想脫衣服', '做完沒時間洗澡', '久坐姿勢不好、髖部發緊'],
      prepare: ['穿寬鬆舒服、方便拉伸的衣服。', ...COMMON_PREPARE],
    },
    'hot-stone-massage': {
      label: '暖暖地放鬆',
      tagline: '溫熱的石頭配合緩慢手法，放鬆緊繃的肌肉。',
      feel: '全身按摩，配合溫熱光滑的石頭。熱度讓緊繃的肌肉更快放鬆，不用很大力也能按得透。',
      goodFor: ['肩背發緊', '在空調房待了一整天，身上發涼', '想安安靜靜放鬆一個晚上', '想按透又怕太用力'],
      prepare: COMMON_PREPARE,
    },
    'aromatherapy-massage': {
      label: '讓心靜下來',
      tagline: '天然精油，配合非常輕柔的手法。',
      feel: '緩慢、非常輕柔的全身按摩，用天然植物精油。輕柔的手法和舒緩的香氣，幫您放下心事、睡得更好。',
      goodFor: ['壓力大，腦子停不下來', '晚上不容易睡著', '想要最輕柔的按摩', '出差旅行後想好好休息'],
      prepare: COMMON_PREPARE,
    },
    'shiatsu-massage': {
      label: '力度足，不用油',
      tagline: '日式手指和掌心按壓，不用精油。',
      feel: '傳統日式按摩，隔著衣服做。技師用手指和掌心沿著身體按壓，把頑固的結節慢慢按開，不用精油。',
      goodFor: ['脖子、背上的頑固結節', '喜歡力度大一點', '不想用精油', '久坐辦公的僵硬'],
      prepare: ['穿寬鬆舒服的衣服。', ...COMMON_PREPARE],
    },
  },
  serviceCopyFallback: {
    label: '',
    tagline: '專業按摩，上門到您那裡。',
    feel: '需要的東西技師都會帶，按您的節奏來。',
    goodFor: ['在家放鬆', '緩解日常的疲勞和緊繃'],
    prepare: COMMON_PREPARE,
  },

  // ── 技師頁 ──
  therapists: {
    footerLink: '我們的技師',
    indexMetaTitle: '大馬尼拉上門按摩技師',
    indexMetaDesc: (n) => z`大馬尼拉${n}位認證按摩技師，上門到您的公寓、住宅或飯店。看照片、項目和評價，在 EasyGoSpa App 預約。`,
    crumb: '技師',
    indexEyebrow: '技師 · 大馬尼拉',
    indexTitle: '認證*按摩技師*',
    indexLead: '這裡每一位技師都通過了身份核驗和資料審核。在 EasyGoSpa App 裡選一位，預約只發給這位技師。',
    areaTitle: (name) => z`能到*${name}*的技師`,
    areaText: '上門範圍能覆蓋這一區的認證技師。預約前 App 會核對您的具體地址。',
    seeAll: '查看全部技師',
    isNew: '新技師',
    reviewCount: (n) => z`${n}條評價`,
    doneLabel: '已完成訂單',
    levels: { gold: '金牌', silver: '銀牌' },
    rangeLabel: '最遠上門距離',
    joinedLabel: '加入 EasyGoSpa',
    photoAlt: (name) => z`EasyGoSpa 按摩技師${name}`,
    profileMetaTitle: (name, place) => (place ? z`${name} · ${place}上門按摩技師` : z`${name} · 上門按摩技師`),
    profileMetaDesc: (name, treatments, from) => z`${name}是 EasyGoSpa 認證按摩技師，提供${treatments}，上門到您在大馬尼拉的公寓、住宅或飯店。${from ? z`${from}起，` : ''}在 App 預約，線上付或到場付現金。`,
    profileEyebrow: '認證技師 · 大馬尼拉',
    verified: '身份已核驗 · 資料經團隊審核',
    aboutTitle: (name) => z`關於${name}`,
    treatmentsTitle: '項目和價格',
    treatmentsText: '和 EasyGoSpa 每位技師同一個價，確認前 App 會顯示總價。',
    bookTitle: (name) => z`預約${name}`,
    bookSteps: (name) => [
      { title: '打開 EasyGoSpa', text: z`在附近的技師列表裡找到${name}。` },
      { title: '選項目和時間', text: '現在就來，或約今天、明天的時間。先看全部價格。' },
      { title: '線上付或付現金', text: z`預約只發給${name}。下單時線上付，或技師到了再付現金。` },
    ],
    reviewsTitle: '客戶評價',
    noReviews: '還沒有評價。做完第一單，客戶的評價會出現在這裡。',
    tags: { skilled: '手法專業', on_time: '很準時', pressure_right: '力度剛剛好', relaxing: '很放鬆', friendly: '親切友好', clean: '乾淨整潔', book_again: '會再預約' },
    others: '其他技師',
    ldJob: '按摩技師',
  },

  // ── 首頁 ──
  home: {
    metaTitle: '大馬尼拉上門按摩 · 24 小時認證技師到家 | EasyGoSpa',
    metaDesc: '認證按摩技師到您在大馬尼拉的公寓、住宅或飯店上門服務，24 小時營業。先看價格，再在 EasyGoSpa App 預約，線上付或技師到場後付現金。',
    ogDesc: '認證技師到您的公寓、住宅或飯店上門，24 小時營業。App 裡預約，線上付或到場付現金。',
    factsAria: '為什麼選 EasyGoSpa',
    facts: (v) => [
      { big: z`${v.cheapest}起`, small: z`${v.minutes}分鐘按摩` },
      { big: '線上付或付現金', small: '掃碼、GCash、Maya 或到場付現金' },
      { big: '24 小時營業', small: '現在就來，或約個時間' },
      { big: z`最遠${v.maxKm}公里`, small: '附近的技師上門' },
    ],
    needTitle: '今天身體需要什麼？',
    needText: '價格和 EasyGoSpa App 裡一樣。',
    statement: '堵車，留在門外。',
    statementText: '技師到您的公寓、住宅或飯店上門。',
    scenesTitle: '為這樣的日子準備',
    scenes: [
      { title: '忙完一週', text: '走了一整週，腿腳早就酸了。靠著坐好，讓按摩上門。' },
      { title: '出不了門的時候', text: '孩子睡了，或者只是想待在家。' },
      { title: '住在飯店', text: '下了飛機，或開了一整天會，直接約到房間。' },
    ],
    compareTitle: '按摩，*不必出門*',
    compareSpa: '去按摩店',
    compareUs: 'EasyGoSpa',
    compare: [
      { row: '怎麼去', spa: '堵車、找車位', us: '技師上門' },
      { row: '在哪裡', spa: '店裡的房間', us: '您的公寓、住宅或飯店' },
      { row: '按完以後', spa: '還得趕回家', us: '人已經在家' },
      { row: '付款', spa: '櫃檯結賬', us: 'App 裡線上付，或到場付現金' },
    ],
    firstTitle: '第一次預約',
    first: [
      { title: '在 App 預約', text: '選好技師、項目和時間，先看全部價格。' },
      { title: '跟大廳說一聲', text: '有些大樓要求您提前告訴大廳有訪客。' },
      { title: '技師上門', text: '按摩需要的東西，技師都會帶。' },
      { title: '線上付或付現金', text: '下單時線上付，或技師到了當面付給技師。' },
    ],
    proTitle: '只做正規按摩',
    proText: 'EasyGoSpa 只提供放鬆和保健按摩，不提供其他服務。',
    /** 各塊標題上面的小膠囊（11-15 照 easygospa.com 的模版加的） */
    pills: {
      massage: '按摩項目',
      stats: '大馬尼拉 · 24 小時',
      needs: '選按摩',
      places: '到您住的地方',
      compare: '上門和去店裡',
      cost: '價格透明',
      first: '第一次用？',
      standard: '專業上門按摩',
    },
    /** 「身體需要什麼」卡片下面那行 */
    more: '看這個項目',
    /** 手機上每塊標題右邊那個「全部 ›」 */
    all: '全部',
  },

  // ── 地區總頁 ──
  areasIndex: {
    metaTitle: '大馬尼拉上門按摩 · 17 個服務區域',
    metaDesc: (areaList, cheapest) => z`${areaList}上門按摩，24 小時營業。${cheapest}起，線上付或到場付現金。在 EasyGoSpa App 預約。`,
    crumb: '服務區域',
    facts: (v) => [
      { big: z`${v.cheapest}起`, small: z`${v.minutes}分鐘按摩` },
      { big: z`${v.count}個區域`, small: '遍佈大馬尼拉' },
      { big: '線上付或付現金', small: '掃碼、GCash、Maya 或到場付現金' },
      { big: '24 小時營業', small: '現在就來，或約個時間' },
    ],
    ldListName: '大馬尼拉上門按摩服務區域',
    eyebrow: '服務區域 · 大馬尼拉',
    title: '上門按摩，覆蓋*大馬尼拉*',
    lead: '17 個市鎮，一個 App。選您所在的區域，看看價格、上門流程，以及技師能到的街區。',
    pick: '選擇您的區域',
    faqTitle: '關於服務範圍的問題',
  },

  // ── 各區頁（17 個區同一套） ──
  area: {
    metaTitle: (name, keyword) => keyword || z`${name}上門按摩`,
    metaDesc: (name, cheapest) => z`${name}上門按摩，${cheapest}起，24 小時營業。認證技師到您的公寓、住宅或飯店上門，線上付或到場付現金。在 EasyGoSpa App 預約。`,
    facts: (v) => [
      { big: z`${v.cheapest}起`, small: z`${v.minutes}分鐘按摩` },
      { big: z`車費${v.firstFee}起`, small: z`${v.firstKm}公里內；最遠${v.maxKm}公里，最多${v.lastFee}` },
      { big: '線上付或付現金', small: '掃碼、GCash、Maya 或到場付現金' },
      { big: '24 小時營業', small: '現在就來，或約今天、明天' },
    ],
    homes: { 'condo-hotel': '公寓或飯店房間', 'condo-house': '公寓或住宅', 'house-condo': '住宅或公寓' },
    stepBook: (short) => ({ title: '在 App 預約', text: z`選一位能到您在${short}住處的技師，再選項目和時間。先看全部價格。` }),
    stepHouse: { title: '讓技師找到您', text: '大門、街道或地標寫在地址備註裡，只有您的技師看得到。' },
    stepLobby: { title: '告訴大廳或櫃檯', text: '有些大樓要求您提前告訴大廳有訪客。房間號或單元號寫在地址備註裡。' },
    stepArrive: { title: '技師上門', text: '按摩需要的東西，技師都會帶。您只要準備一個能躺下的地方。' },
    stepPay: { title: '線上付或付現金', text: '按 App 上顯示的金額付：下單時線上付，或技師到場後付現金。不需要給小費。' },
    coverQ: (name) => z`${name}全區都能上門嗎？`,
    coverA: (maxKm) =>
      z`每位技師自己設定上門距離，從出發地算最遠${maxKm}公里，所以要看您附近有哪些技師在班。在 App 裡輸入地址，就能準確看到誰能到。`,
    ldNameSuffix: (name) => ` · ${name}`,
    eyebrow: (name) => `上門按摩 · ${name}`,
    title: (name) => z`*${name}*上門按摩`,
    lead: (intro, homes) => z`${intro}認證技師會到您的${homes}上門服務。先在 App 裡看清全部價格，下單時線上付，或技師到場後付現金。`,
    whereTitle: (name) => z`*${name}*服務範圍`,
    whereText: (maxKm) => z`技師從出發地最遠上門${maxKm}公里。App 會核對您的具體地址，顯示誰能到。`,
    edgeText: (maxKm) => z`這一區位於我們服務範圍的邊緣：每位技師從出發地最遠上門${maxKm}公里。請先在 App 裡輸入地址，如果暫時沒有技師能到，App 會在下單前告訴您。`,
    placesNote: (name) => z`${name}的街區和地區（名稱以 OpenStreetMap 為準）：`,
    nearby: '附近區域',
    pricesTitle: (short) => z`${short}的價格`,
    pricesText: '大馬尼拉各區都是一個價，和 App 裡一樣。瑞典按摩和深層按摩都是全身按摩。只有車費按距離變化。',
    firstTitle: (short) => z`在${short}第一次預約`,
    faqTitle: (short) => z`關於${short}的問題`,
    otherAreas: '其他區域',
    getTitle: (short) => z`人在${short}？下載 EasyGoSpa`,
    localTitle: (name) => z`*${name}*這一帶`,
    spotsText: (name) => z`${name}常見的飯店、公寓和地標（名稱以 OpenStreetMap 為準）。各家飯店和大樓的訪客規矩不一樣。`,
    hotelsLabel: '飯店',
    homesLabel: '公寓和住宅',
    placesLabel: '商場和地標',
    tipsTitle: (short) => z`技師到${short}之前`,
    distTitle: (short) => z`從${short}到周邊`,
    distNote: '按各區中心算的直線距離。',
    km: (km) => `${km} 公里`,
    pricesLine: (cheapest, minutes) => z`${minutes}分鐘按摩${cheapest}起，大馬尼拉各區同價，只有車費按距離變化。`,
    pricesLink: '看全部價格',
    servicesLink: '看全部項目',
  },

  // ── 項目總頁 ──
  massage: {
    metaTitle: '上門按摩項目和價格 · 大馬尼拉',
    metaDesc: (shortNames, cheapest) => z`${shortNames.join('、')}，大馬尼拉上門服務，${cheapest}起，24 小時營業。每位技師同一個價，線上付或到場付現金。`,
    crumb: '按摩項目',
    facts: (v) => [
      { big: z`${v.count}種按摩`, small: '全部上門服務' },
      { big: z`${v.cheapest}起`, small: z`${v.minutes}分鐘按摩` },
      { big: '同一個價', small: '每位技師都一樣' },
      { big: '24 小時營業', small: '現在就來，或約個時間' },
    ],
    eyebrow: '按摩項目 · 大馬尼拉',
    title: '所有按摩，*一張價目表*',
    lead: '深層按摩、熱石按摩、芳香精油按摩、指壓按摩、瑞典按摩和泰式乾推，全部上門服務。每位技師同一個價，確認前就能看到總價。',
    needTitle: '今天身體需要什麼？',
    needText: '選一個需要，看對應的按摩和價格。瑞典按摩和深層按摩都是全身按摩。',
    priceTitle: '價目表',
    priceText: '按項目和時長定價，和 App 裡一樣。',
    costText: '按摩費加車費，深夜開始的服務另加夜間費。',
  },

  // ── 各項目頁 ──
  service: {
    metaTitle: (id, name, price, minutes) =>
      id === 'thai-dry-massage' ? z`泰式按摩上門（乾推，不用精油）${minutes}分鐘 ${price} · 大馬尼拉` : z`${name}上門服務 ${minutes}分鐘 ${price} · 大馬尼拉`,
    metaDesc: (tagline, price, minutes) => z`${tagline}${minutes}分鐘${price}起，24 小時營業。認證技師到您的公寓、住宅或飯店上門，線上付或到場付現金。`,
    crumb: '按摩項目',
    factSmall: (minutes) => z`${minutes}分鐘`,
    steps: (short) => [
      { title: '選技師', text: z`打開 App，選一位附近提供${short}的技師，再選時長。` },
      { title: '現在或預約', text: '現在就來，或約今天、明天的時間，最早 1 小時後。' },
      { title: '技師上門', text: '需要的東西技師都會帶。力度輕重，直接跟技師說。' },
      { title: '線上付或付現金', text: '按 App 上顯示的金額付：下單時線上付，或技師到場後付現金。' },
    ],
    eyebrow: '上門按摩 · 大馬尼拉',
    title: (name) => z`${name}，*上門服務*`,
    lead: (tagline, threeAreas) => z`${tagline}認證技師到您在${threeAreas}及大馬尼拉其他地方的公寓、住宅或飯店上門服務。`,
    feelTitle: '是什麼感覺',
    goodFor: '適合',
    prepare: '需要準備什麼',
    costTitle: (short) => z`${short}多少錢？`,
    costText: '按摩費加車費，深夜開始的服務另加夜間費。確認前 App 會顯示同樣的總價。',
    allTitle: '全部項目',
    allText: '每位技師同一個價，大馬尼拉各區都一樣。',
    others: '其他按摩',
    bookingTitle: (short) => z`預約上門${short}`,
    areasChips: (name) => z`${name}上門服務區域`,
  },

  // ── 價格頁 ──
  prices: {
    metaTitle: '大馬尼拉上門按摩價格表',
    metaDesc: (v) =>
      z`按摩 60 分鐘${v.cheapest}起。車費按距離${v.firstFee}到${v.lastFee}，${v.nightFrom}起加收夜間費${v.nightFee}。每位技師同一個價，線上付或到場付現金。`,
    crumb: '價格',
    fees: (v) => [
      { title: '車費', text: z`按技師離您的距離算：${v.travelLine}。超過${v.maxKm}公里，App 不會為您匹配。` },
      { title: '夜間費', text: z`${v.nightWindow}開始的服務，加收${v.nightFee}。約個時間的預約，按您選的開始時間算。` },
      { title: '不需要小費', text: '按 App 上顯示的金額付——下單時線上付，或技師到場時付現金，事後不會再加任何費用。' },
      { title: '按摩中途加鐘', text: '您和技師都可以在 App 裡加時長或加項目，價格按 App 價目，對方同意才會加上。加的錢可以線上付，也可以服務結束後付現金。' },
    ],
    eyebrow: '價格 · 大馬尼拉',
    title: '上門按摩*價格*',
    lead: '本頁每個價格都直接來自 EasyGoSpa App，每位技師都一樣。App 裡看到的總價就是您要付的錢——下單時線上付，或技師到場時付現金。線上付不多收錢。',
    massageTitle: '按摩價格',
    massageText: '按項目和時長定價。想在某個部位多按一會兒，在 App 裡選長一點的時長。',
    feesTitle: '會加什麼，不會加什麼',
    totalTitle: '算算總價',
    totalText: '選好按摩項目、技師離您多遠，還有開始時間。',
    faqTitle: '關於付款的問題',
  },

  // ── 飯店頁 ──
  hotel: {
    metaTitle: '飯店按摩上門到房間 · 馬卡蒂、BGC、帕賽、馬尼拉',
    metaDesc: (v) =>
      z`認證技師到您在馬卡蒂、BGC、帕賽或馬尼拉市的飯店房間上門，24 小時營業。${v.cheapest}起，${v.nightFrom}起加收夜間費${v.nightFee}。在 EasyGoSpa App 預約，線上付或到場付現金。`,
    crumb: '飯店按摩',
    areas: {
      makati: '阿亞拉（Ayala）和馬卡蒂大道（Makati Avenue）一帶的商務飯店和飯店式公寓。',
      'bgc-taguig': '博尼法西奧環球城（BGC）和麥金利（McKinley）一帶較新的飯店。',
      pasay: '海灣邊亞洲商城（Mall of Asia）一帶，以及機場旁 Newport City 的飯店。',
      manila: 'Roxas 大道沿線的 Malate 和 Ermita，以及市中心的老牌飯店。',
      paranaque: '娛樂城（Entertainment City）的度假飯店和機場飯店。',
    },
    facts: (v) => [
      { big: z`${v.cheapest}起`, small: z`${v.minutes}分鐘按摩` },
      { big: '線上付或付現金', small: '掃碼、GCash、Maya 或到場付現金' },
      { big: '24 小時營業', small: '下了飛機或忙完一天' },
      { big: z`最遠${v.maxKm}公里`, small: '飯店附近的技師' },
    ],
    steps: [
      { title: '約到房間', text: '選好技師和項目。地址備註裡寫上飯店名和房間號，只有您的技師看得到。' },
      { title: '跟櫃檯說一聲', text: '有些飯店要求客人登記訪客。先跟櫃檯打個招呼，技師到了不用在門口等。' },
      { title: '技師上門', text: '按摩需要的東西，技師都會帶。房間裡的床就夠了。' },
      { title: '線上付或付現金', text: '按 App 上顯示的金額付：下單時線上付，或技師到場後付現金。不需要給小費。' },
    ],
    ldNameSuffix: ' · 飯店房間上門',
    eyebrow: '飯店和飯店式公寓 · 大馬尼拉',
    title: '馬卡蒂、BGC、帕賽、馬尼拉飯店按摩，*到您房間*',
    lead: '住在馬卡蒂、BGC、帕賽或海灣邊？認證技師到您的飯店房間上門。先在 App 裡看清全部價格，下單時線上付，或技師到場後付現金。',
    howTitle: '在飯店怎麼約',
    areasTitle: '我們去的飯店區域',
    areasText: (maxKm) => z`技師最遠上門${maxKm}公里，App 會顯示誰能到您的飯店。`,
    lateTitle: '航班落地晚了？',
    lateText: (nightWindow, nightFee) => z`24 小時營業。${nightWindow}開始的服務加收${nightFee}夜間費，確認前會顯示。`,
    faqTitle: '飯店客人常問',
    getTitle: '落地前，先下載 EasyGoSpa',
  },

  // ── 問答總頁 ──
  faqPage: {
    metaTitle: '上門按摩常見問題 · 預約、價格、技師',
    metaDesc: '怎麼預約、多少錢、怎麼付款、技師是誰、去哪些地方。在大馬尼拉第一次約 EasyGoSpa 上門按摩前，要知道的都在這裡。',
    crumb: '常見問題',
    eyebrow: '常見問題 · EasyGoSpa',
    title: '上門按摩：*預約*前要知道的',
    lead: '簡短回答，規則和 App 裡一樣。這裡沒找到答案？有了預約後，在 App 裡一點就能找到客服。',
  },

  // ── 關於我們 ──
  about: {
    metaTitle: '關於 EasyGoSpa · 大馬尼拉上門按摩 App',
    metaDesc: (company) =>
      z`EasyGoSpa 是大馬尼拉的上門按摩 App，由${company}運營，已在菲律賓證券交易委員會（SEC）註冊。認證技師，統一價目表，線上付或到場付現金。`,
    crumb: '關於我們',
    ldName: '關於 EasyGoSpa',
    facts: (reg) => [
      { big: 'SEC 註冊', small: z`註冊號${reg}` },
      { big: '統一價目表', small: '每位技師都一樣' },
      { big: '線上付或付現金', small: '掃碼、GCash、Maya 或到場付現金' },
      { big: '10:00–23:00', small: '客服：WhatsApp、電話或郵件' },
    ],
    steps: [
      { title: '在 App 裡註冊', text: '技師在您預約用的同一個 EasyGoSpa App 裡註冊。' },
      { title: '人工核驗身份', text: '有效的菲律賓身份證件正反面，再加一張自拍。每一份都由我們團隊人工核對。' },
      { title: '一張真實照片', text: '每位技師上傳一張清楚的本人照片，我們把它做成統一風格的 EasyGoSpa 形象照，讓您看清來的是誰。' },
      { title: '審核通過才能接單', text: '只有審核通過、有形象照的技師，才能上線接單。' },
    ],
    promises: [
      { title: '您選誰就是誰', text: '預約只發給您選的那位技師。' },
      { title: '確認前先看價格', text: '項目費、車費和夜間費，都先列清楚。' },
      { title: '線上付或付現金', text: '掃碼、GCash、Maya 或到場付現金，每次下單自己選。' },
      { title: '可信的評價', text: '每個預約只能評價一次，技師看不到是誰寫的。' },
    ],
    details: {
      company: '公司',
      reg: 'SEC 註冊號',
      office: '註冊地址',
      phone: '電話和 WhatsApp',
      whatsapp: 'WhatsApp 聯絡我們',
      email: '郵箱',
      hours: '客服時間',
      hoursValue: '每天早上 10 點到晚上 11 點',
      follow: '關注我們',
    },
    eyebrow: '關於 EasyGoSpa · 大馬尼拉',
    title: '關於 *EasyGoSpa*',
    lead: 'EasyGoSpa 是大馬尼拉的上門按摩 App。您在 App 裡選一位認證技師，先看全部價格，下單時線上付，或技師到您的公寓、住宅或飯店後再付現金。',
    whatTitle: '我們做什麼',
    nameList: (names) => (names.length > 1 ? z`${names.slice(0, -1).join('、')}和${names[names.length - 1]}` : names[0]),
    minuteList: (minutes) => (minutes.length > 1 ? `${minutes.slice(0, -1).join('、')} 或 ${minutes[minutes.length - 1]} 分鐘` : `${minutes[0]} 分鐘`),
    what1: (names, minutes) => z`EasyGoSpa 派按摩技師上門。在 App 裡可以現在就約，也可以約今天或明天的時間。項目有${names}，時長${minutes}。`,
    what2: '價格按項目和時長定，每位技師都一樣，只有車費按距離變化。確認前 App 會顯示全部總價，您按這個金額線上付或付現金，不需要給小費。',
    what3: 'EasyGoSpa 只提供放鬆和保健按摩，不提供其他服務。',
    seeLinks: ['看看全部按摩項目', '，或查看', '完整價目表', '。'],
    whereTitle: '服務範圍',
    whereText: (maxKm) => z`每位技師從出發地最遠上門${maxKm}公里。App 會核對您的具體地址，顯示誰能到。`,
    joinTitle: '技師怎麼加入',
    joinText: '每位技師都要走完同樣的步驟，您才能約到。',
    promisesTitle: '您可以放心的地方',
    detailsTitle: '公司資訊',
    more: '更多',
    questions: '常見問題',
    terms: '服務條款',
    privacy: '隱私政策',
    refunds: '退款政策',
  },
}

export default zhTW
