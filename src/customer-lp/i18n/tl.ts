// 他加禄语（Filipino）：照 en.ts 的结构翻，键和函数一一对应（老板 11-12「ph 上要加本地语言 他加录语言」）。
// App 没有他加禄语，菲律宾客人用的是英文版 App：App 里的按钮名、项目名照 App 英文原样写
// （“Right now”、“Share trip”、“Problem with this booking?”、“Accept”、Swedish Massage…）。
// 写法照菲律宾本地大牌子网页的习惯：他加禄语里夹日常就用英文说的词（massage、therapist、app、booking、condo、hotel、
// travel fee、night fee、cash、review）。称呼客人用客气的 kayo / ninyo / inyo（等于中文的「您」，老板定的客人用敬称），
// 能不用代词就用祈使句（Pumili ng…、I-download ang…）。招技师那几句对技师说话，用 ka / mo（跟 /tl/join 一致）。
// 地名照原样。价格、车费、公里数、钟点全部从参数来，不写死。
import { peso } from '@/customer-lp/lib/format'
import type { Dict } from './en'

/** 钟点：0 → hatinggabi，6 → 6 AM，12 → tanghali，20 → 8 PM（菲律宾网站上就是这么写，「6 ng umaga」读着像机器翻的） */
const hourTl = (h: number) => (h === 0 ? 'hatinggabi' : h === 12 ? 'tanghali' : h < 12 ? `${h} AM` : `${h - 12} PM`)
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

const COMMON_PREPARE = [
  'Isang lugar na mahihigan — puwede na ang kama.',
  'Sabihan ang lobby o front desk kung hinihingi nilang ipaalam ang bisita.',
  'Kung cash ang bayad, ihanda ang eksaktong halaga; makikita ninyo ito sa app bago kayo mag-confirm. Kung bayad na online, wala nang ihahanda.',
]

const tl: Dict = {
  // ── 通用的写法 ──
  hour: (h) => hourTl(h),
  // 只接在「magsisimula」后面用：「na magsisimula sa pagitan ng hatinggabi at 6 AM」
  nightWindow: (from, to) => `sa pagitan ng ${hourTl(from)} at ${hourTl(to)}`,
  travelLine: (tiers) => tiers.map((t) => `${peso(t.fee)} sa loob ng ${t.maxKm} km`).join(', '),
  areaList: (names) => names.join(', '),
  min: (m) => `${m} minuto`,
  km: (n) => `${n} km`,

  // ── 顶栏、页脚、下载区这些每页都有的 ──
  header: {
    homeAria: 'EasyGoSpa home',
    navAria: 'Pangunahing menu',
    services: 'Serbisyo',
    prices: 'Presyo',
    how: 'Paano mag-book',
    areas: 'Mga lugar',
    faq: 'Mga tanong',
    // 手机顶栏位置窄，「I-download ang app」会被挤出屏幕，顶栏只写 I-download（底部宽按钮写全称）
    getApp: 'I-download',
    /** 菜单、圆章里名字下面那行小字 */
    tagline: 'Home Massage',
    /** 手机上右上角菜单按钮（读屏念的） */
    openMenu: 'Buksan ang menu',
    closeMenu: 'Isara ang menu',
    langAria: 'Wika',
  },
  footer: {
    homeAria: 'EasyGoSpa home',
    intro: 'Home service massage sa Metro Manila, 24/7. Pupunta ang isang verified therapist sa inyong condo, bahay o hotel. Mag-book sa EasyGoSpa app at magbayad online (QR Ph, GCash, Maya) o ng cash pagdating ng therapist.',
    facebook: 'Facebook',
    instagram: 'Instagram',
    maps: 'EasyGoSpa sa Google Maps',
    massageAria: 'Massage',
    massage: 'Massage',
    hotel: 'Hotel massage',
    prices: 'Presyo',
    areasAria: 'Mga lugar',
    areasHead: 'Home service massage sa',
    companyAria: 'Kumpanya',
    company: 'Kumpanya',
    about: 'Tungkol sa amin',
    join: 'Mag-apply bilang therapist',
    questions: 'Mga tanong',
    contact: 'Makipag-ugnayan',
    phone: 'Telepono · WhatsApp',
    email: 'Email',
    hours: 'Oras',
    open: 'Bukas 24/7',
    whatsapp: 'Mag-chat sa WhatsApp',
    legal: (company, reg, year) => `© ${year} ${company} · SEC Reg. No. ${reg}`,
    policiesAria: 'Mga patakaran',
    privacy: 'Privacy',
    terms: 'Mga tuntunin',
    refunds: 'Refund',
  },
  getApp: {
    title: 'I-download ang EasyGoSpa',
    storeBoth: 'Gumagana ang EasyGoSpa sa Android phone at iPhone. Libre sa Google Play (Android) at App Store (iPhone).',
    storePlay: 'Libre sa Google Play. Malapit na sa App Store.',
    storeApple: 'Libre sa App Store. Malapit na sa Google Play.',
    storeNone: 'Malapit na sa Google Play at App Store.',
    phoneBoth: 'ang inyong phone',
    phonePlay: 'ang inyong Android phone',
    phoneApple: 'ang inyong iPhone',
    scan: (phone) => [`I-scan gamit ${phone}`, 'para makuha ang app'],
  },
  // 商店按钮上的字照 Google、Apple 官方按钮（英文），菲律宾人看惯的就是这样
  badges: {
    play: 'GET IT ON',
    playSoon: 'MALAPIT NA SA',
    apple: 'Download on the',
    appleSoon: 'Malapit na sa',
    soon: 'Malapit na',
  },
  blocks: {
    crumbAria: 'Breadcrumb',
    glanceAria: 'Sa madaling salita',
    massage: 'Massage',
  },
  calc: {
    massage: 'Massage',
    duration: 'Tagal',
    distance: 'Layo',
    start: 'Oras ng simula',
    within: (km) => `Hanggang ${km} km`,
    range: (from, to) => `${cap(hourTl(from))} hanggang ${hourTl(to)}`,
    travel: 'Travel fee',
    night: 'Night fee',
    total: 'Kabuuan',
    pay: 'Magbayad online sa app, o ng cash pagdating ng therapist.',
    note: 'Makikita ang buong presyo sa app bago kayo mag-confirm.',
  },
  picker: {
    from: (price) => `mula ${price}`,
  },
  appSteps: {
    title: 'Tatlong hakbang lang sa pag-book',
    steps: [
      { title: 'I-download ang EasyGoSpa', alt: 'Welcome screen ng EasyGoSpa app' },
      { title: 'Pumili ng therapist at treatment', alt: 'Pagpili ng treatment at tagal sa EasyGoSpa app' },
      { title: 'Magbayad online o ng cash pagdating ng therapist', alt: 'Buong presyo na makikita sa EasyGoSpa app bago mag-confirm' },
    ],
  },
  map: {
    title: 'Mga lugar na pinupuntahan namin',
    aria: 'Mapa ng mga lugar sa Metro Manila na pinupuntahan ng EasyGoSpa',
    focusAria: (name) => `Mapa ng ${name} sa Metro Manila`,
    credit: 'Map data ©',
    osm: 'OpenStreetMap contributors',
  },
  film: {
    aria: 'EasyGoSpa — massage sa bahay sa Metro Manila',
    eyebrow: 'Home service massage · Metro Manila · 24/7',
    h1: 'Home service massage, i-book sa app',
    line1: 'Pupunta ang verified therapist sa inyong condo, bahay o hotel.',
    line2: 'Magbayad online sa app, o ng cash pagdating ng therapist.',
    get: 'I-download ang EasyGoSpa',
    chaptersAria: 'Mga bahagi ng video',
    chapters: ['Manila', 'Verified', 'Online o cash', 'I-download'],
    play: 'I-play',
    pause: 'I-pause',
    replay: 'I-replay',
  },

  // ── 好几页都用的句子 ──
  common: {
    inArea: (name) => `Home service massage sa ${name}`,
    areasChips: 'Home service massage sa',
    aboutEach: 'Tungkol sa bawat massage',
    chooseMassage: 'Piliin ang inyong massage',
    questions: 'Mga tanong',
    costTitle: 'Magkano ang magagastos?',
    costText: 'Piliin ang inyong massage at makikita ang buong presyo.',
    moreIn: ['Tingnan ang ', 'lahat ng tanong', '.'],
    areaNote: (maxKm) => `Bumibiyahe ang mga therapist hanggang ${maxKm} km. Makikita sa app kung sino ang makakarating sa inyo.`,
    confidenceTitle: 'Bakit panatag kayong mag-book',
    confidence: [
      { title: 'Sinuri ang ID', text: 'Sinusuri ang ID ng bawat therapist.', alt: 'Profile ng therapist sa EasyGoSpa app na may EasyGoSpa verified therapist badge' },
      { title: 'Sinuri ng aming team', text: 'Sinusuri ang bawat profile bago sila makatanggap ng booking.', alt: 'Progreso ng ID review sa EasyGoSpa app pagkatapos magsumite ng ID ang therapist' },
      { title: 'Presyo muna bago mag-confirm', text: 'Makikita muna ang treatment, travel fee at night fee.', alt: 'Treatment fee, travel fee at kabuuan na makikita sa EasyGoSpa app bago mag-confirm' },
      { title: 'Piliin ang therapist na gusto ninyo', text: 'Tingnan ang litrato at rating bago pumili. Ang pinili ninyo lang ang darating.', alt: 'Therapist card sa EasyGoSpa app na may litrato, rating at kung available' },
    ],
    payCash: { big: 'Online o cash', small: 'QR Ph, GCash, Maya o cash pagdating' },
    ldService: (service) => `Home service ${service}`,
    ldOffer: (minutes) => `${minutes} minuto`,
    ldAreaServed: (area) => `${area}, Metro Manila`,
  },

  // ── 问答（全站同一份） ──
  faq: {
    groups: { booking: 'Pag-book', price: 'Presyo at bayad', therapist: 'Mga therapist at kaligtasan', area: 'Saan kami pumupunta' },
    items: (v) => ({
      book: { q: 'Paano mag-book?', a: 'I-download ang EasyGoSpa app, pumili ng therapist na malapit sa inyo at ng treatment, saka i-confirm. Puwedeng mag-book para ngayon o para mamaya.' },
      later: { q: 'Puwede bang mag-book para mamaya?', a: 'Opo. Mag-book para ngayon mismo, o pumili ng oras ngayong araw o bukas, hindi bababa sa 1 oras mula ngayon. Kumpirmado ang booking kapag tinanggap na ito ng therapist.' },
      hours: { q: 'Bukas ba kayo 24 oras?', a: `Opo, 24/7. Mag-book anumang oras sa app, para ngayon o para mamaya. May dagdag na ${v.nightFee} na night fee ang mga session na magsisimula ${v.nightWindow}, at makikita ito bago kayo mag-confirm.` },
      fast: { q: 'Gaano kabilis makakarating ang therapist?', a: 'Piliin ang “Right now” at may 15 minuto ang napili ninyong therapist para tanggapin ang booking. Kapag tinanggap na niya, ipapakita ng app ang tinatayang oras ng pagdating batay sa layo niya.' },
      noaccept: { q: 'Paano kung hindi tanggapin ng therapist?', a: 'Awtomatikong makakansela ang booking at walang sisingilin. Ipapakita ng app ang mga therapist na malapit at available ngayon, para makapili kayo ng iba — nakalagay na ang parehong treatment.' },
      cancel: { q: 'Puwede bang magkansela?', a: 'Opo. Bago ito tanggapin ng therapist, puwede ninyo itong kanselahin nang libre sa app. Pagkatapos niyang tanggapin, pindutin ang “Problem with this booking?” sa booking page para makausap ang support — sila ang puwedeng magkansela o magpalit ng oras, address o treatment para sa inyo.' },
      multi: { q: 'Puwede bang mag-book ng higit sa isang massage?', a: 'Opo. Hiwalay ang bawat booking, may sariling therapist at sariling bayad. Hanggang 3 aktibong booking ang puwede; isa lang muna ang puwede sa mga bagong customer hanggang matapos ang unang massage nila.' },
      pay: { q: 'Paano magbayad?', a: 'Dalawang paraan: online sa app pag-book (QR Ph, GCash o Maya), o cash sa therapist pagdating niya. Kung bayad na kayo online, walang cash na kailangan: pagdating ng therapist, sabihin sa kanya ang 4-digit na “Start code” sa booking page ninyo, at magsisimula na ang session. Walang dagdag na singil sa online. Makikita sa app ang buong presyo — treatment, travel fee at night fee kung mayroon — bago kayo mag-confirm.' },
      travel: { q: 'Magkano ang travel fee?', a: `Depende sa layo ng therapist sa inyo: ${v.travelLine}.` },
      night: { q: 'May night fee ba?', a: `Mayroon po. May dagdag na ${v.nightFee} ang mga session na magsisimula ${v.nightWindow}. Makikita ito sa app bago kayo mag-confirm.` },
      same: { q: 'Pare-pareho ba ang presyo ng lahat ng therapist?', a: 'Opo. May takdang presyo ang bawat treatment at tagal, at pareho ang singil ng lahat ng therapist. Ang travel fee lang ang nagbabago, depende sa layo.' },
      tips: { q: 'Kailangan bang mag-tip?', a: 'Hindi po. Hindi kailangan ang tip. Ang halagang nasa app lang ang babayaran ninyo, wala nang iba.' },
      addon: { q: 'Puwede bang magdagdag ng oras o ibang treatment habang nasa session?', a: 'Opo. Puwede kayo o ang therapist na magdagdag sa app, ayon sa presyo sa app. Idadagdag lang ito kapag tinanggap ng kabilang panig sa loob ng 5 minuto. Kayo ang pipili kung online o cash pagkatapos ng session babayaran ang dagdag. Kung online, may 5 minuto kayo para magbayad pagkatapos itong tanggapin; kapag hindi nabayaran, hindi ito idadagdag.' },
      verified: { q: 'Verified ba ang mga therapist?', a: 'Opo. Sinusuri ang ID ng bawat therapist at sinusuri ng aming team ang bawat profile bago sila makatanggap ng booking.' },
      choose: { q: 'Ako ba ang pipili ng therapist?', a: 'Opo. Kayo ang pipili ng therapist sa listahan, at siya lang ang makakatanggap ng booking ninyo. Walang ibang puwedeng kumuha nito.' },
      bring: { q: 'Ano ang dala ng therapist?', a: 'Ang kailangan para sa massage ninyo. Lugar na mahihigan lang ang kailangan ninyo.' },
      pro: { q: 'Professional massage lang ba ito?', a: 'Opo. Para sa relaxation at wellness massage ang EasyGoSpa. Wala nang iba pang iniaalok. Puwede ninyong itigil ang session at kontakin ang support anumang oras.' },
      review: { q: 'Puwede ba akong mag-iwan ng review?', a: 'Pagkatapos ng massage, isang beses bawat booking: 1 hanggang 5 star, ilang tag at maikling note. Hindi makikita ng therapist kung sinong customer ang sumulat, at unang letra lang ng pangalan ninyo ang makikita ng iba.' },
      areas: { q: 'Saang mga lugar kayo pumupunta?', a: `${v.areaList}. Bumibiyahe ang mga therapist hanggang ${v.maxKm} km. Makikita sa app kung sino ang makakarating sa inyo.` },
      condo: { q: 'Pumupunta ba kayo sa condo?', a: `Opo — sa mga condo, bahay at hotel sa buong Metro Manila, hanggang ${v.maxKm} km mula sa therapist. May mga building na humihiling na sabihan ang lobby na may darating kayong bisita.` },
      hotel: { q: 'Pumupunta ba kayo sa hotel?', a: 'Opo. Pag nag-book kayo, ilagay ang pangalan ng hotel at room number sa address notes. May mga hotel na humihiling na i-register ang bisita sa front desk.' },
      outside: { q: 'Paano kung wala ako sa mga lugar ninyo?', a: `Ikinukumpara ng app ang address ninyo sa layong kayang puntahan ng bawat therapist, hanggang ${v.maxKm} km. Kung wala pang makakarating sa inyo, sasabihin ito ng app bago kayo mag-book.` },
    }),
  },

  // ── 17 个区：地名照原样，网页标题用菲律宾人搜的说法「Home Service Massage sa …」 ──
  areaLocal: {
    makati: {
      about: "Ang Makati ang business district ng Metro Manila. Nakapaligid sa Ayala Avenue, Greenbelt at Glorietta ang mga hotel at serviced apartment; condo tower ang karamihan sa Salcedo Village, Legazpi Village at Rockwell; ang Forbes Park, Dasmariñas, Urdaneta at Bel-Air ay mga village ng bahay na may guard.",
      tips: ["Kung nasa hotel: ilagay ang pangalan ng hotel at room number sa address notes, at sabihan ang front desk na may darating kayong bisita. May sariling patakaran sa bisita ang bawat hotel.", "Kung nasa condo: karamihan ng lobby ay nagtatala ng bisita. Ilagay ang pangalan ng tower at unit number, at sabihan ang lobby o concierge na darating ang therapist.", "Kung nasa village na may guard tulad ng Forbes Park, Dasmariñas, Urdaneta, Bel-Air: sabihan ang guard na may darating na bisita at isulat kung saang gate papasok."],
      faqs: [
        { q: "Puwede bang mag-book ng masahe sa hotel sa Ayala?", a: "Opo. Ilagay ang pangalan ng hotel at room number sa address notes, at sabihan ang front desk na may darating kayong bisita." },
        { q: "Pumupunta ba kayo sa condo sa Rockwell / Salcedo?", a: "Opo. I-register ang bisita sa lobby at ilagay ang tower at unit number sa address notes." },
        { q: "Pumupunta ba kayo sa Forbes Park, Dasmariñas, Bel-Air?", a: "Opo. Sabihan ang guard ng village na may darating na bisita at isulat sa address notes kung saang gate papasok." },
      ],
    },
    'bgc-taguig': {
      about: "Ang Bonifacio Global City (BGC) ay planadong lungsod ng mga condo, opisina at mall sa paligid ng Bonifacio High Street, Uptown at Serendra. May sariling condo at villa ang McKinley Hill, at karamihan ay bahay sa ibang bahagi ng Taguig papuntang Lower Bicutan.",
      tips: ["Kung nasa condo: karamihan ng lobby ay nagtatala ng bisita. Ilagay ang pangalan ng tower at unit number, at sabihan ang lobby o concierge na darating ang therapist.", "Kung nasa hotel: ilagay ang pangalan ng hotel at room number sa address notes, at sabihan ang front desk na may darating kayong bisita. May sariling patakaran sa bisita ang bawat hotel.", "Kung nasa village na may guard tulad ng McKinley Hill: sabihan ang guard na may darating na bisita at isulat kung saang gate papasok."],
      faqs: [
        { q: "Pumupunta ba kayo sa condo sa BGC?", a: "Opo. I-register ang bisita sa lobby at ilagay ang tower at unit number sa address notes." },
        { q: "Puwede bang mag-book ng masahe sa hotel sa BGC?", a: "Opo. Ilagay ang pangalan ng hotel at room number sa address notes, at sabihan ang front desk na may darating kayong bisita." },
        { q: "Pumupunta ba kayo sa McKinley Hill / Taguig?", a: "Opo, depende kung sinong therapist ang naka-duty malapit sa inyo. I-type ang address ninyo sa app para makita kung sino ang makakarating." },
      ],
    },
    pasay: {
      about: "Umaabot ang Pasay mula sa airport hanggang Manila Bay. Nasa paligid ng Mall of Asia at ng bay ang malalaking hotel at condo, pati sa Newport City sa tapat ng NAIA Terminal 3; nasa kahabaan ng Taft Avenue, Roxas Boulevard at EDSA ang mga lumang barangay.",
      tips: ["Kung nasa hotel: ilagay ang pangalan ng hotel at room number sa address notes, at sabihan ang front desk na may darating kayong bisita. May sariling patakaran sa bisita ang bawat hotel.", "Kalalapag lang? Puwede kayong mag-book ngayon, o pumili ng oras mamaya o bukas, para pagdating sa hotel ay handa na ang masahe.", "Kung nasa condo: karamihan ng lobby ay nagtatala ng bisita. Ilagay ang pangalan ng tower at unit number, at sabihan ang lobby o concierge na darating ang therapist."],
      faqs: [
        { q: "Puwede bang mag-book ng masahe sa hotel sa Newport City?", a: "Opo. Ilagay ang pangalan ng hotel at room number sa address notes, at sabihan ang front desk na may darating kayong bisita." },
        { q: "Puwede ba akong mag-book nang hatinggabi?", a: "Opo, bukas kami 24/7. Kung may dagdag na bayad sa gabi, makikita ito sa app bago kayo mag-confirm." },
        { q: "Pumupunta ba kayo sa condo sa Mall of Asia?", a: "Opo. I-register ang bisita sa lobby at ilagay ang tower at unit number sa address notes." },
      ],
    },
    manila: {
      about: "Luma at siksikan ang Lungsod ng Maynila. Nakahanay ang mga hotel sa Roxas Boulevard sa Malate at Ermita; ang Binondo ang lumang Chinatown; puno ng student condo at dorm ang Sampaloc at ang University Belt; karamihan ay bahay sa mataong kalye ang Tondo at Santa Ana.",
      tips: ["Kung nasa hotel: ilagay ang pangalan ng hotel at room number sa address notes, at sabihan ang front desk na may darating kayong bisita. May sariling patakaran sa bisita ang bawat hotel.", "Kung nasa student condo o dorm malapit sa mga unibersidad: alamin muna ang patakaran ng building sa bisita bago mag-book.", "Kung nasa bahay sa maliit na kalye: maglagay ng landmark (simbahan, paaralan o tindahan) at kulay ng gate sa address notes para madali kayong mahanap."],
      faqs: [
        { q: "Puwede bang mag-book ng masahe sa hotel sa Roxas Boulevard?", a: "Opo. Ilagay ang pangalan ng hotel at room number sa address notes, at sabihan ang front desk na may darating kayong bisita." },
        { q: "Paano mahahanap ng therapist ang bahay ko Binondo / Tondo?", a: "Maglagay ng landmark at kulay ng gate sa address notes. Puwede ring mag-message sa inyo ang therapist sa app habang papunta." },
        { q: "Pumupunta ba kayo sa condo sa UST / University Belt?", a: "Opo. I-register ang bisita sa lobby at ilagay ang tower at unit number sa address notes." },
      ],
    },
    mandaluyong: {
      about: "Nasa pagitan ng Makati at Ortigas ang Mandaluyong. Matataas na gusali at mall ang bahaging Ortigas sa paligid ng Shaw Boulevard, SM Megamall at Shangri-La Plaza; may mas bagong condo sa Boni at Pioneer; residential ang Wack Wack at Addition Hills.",
      tips: ["Kung nasa condo: karamihan ng lobby ay nagtatala ng bisita. Ilagay ang pangalan ng tower at unit number, at sabihan ang lobby o concierge na darating ang therapist.", "Kung nasa hotel: ilagay ang pangalan ng hotel at room number sa address notes, at sabihan ang front desk na may darating kayong bisita. May sariling patakaran sa bisita ang bawat hotel.", "Kung nasa village na may guard tulad ng Wack Wack: sabihan ang guard na may darating na bisita at isulat kung saang gate papasok."],
      faqs: [
        { q: "Pumupunta ba kayo sa condo sa Shaw / Boni?", a: "Opo. I-register ang bisita sa lobby at ilagay ang tower at unit number sa address notes." },
        { q: "Puwede bang mag-book ng masahe sa hotel sa Shangri-La Plaza?", a: "Opo. Ilagay ang pangalan ng hotel at room number sa address notes, at sabihan ang front desk na may darating kayong bisita." },
        { q: "Pumupunta ba kayo sa Wack Wack / Addition Hills?", a: "Opo. Sabihan ang guard ng village na may darating na bisita at isulat sa address notes kung saang gate papasok." },
      ],
    },
    pasig: {
      about: "Sakop ng Pasig ang mga opisina at condo ng Ortigas Center, ang mga kainan sa Kapitolyo, mga bagong gusali sa C-5 at Ugong, at mga village na may guard tulad ng Valle Verde papuntang Rosario at Santolan.",
      tips: ["Kung nasa condo: karamihan ng lobby ay nagtatala ng bisita. Ilagay ang pangalan ng tower at unit number, at sabihan ang lobby o concierge na darating ang therapist.", "Kung nasa village na may guard tulad ng Valle Verde: sabihan ang guard na may darating na bisita at isulat kung saang gate papasok.", "Kung nasa bahay sa maliit na kalye: maglagay ng landmark (simbahan, paaralan o tindahan) at kulay ng gate sa address notes para madali kayong mahanap."],
      faqs: [
        { q: "Pumupunta ba kayo sa condo sa Ortigas Center?", a: "Opo. I-register ang bisita sa lobby at ilagay ang tower at unit number sa address notes." },
        { q: "Pumupunta ba kayo sa Valle Verde?", a: "Opo. Sabihan ang guard ng village na may darating na bisita at isulat sa address notes kung saang gate papasok." },
        { q: "Paano mahahanap ng therapist ang bahay ko Kapitolyo?", a: "Maglagay ng landmark at kulay ng gate sa address notes. Puwede ring mag-message sa inyo ang therapist sa app habang papunta." },
      ],
    },
    'quezon-city': {
      about: "Ang Quezon City ang pinakamalaking lungsod sa Metro Manila. Nasa paligid ng Eastwood, Vertis North at Araneta City sa Cubao ang mga condo; university town ang Diliman at Katipunan; kalye ng mga kainan ang Tomas Morato at Timog; karamihan ay bahay sa mga village tulad ng White Plains, Corinthian Gardens at Teachers Village.",
      tips: ["Kung nasa condo: karamihan ng lobby ay nagtatala ng bisita. Ilagay ang pangalan ng tower at unit number, at sabihan ang lobby o concierge na darating ang therapist.", "Kung nasa village na may guard tulad ng White Plains, Corinthian Gardens: sabihan ang guard na may darating na bisita at isulat kung saang gate papasok.", "Malaki ang Quezon City: i-type ang eksaktong address ninyo sa app para makita kung aling therapist ang malapit."],
      faqs: [
        { q: "Pumupunta ba kayo sa Quezon City?", a: "Opo, depende kung sinong therapist ang naka-duty malapit sa inyo. I-type ang address ninyo sa app para makita kung sino ang makakarating." },
        { q: "Pumupunta ba kayo sa condo sa Eastwood / Vertis North / Cubao?", a: "Opo. I-register ang bisita sa lobby at ilagay ang tower at unit number sa address notes." },
        { q: "Pumupunta ba kayo sa White Plains / Corinthian Gardens?", a: "Opo. Sabihan ang guard ng village na may darating na bisita at isulat sa address notes kung saang gate papasok." },
      ],
    },
    paranaque: {
      about: "Nasa Parañaque ang mga casino resort ng Entertainment City sa tabi ng bay, mga condo malapit sa airport at sa Sucat Road, at malalaking village ng bahay tulad ng BF Homes, Merville, Multinational Village, Moonwalk at Sun Valley.",
      tips: ["Kung nasa hotel: ilagay ang pangalan ng hotel at room number sa address notes, at sabihan ang front desk na may darating kayong bisita. May sariling patakaran sa bisita ang bawat hotel.", "Kung nasa village o subdivision: sabihan ang guard na may darating na bisita at ilagay ang phase at kalye sa address notes.", "Kung nasa condo: karamihan ng lobby ay nagtatala ng bisita. Ilagay ang pangalan ng tower at unit number, at sabihan ang lobby o concierge na darating ang therapist."],
      faqs: [
        { q: "Puwede bang mag-book ng masahe sa hotel sa Entertainment City?", a: "Opo. Ilagay ang pangalan ng hotel at room number sa address notes, at sabihan ang front desk na may darating kayong bisita." },
        { q: "Pumupunta ba kayo sa BF Homes?", a: "Opo. Sabihan ang guard ng village na may darating na bisita at isulat sa address notes kung saang gate papasok." },
        { q: "Puwede ba akong mag-book nang hatinggabi?", a: "Opo, bukas kami 24/7. Kung may dagdag na bayad sa gabi, makikita ito sa app bago kayo mag-confirm." },
      ],
    },
    'san-juan': {
      about: "Maliit at karamihan ay residential ang San Juan. Ang Greenhills ang sentro nito, kasama ang shopping center at mga condo sa paligid; madahon na village ang North Greenhills, West Crame at Little Baguio; mga lumang barangay ang paligid ng Pinaglabanan.",
      tips: ["Kung nasa condo: karamihan ng lobby ay nagtatala ng bisita. Ilagay ang pangalan ng tower at unit number, at sabihan ang lobby o concierge na darating ang therapist.", "Kung nasa village na may guard tulad ng North Greenhills, Little Baguio: sabihan ang guard na may darating na bisita at isulat kung saang gate papasok."],
      faqs: [
        { q: "Pumupunta ba kayo sa condo sa Greenhills?", a: "Opo. I-register ang bisita sa lobby at ilagay ang tower at unit number sa address notes." },
        { q: "Pumupunta ba kayo sa North Greenhills / Little Baguio?", a: "Opo. Sabihan ang guard ng village na may darating na bisita at isulat sa address notes kung saang gate papasok." },
        { q: "Pumupunta ba kayo sa San Juan?", a: "Opo, depende kung sinong therapist ang naka-duty malapit sa inyo. I-type ang address ninyo sa app para makita kung sino ang makakarating." },
      ],
    },
    pateros: {
      about: "Ang Pateros ang natitirang bayan sa Metro Manila: maliit na lugar sa tabi ng ilog sa pagitan ng Pasig at Taguig, matagal nang kilala sa pag-aalaga ng itik at sa balut. Karamihan ay bahay at subdivision sa makikitid na kalye, malapit sa BGC at C-5.",
      tips: ["Kung nasa bahay sa maliit na kalye: maglagay ng landmark (simbahan, paaralan o tindahan) at kulay ng gate sa address notes para madali kayong mahanap.", "Kung nasa village o subdivision: sabihan ang guard na may darating na bisita at ilagay ang phase at kalye sa address notes."],
      faqs: [
        { q: "Pumupunta ba kayo sa Pateros?", a: "Opo, depende kung sinong therapist ang naka-duty malapit sa inyo. I-type ang address ninyo sa app para makita kung sino ang makakarating." },
        { q: "Paano mahahanap ng therapist ang bahay ko?", a: "Maglagay ng landmark at kulay ng gate sa address notes. Puwede ring mag-message sa inyo ang therapist sa app habang papunta." },
        { q: "Pareho ba ang presyo sa Pateros?", a: "Opo. Ang pamasahe lang ang nagbabago ayon sa layo, at makikita ito sa app bago kayo mag-book." },
      ],
    },
    marikina: {
      about: "Ang Marikina ay lungsod sa tabi ng ilog sa silangan ng Quezon City, kilala sa paggawa ng sapatos at sa riverbanks park. Karamihan ay bahay sa mga village tulad ng Marikina Heights, Concepcion at Parang; nasa paligid ng San Roque at Santa Elena ang lumang bayan.",
      tips: ["Kung nasa bahay sa maliit na kalye: maglagay ng landmark (simbahan, paaralan o tindahan) at kulay ng gate sa address notes para madali kayong mahanap.", "Kung nasa village o subdivision: sabihan ang guard na may darating na bisita at ilagay ang phase at kalye sa address notes.", "Kapag malakas ang ulan, puwedeng bumagal ang biyahe; magme-message ang therapist sa app kung mahuhuli siya."],
      faqs: [
        { q: "Pumupunta ba kayo sa Marikina?", a: "Opo, depende kung sinong therapist ang naka-duty malapit sa inyo. I-type ang address ninyo sa app para makita kung sino ang makakarating." },
        { q: "Pumupunta ba kayo sa Marikina Heights / Concepcion?", a: "Opo. Sabihan ang guard ng village na may darating na bisita at isulat sa address notes kung saang gate papasok." },
        { q: "Pareho ba ang presyo sa Marikina?", a: "Opo. Ang pamasahe lang ang nagbabago ayon sa layo, at makikita ito sa app bago kayo mag-book." },
      ],
    },
    'las-pinas': {
      about: "Ang Las Piñas ay lungsod sa timog na puno ng village at subdivision: BF Resort, Almanza, Talon at Pamplona, sa kahabaan ng Alabang–Zapote Road at Daang Hari. Nasa paligid ng simbahan ng Bamboo Organ ang lumang bayan.",
      tips: ["Kung nasa village o subdivision: sabihan ang guard na may darating na bisita at ilagay ang phase at kalye sa address notes.", "Kung nasa bahay sa maliit na kalye: maglagay ng landmark (simbahan, paaralan o tindahan) at kulay ng gate sa address notes para madali kayong mahanap."],
      faqs: [
        { q: "Sakop ba ninyo ang Las Piñas?", a: "Opo, depende kung sinong therapist ang naka-duty malapit sa inyo. I-type ang address ninyo sa app para makita kung sino ang makakarating." },
        { q: "Pumupunta ba kayo sa BF Resort / Almanza?", a: "Opo. Sabihan ang guard ng village na may darating na bisita at isulat sa address notes kung saang gate papasok." },
        { q: "Pareho ba ang presyo sa Las Piñas?", a: "Opo. Ang pamasahe lang ang nagbabago ayon sa layo, at makikita ito sa app bago kayo mag-book." },
      ],
    },
    muntinlupa: {
      about: "Ang Muntinlupa ang dulong timog ng Metro Manila, mas kilala bilang Alabang. Mga village ng bahay na may guard ang Ayala Alabang at Alabang Hills; nasa Filinvest City ang mga hotel, condo at opisina; mga lumang barangay ang Cupang, Putatan at Tunasan sa mas timog.",
      tips: ["Kung nasa hotel: ilagay ang pangalan ng hotel at room number sa address notes, at sabihan ang front desk na may darating kayong bisita. May sariling patakaran sa bisita ang bawat hotel.", "Kung nasa village na may guard tulad ng Ayala Alabang: sabihan ang guard na may darating na bisita at isulat kung saang gate papasok."],
      faqs: [
        { q: "Sakop ba ninyo ang Muntinlupa?", a: "Nasa gilid ng sakop namin ang Muntinlupa. I-type muna ang address ninyo sa app; kung wala pang makakarating, sasabihin ito ng app bago kayo mag-book." },
        { q: "Puwede bang mag-book ng masahe sa hotel sa Filinvest City?", a: "Opo. Ilagay ang pangalan ng hotel at room number sa address notes, at sabihan ang front desk na may darating kayong bisita." },
        { q: "Pumupunta ba kayo sa Ayala Alabang?", a: "Opo. Sabihan ang guard ng village na may darating na bisita at isulat sa address notes kung saang gate papasok." },
      ],
    },
    caloocan: {
      about: "Nakasentro ang South Caloocan sa Monumento, kung saan nagtatagpo ang EDSA at Rizal Avenue. Karamihan ay bahay sa mataong kalye ang Grace Park, Sangandaan, Maypajo, Bagong Barrio at Balintawak. Masyado pang malayo para sa mga therapist namin ang North Caloocan, sa paligid ng Bagong Silang at Camarin.",
      tips: ["Kung nasa bahay sa maliit na kalye: maglagay ng landmark (simbahan, paaralan o tindahan) at kulay ng gate sa address notes para madali kayong mahanap."],
      faqs: [
        { q: "Sakop ba ninyo ang Caloocan?", a: "Nasa gilid ng sakop namin ang Caloocan. I-type muna ang address ninyo sa app; kung wala pang makakarating, sasabihin ito ng app bago kayo mag-book." },
        { q: "Paano mahahanap ng therapist ang bahay ko Monumento?", a: "Maglagay ng landmark at kulay ng gate sa address notes. Puwede ring mag-message sa inyo ang therapist sa app habang papunta." },
        { q: "Pareho ba ang presyo sa Caloocan?", a: "Opo. Ang pamasahe lang ang nagbabago ayon sa layo, at makikita ito sa app bago kayo mag-book." },
      ],
    },
    malabon: {
      about: "Ang Malabon ay lumang bayan ng ilog at pangisdaan sa hilaga ng Maynila, kilala sa pancit Malabon. Karamihan ay bahay sa makikitid na kalye sa paligid ng Concepcion, San Agustin, Tugatog at Potrero, at bumabaha ang ilang mabababang kalye kapag malakas ang ulan.",
      tips: ["Kung nasa bahay sa maliit na kalye: maglagay ng landmark (simbahan, paaralan o tindahan) at kulay ng gate sa address notes para madali kayong mahanap.", "Kapag malakas ang ulan, puwedeng bumagal ang biyahe; magme-message ang therapist sa app kung mahuhuli siya."],
      faqs: [
        { q: "Sakop ba ninyo ang Malabon?", a: "Nasa gilid ng sakop namin ang Malabon. I-type muna ang address ninyo sa app; kung wala pang makakarating, sasabihin ito ng app bago kayo mag-book." },
        { q: "Paano mahahanap ng therapist ang bahay ko?", a: "Maglagay ng landmark at kulay ng gate sa address notes. Puwede ring mag-message sa inyo ang therapist sa app habang papunta." },
        { q: "Pareho ba ang presyo sa Malabon?", a: "Opo. Ang pamasahe lang ang nagbabago ayon sa layo, at makikita ito sa app bago kayo mag-book." },
      ],
    },
    navotas: {
      about: "Ang Navotas ay lungsod ng fish port sa tabi ng Manila Bay, katabi ng Malabon. Karamihan ay mga bahay na magkakadikit sa paligid ng fish port, San Jose, San Roque, Tangos at Tanza.",
      tips: ["Kung nasa bahay sa maliit na kalye: maglagay ng landmark (simbahan, paaralan o tindahan) at kulay ng gate sa address notes para madali kayong mahanap."],
      faqs: [
        { q: "Sakop ba ninyo ang Navotas?", a: "Nasa gilid ng sakop namin ang Navotas. I-type muna ang address ninyo sa app; kung wala pang makakarating, sasabihin ito ng app bago kayo mag-book." },
        { q: "Paano mahahanap ng therapist ang bahay ko?", a: "Maglagay ng landmark at kulay ng gate sa address notes. Puwede ring mag-message sa inyo ang therapist sa app habang papunta." },
        { q: "Pareho ba ang presyo sa Navotas?", a: "Opo. Ang pamasahe lang ang nagbabago ayon sa layo, at makikita ito sa app bago kayo mag-book." },
      ],
    },
    valenzuela: {
      about: "Ang Valenzuela ay industriyal na lungsod sa hilaga sa kahabaan ng MacArthur Highway at NLEX. Karamihan ay bahay sa mga subdivision sa paligid ng Malinta, Karuhatan, Marulas at Dalandanan.",
      tips: ["Kung nasa village o subdivision: sabihan ang guard na may darating na bisita at ilagay ang phase at kalye sa address notes.", "Kung nasa bahay sa maliit na kalye: maglagay ng landmark (simbahan, paaralan o tindahan) at kulay ng gate sa address notes para madali kayong mahanap."],
      faqs: [
        { q: "Sakop ba ninyo ang Valenzuela?", a: "Nasa gilid ng sakop namin ang Valenzuela. I-type muna ang address ninyo sa app; kung wala pang makakarating, sasabihin ito ng app bago kayo mag-book." },
        { q: "Pumupunta ba kayo sa Malinta / Karuhatan?", a: "Opo. Sabihan ang guard ng village na may darating na bisita at isulat sa address notes kung saang gate papasok." },
        { q: "Pareho ba ang presyo sa Valenzuela?", a: "Opo. Ang pamasahe lang ang nagbabago ayon sa layo, at makikita ito sa app bago kayo mag-book." },
      ],
    },
  },
  areas: {
    makati: {
      name: 'Makati',
      short: 'Makati',
      intro: 'Mga condo at hotel sa paligid ng Ayala, Poblacion, Legazpi at Salcedo Village at sa Rockwell, pati ang mas tahimik na mga village sa labas nito.',
      keyword: 'Home Service Massage sa Makati',
    },
    'bgc-taguig': {
      name: 'BGC, Taguig',
      short: 'BGC',
      intro: 'Bonifacio Global City at McKinley Hill, ang mga condo sa paligid ng Fort, at ang iba pang bahagi ng Taguig papuntang Lower Bicutan.',
      keyword: 'Home Service Massage sa BGC, Taguig',
    },
    pasay: {
      name: 'Pasay',
      short: 'Pasay',
      intro: 'Mga hotel at condo sa tabi ng bay sa paligid ng Mall of Asia at Newport City malapit sa airport, pati ang mga lugar sa kahabaan ng Taft at EDSA.',
      keyword: 'Home Service Massage sa Pasay',
    },
    manila: {
      name: 'Manila',
      short: 'Manila',
      intro: 'Ang Lungsod ng Maynila: Malate at Ermita sa tabi ng bay, Binondo at Intramuros, Sampaloc at Santa Mesa malapit sa mga unibersidad, at ang mga distrito sa pagitan.',
      keyword: 'Home Service Massage sa Manila',
    },
    mandaluyong: {
      name: 'Mandaluyong',
      short: 'Mandaluyong',
      intro: 'Ang bahaging Ortigas sa kahabaan ng Shaw Boulevard at EDSA, ang mga condo sa paligid ng Boni at Pioneer, at ang mga kalye ng tirahan sa likod nito.',
      keyword: 'Home Service Massage sa Mandaluyong',
    },
    pasig: {
      name: 'Pasig',
      short: 'Pasig',
      intro: 'Ortigas Center at Kapitolyo, ang mga condo sa kahabaan ng C-5 at Ugong, at ang mga village papuntang Rosario at Santolan.',
      keyword: 'Home Service Massage sa Pasig',
    },
    'quezon-city': {
      name: 'Quezon City',
      short: 'Quezon City',
      intro: 'Ang pinakamalaking lungsod sa Metro Manila: Diliman at Katipunan, Cubao at Eastwood, Tomas Morato at Timog, hanggang Fairview at Novaliches.',
      keyword: 'Home Service Massage sa Quezon City',
    },
    paranaque: {
      name: 'Parañaque',
      short: 'Parañaque',
      intro: 'BF Homes at ang mga village sa kahabaan ng Sucat at Doña Soledad, Baclaran at ang mga hotel sa tabi ng bay sa Entertainment City, at ang mga condo malapit sa airport.',
      keyword: 'Home Service Massage sa Parañaque',
    },
    // 11-13 补的 9 个（卡洛奥坎只写南边）
    'san-juan': {
      name: 'San Juan',
      short: 'San Juan',
      intro: 'Greenhills at ang mga condo sa paligid ng shopping center, ang mga village ng West Crame at Little Baguio, at ang mga kalye ng tirahan sa paligid ng Pinaglabanan.',
      keyword: 'Home Service Massage sa San Juan',
    },
    pateros: {
      name: 'Pateros',
      short: 'Pateros',
      intro: 'Ang nag-iisang bayan sa Metro Manila, nasa pagitan ng Pasig at Taguig: ang lumang poblacion sa tabi ng ilog, ang mga kalye ng tirahan sa Santa Ana at Santo Rosario, at ang mga subdivision papuntang Taguig.',
      keyword: 'Home Service Massage sa Pateros',
    },
    marikina: {
      name: 'Marikina',
      short: 'Marikina',
      intro: 'Ang mga village ng Marikina Heights, Concepcion at Parang, ang lumang bayan sa paligid ng San Roque at Santa Elena sa tabi ng ilog, at ang mga condo sa kahabaan ng Marcos Highway.',
      keyword: 'Home Service Massage sa Marikina',
    },
    'las-pinas': {
      name: 'Las Piñas',
      short: 'Las Piñas',
      intro: 'BF Resort at ang mga village sa kahabaan ng Alabang–Zapote Road, Pamplona, Talon at Almanza, at ang lumang bayan sa paligid ng simbahan ng Bamboo Organ.',
      keyword: 'Home Service Massage sa Las Piñas',
    },
    muntinlupa: {
      name: 'Muntinlupa',
      short: 'Muntinlupa',
      intro: 'Alabang: ang mga village ng Ayala Alabang, ang mga condo at hotel sa Filinvest City, at ang mga lugar na mas pa-timog, tulad ng Cupang, Putatan at Tunasan.',
      keyword: 'Home Service Massage sa Muntinlupa, Alabang',
    },
    caloocan: {
      name: 'Caloocan',
      short: 'Caloocan',
      intro: 'South Caloocan sa paligid ng Monumento: Grace Park, Sangandaan at Maypajo, Bagong Barrio at Balintawak. Masyado pang malayo para sa aming mga therapist ang North Caloocan, sa paligid ng Bagong Silang at Camarin.',
      keyword: 'Home Service Massage sa Caloocan',
    },
    malabon: {
      name: 'Malabon',
      short: 'Malabon',
      intro: 'Ang lumang lungsod sa tabi ng ilog: Concepcion at San Agustin, Tugatog at Potrero, hanggang Tinajeros at Longos.',
      keyword: 'Home Service Massage sa Malabon',
    },
    navotas: {
      name: 'Navotas',
      short: 'Navotas',
      intro: 'Ang fishing port city sa tabi ng bay: Navotas East at West, San Jose at San Roque, at ang mga lugar ng Tangos at Tanza.',
      keyword: 'Home Service Massage sa Navotas',
    },
    valenzuela: {
      name: 'Valenzuela',
      short: 'Valenzuela',
      intro: 'Ang lungsod sa hilaga sa kahabaan ng MacArthur Highway at NLEX: Malinta at Karuhatan, Dalandanan at Marulas, hanggang Canumay at Lawang Bato.',
      keyword: 'Home Service Massage sa Valenzuela',
    },
  },

  // ── 4 个项目：名字照 App 英文原样（App 没有他加禄语），介绍是 App 英文介绍的他加禄语说法 ──
  // 项目名字和介绍照官网原文（11-15 老板「所有的项目 以 官网为主」），顺序照官网；足底按摩已下架
  services: {
    'deep-tissue-massage': {
      name: 'Deep Tissue Massage',
      short: 'Deep Tissue',
      description: 'Para sa matagal nang paninigas ng kalamnan: madiin at nakatutok na hagod na nakababawas ng paninigas, nagpapaluwag ng galaw, at nagpapaginhawa sa malalim na kirot.',
    },
    'hot-stone-massage': {
      name: 'Hot Stone Massage',
      short: 'Hot Stone',
      description: 'Mainit na volcanic stones at nakaka-relax na masahe para lumuwag ang naninigas na kalamnan, gumanda ang daloy ng dugo, mabawasan ang stress, at maging lubos na kalmado.',
    },
    'aromatherapy-massage': {
      name: 'Relaxing Premium Aromatherapy Body Massage',
      short: 'Aromatherapy',
      description: 'Napakalumanay na masahe gamit ang natural na essential oils mula sa halaman. Sabay ang malumanay na hagod at nakaka-relax na amoy para kumalma ang isip, mabawasan ang pagkabalisa, maalagaan ang balat, at lubos na makapagpahinga.',
    },
    'shiatsu-massage': {
      name: 'Shiatsu Massage (without Oil)',
      short: 'Shiatsu',
      description: 'Tradisyonal na Japanese dry massage (walang langis) gamit ang nakatutok na diin ng daliri at palad. Tinatanggal nito ang matitigas na buhol ng kalamnan. Para sa gusto ng malakas at malalim na diin nang walang dulas ng langis.',
    },
    'swedish-massage': {
      name: 'Swedish Massage',
      short: 'Swedish',
      description: 'Malumanay at nakaka-relax na full body massage gamit ang massage oil at makinis na hagod. Nakatutulong sa daloy ng dugo, nawawala ang stress ng araw-araw, at lumuluwag ang bahagyang paninigas ng kalamnan. Bagay sa gustong mag-relax at sa mga unang beses magpamasahe.',
    },
    'thai-dry-massage': {
      name: 'Thai Body Massage',
      short: 'Thai',
      description: 'Tinatawag na "lazy yoga," ito ay masaheng walang langis na pinagsasama ang malalim na diin at pag-unat ng buong katawan. Nakababawas ng paninigas ng kasukasuan, nagpapalambot ng katawan, at nagbabalik ng sigla.',
    },
  },
  serviceCopy: {
    'swedish-massage': {
      label: 'Mag-relax',
      tagline: 'Banayad at tuloy-tuloy na hagod, magaan hanggang katamtamang diin, para unti-unting marelaks ang buong katawan.',
      feel: 'Ang klasikong full body massage. Hinahagod ng therapist ang buong katawan nang mabagal at pantay, para dahan-dahan kayong ma-relax sa halip na diinan nang husto.',
      goodFor: ['Pampahinga pagkatapos ng mahabang linggo', 'Unang massage ninyo sa bahay', 'Hirap makapagpahinga bago matulog', 'Pagod ang buong katawan, pero walang partikular na masakit'],
      prepare: COMMON_PREPARE,
    },
    'deep-tissue-massage': {
      label: 'Paluwagin ang naninigas na muscle',
      tagline: 'Mabagal at madiing pressure sa mga naninigas na bahagi.',
      feel: 'Full body massage na mas madiin ang kamay. Mas matagal na tinututukan ng therapist ang mga bahaging may buhol o “lamig” — kadalasan ang balikat, leeg at ibabang likod — at mas malalim ang diin doon. Sabihin kung gaano kadiin ang gusto ninyo; dapat ramdam ang diin, pero hindi masakit.',
      goodFor: ['Naninigas na balikat at leeg dahil sa desk work', 'Masakit na likod pagkatapos ng mahabang biyahe o flight', 'Muscle na naninigas pa rin pagkatapos mag-workout', 'Kapag parang masyadong magaan ang Swedish'],
      prepare: COMMON_PREPARE,
    },
    'thai-dry-massage': {
      label: 'Stretching, walang langis',
      tagline: 'Walang langis. Pagdiin at stretching, nakasuot ng maluwag na damit.',
      feel: 'Ginagawa ito nang nakadamit, walang langis. Dinidiinan ng therapist ang kahabaan ng katawan at dahan-dahan kayong ini-stretch, kaya mas maluwag at mas magaan ang pakiramdam ninyo pagkatapos.',
      goodFor: ['Naninigas ang buong katawan', 'Kapag mas gusto ninyong manatiling nakadamit', 'Walang oras maligo pagkatapos', 'Matagal na pag-upo sa desk at naninigas na balakang'],
      prepare: ['Magsuot ng maluwag at komportableng damit na madaling galawan.', ...COMMON_PREPARE],
    },
    'hot-stone-massage': {
      label: 'Mainit at maginhawa',
      tagline: 'Mainit na bato at mabagal na hagod para sa naninigas na kalamnan.',
      feel: 'Full body massage na may mainit at makinis na bato. Pinalalambot ng init ang naninigas na kalamnan, kaya ramdam ang lalim kahit hindi madiin.',
      goodFor: ['Naninigas na likod at balikat', 'Nanlalamig sa aircon buong araw', 'Isang tahimik at nakaka-relax na gabi', 'Malalim na ginhawa nang hindi kailangan ng madiing hagod'],
      prepare: COMMON_PREPARE,
    },
    'aromatherapy-massage': {
      label: 'Pakalmahin ang isip',
      tagline: 'Natural na essential oil at napakalumanay na hagod.',
      feel: 'Mabagal at napakalumanay na full body massage na may essential oil mula sa halaman. Nakakatulong ang magaan na hagod at nakaka-relax na amoy para makapagpahinga at makatulog nang mas mahimbing.',
      goodFor: ['Stress at maraming iniisip', 'Hirap makatulog', 'Gusto ng pinakamalumanay na masahe', 'Pahinga pagkatapos bumiyahe'],
      prepare: COMMON_PREPARE,
    },
    'shiatsu-massage': {
      label: 'Madiin, walang langis',
      tagline: 'Japanese na pagdiin gamit ang daliri at palad, walang langis.',
      feel: 'Tradisyonal na Japanese massage na ginagawa nang nakadamit. Dinidiinan ng therapist ang katawan gamit ang daliri at palad para mawala ang matitigas na buhol, nang walang langis.',
      goodFor: ['Matigas na buhol sa leeg at likod', 'Gusto ng madiing hagod', 'Ayaw ng langis', 'Paninigas dahil sa pag-upo sa trabaho'],
      prepare: ['Magsuot ng maluwag at komportableng damit.', ...COMMON_PREPARE],
    },
  },
  serviceCopyFallback: {
    label: '',
    tagline: 'Professional massage, sa inyong lugar.',
    feel: 'Dala ng therapist ang kailangan at sinusunod niya ang bilis na gusto ninyo.',
    goodFor: ['Pag-relax sa bahay', 'Pagpapagaan ng araw-araw na tensyon'],
    prepare: COMMON_PREPARE,
  },

  // ── 技师页 ──
  therapists: {
    footerLink: 'Ang aming mga therapist',
    indexMetaTitle: 'Mga Home Service Massage Therapist sa Metro Manila',
    indexMetaDesc: (n) =>
      `${n} verified na massage therapist sa Metro Manila na pumupunta sa inyong condo, bahay o hotel. Tingnan ang mga litrato, treatment at review, saka mag-book sa EasyGoSpa app.`,
    crumb: 'Mga therapist',
    indexEyebrow: 'Mga therapist · Metro Manila',
    indexTitle: 'Mga verified na massage *therapist*',
    indexLead: 'Pumasa ang bawat therapist dito sa aming ID check at profile review. Pumili ng isa sa EasyGoSpa app at siya lang ang makakatanggap ng booking ninyo.',
    areaTitle: (name) => `Mga therapist na makakapunta sa *${name}*`,
    areaText: 'Mga verified na therapist na abot ng travel range ang lugar na ito. Sinusuri ng app ang eksaktong address ninyo bago kayo mag-book.',
    seeAll: 'Tingnan ang lahat ng therapist',
    isNew: 'Bago',
    reviewCount: (n) => (n === 1 ? '1 review' : `${n} review`),
    doneLabel: 'natapos na booking',
    levels: { gold: 'Gold', silver: 'Silver' },
    rangeLabel: 'travel range',
    joinedLabel: 'sumali sa EasyGoSpa',
    photoAlt: (name) => `${name}, massage therapist ng EasyGoSpa`,
    profileMetaTitle: (name, place) => `${name} – Home Service Massage Therapist${place ? `, ${place}` : ''}`,
    profileMetaDesc: (name, treatments, from) =>
      `Si ${name} ay verified na massage therapist ng EasyGoSpa na nag-aalok ng ${treatments} sa inyong condo, bahay o hotel sa Metro Manila.${from ? ` Mula ${from}.` : ''} Mag-book sa app, online o cash ang bayad pagdating.`,
    profileEyebrow: 'Verified therapist · Metro Manila',
    verified: 'Sinuri ang ID · Sinuri ng aming team ang profile',
    aboutTitle: (name) => `Tungkol kay ${name}`,
    treatmentsTitle: 'Mga treatment at presyo',
    treatmentsText: 'Kapareho ng presyo ng lahat ng EasyGoSpa therapist. Makikita sa app ang kabuuang presyo bago kayo mag-confirm.',
    bookTitle: (name) => `I-book si ${name}`,
    bookSteps: (name) => [
      { title: 'Buksan ang EasyGoSpa', text: `Hanapin si ${name} sa listahan ng mga therapist na malapit sa inyo.` },
      { title: 'Pumili ng treatment at oras', text: 'Mag-book para ngayon mismo, o para sa oras ngayong araw o bukas. Makikita muna ang buong presyo.' },
      { title: 'Online o cash ang bayad', text: `Si ${name} lang ang makakatanggap ng booking ninyo. Magbayad online pag-book, o ng cash pagdating niya.` },
    ],
    reviewsTitle: 'Mga review ng customer',
    noReviews: 'Wala pang review. Lalabas dito ang mga review pagkatapos ng unang session.',
    tags: { skilled: 'Mahusay ang technique', on_time: 'Dumating sa oras', pressure_right: 'Tamang-tama ang diin', relaxing: 'Sobrang nakaka-relax', friendly: 'Magiliw', clean: 'Malinis at maayos', book_again: 'Magbu-book ulit' },
    others: 'Iba pang therapist',
    ldJob: 'Massage therapist',
  },

  // ── 首页 ──
  home: {
    metaTitle: 'Home Service Massage sa Metro Manila | EasyGoSpa App',
    metaDesc: 'Pupunta ang verified na massage therapist sa inyong condo, bahay o hotel sa Metro Manila, 24/7. Tingnan ang presyo, saka mag-book sa EasyGoSpa app at magbayad online o ng cash pagdating ng therapist.',
    ogDesc: 'Pupunta ang verified therapist sa inyong condo, bahay o hotel, 24/7. Mag-book sa app, online o cash ang bayad pagdating.',
    factsAria: 'Bakit EasyGoSpa',
    facts: (v) => [
      { big: `Mula ${v.cheapest}`, small: `${v.minutes}-minutong massage` },
      { big: 'Online o cash', small: 'QR Ph, GCash, Maya o cash pagdating' },
      { big: 'Bukas 24/7', small: 'mag-book ngayon o pumili ng oras' },
      { big: `Hanggang ${v.maxKm} km`, small: 'mga therapist na malapit sa inyo' },
    ],
    needTitle: 'Ano ang kailangan ng katawan ninyo ngayon?',
    needText: 'Kapareho ng presyo sa EasyGoSpa app.',
    statement: 'Sa labas lang ang traffic.',
    statementText: 'Pupunta ang therapist sa inyong condo, bahay o hotel.',
    scenesTitle: 'Para sa mga araw na ganito',
    scenes: [
      { title: 'Pagkatapos ng mahabang linggo', text: 'Isang linggong lakad nang lakad — ngalay na ang mga binti ninyo. Umupo lang at magpahinga; ang massage na ang pupunta sa inyo.' },
      { title: 'Kapag hindi kayo makaalis', text: 'Tulog na ang mga bata, o gusto lang ninyong manatili sa bahay.' },
      { title: 'Naka-check in sa hotel', text: 'Mag-book ng massage sa hotel pagkatapos ng flight o ng buong araw na meeting.' },
    ],
    compareTitle: 'Hindi ang *karaniwang* pagpunta sa spa',
    compareSpa: 'Pagpunta sa spa',
    compareUs: 'EasyGoSpa',
    compare: [
      { row: 'Pagpunta', spa: 'Traffic at parking', us: 'Ang therapist ang pupunta sa inyo' },
      { row: 'Saan', spa: 'Sa spa mismo', us: 'Sa inyong condo, bahay o hotel' },
      { row: 'Pagkatapos ng massage', spa: 'Biyahe pa pauwi', us: 'Nasa bahay na kayo' },
      { row: 'Pagbabayad', spa: 'Sa counter', us: 'Online sa app, o cash pagdating' },
    ],
    firstTitle: 'Ang unang booking ninyo',
    first: [
      { title: 'Mag-book sa app', text: 'Piliin ang therapist, treatment at oras. Makikita muna ang buong presyo.' },
      { title: 'Sabihan ang lobby', text: 'May mga building na humihiling na sabihan ang lobby na may darating kayong bisita.' },
      { title: 'Darating ang therapist', text: 'Dala niya ang kailangan para sa massage ninyo.' },
      { title: 'Online o cash', text: 'Magbayad online pag-book, o bayaran ang therapist pagdating niya.' },
    ],
    proTitle: 'Professional massage lang',
    proText: 'Para sa relaxation at wellness massage ang EasyGoSpa. Wala nang iba pang iniaalok.',
    /** 各块标题上面的小胶囊（11-15 照 easygospa.com 的模版加的） */
    pills: {
      massage: 'Mga masahe',
      stats: 'Metro Manila · 24/7',
      needs: 'Hanapin ang masahe mo',
      places: 'Sa lugar ninyo',
      compare: 'Bahay o spa',
      cost: 'Malinaw na presyo',
      first: 'Unang beses?',
      standard: 'Professional home massage',
    },
    /** 「身体需要什么」卡片下面那行 */
    more: 'Tingnan ang masaheng ito',
    /** 手机上每块标题右边那个「全部 ›」 */
    all: 'Tingnan lahat',
  },

  // ── 地区总页 ──
  areasIndex: {
    metaTitle: 'Home Service Massage sa Metro Manila – 17 Lugar',
    metaDesc: (areaList, cheapest) => `Home service massage sa ${areaList}, 24/7. Mula ${cheapest}, online o cash ang bayad pagdating. Mag-book sa EasyGoSpa app.`,
    crumb: 'Mga lugar',
    facts: (v) => [
      { big: `Mula ${v.cheapest}`, small: `${v.minutes}-minutong massage` },
      { big: `${v.count} lugar`, small: 'sa buong Metro Manila' },
      { big: 'Online o cash', small: 'QR Ph, GCash, Maya o cash pagdating' },
      { big: 'Bukas 24/7', small: 'mag-book ngayon o pumili ng oras' },
    ],
    ldListName: 'Mga lugar ng home service massage sa Metro Manila',
    eyebrow: 'Mga lugar · Metro Manila',
    title: 'Home service massage sa buong *Metro Manila*',
    lead: '17 lungsod at bayan, iisang app. Piliin ang inyong lugar para makita kung magkano, paano ang pagbisita, at kung aling mga lugar ang naaabot ng mga therapist.',
    pick: 'Piliin ang inyong lugar',
    faqTitle: 'Mga tanong tungkol sa mga lugar na pinupuntahan namin',
  },

  // ── 各区页（17 个区同一套） ──
  area: {
    metaTitle: (name, keyword) => keyword || `Home Service Massage sa ${name}`,
    metaDesc: (name, cheapest) =>
      `Home service massage sa ${name} mula ${cheapest}, 24/7. Pupunta ang verified therapist sa inyong condo, bahay o hotel; online o cash ang bayad pagdating. Mag-book sa EasyGoSpa app.`,
    facts: (v) => [
      { big: `Mula ${v.cheapest}`, small: `${v.minutes}-minutong massage` },
      { big: `${v.firstFee} travel fee`, small: `sa loob ng ${v.firstKm} km, hanggang ${v.lastFee} sa loob ng ${v.maxKm} km` },
      { big: 'Online o cash', small: 'QR Ph, GCash, Maya o cash pagdating' },
      { big: 'Bukas 24/7', small: 'mag-book ngayon, o pumili ng oras ngayong araw o bukas' },
    ],
    homes: { 'condo-hotel': 'condo o kuwarto sa hotel', 'condo-house': 'condo o bahay', 'house-condo': 'bahay o condo' },
    stepBook: (short) => ({ title: 'Mag-book sa app', text: `Pumili ng therapist na makakarating sa address ninyo sa ${short}, ng treatment at ng oras. Makikita muna ang buong presyo.` }),
    stepHouse: { title: 'Para madali kayong mahanap', text: 'Ilagay sa address notes ang gate, kalye o landmark. Ang therapist lang ang makakakita nito.' },
    stepLobby: { title: 'Sabihan ang lobby o front desk', text: 'May mga building na humihiling na sabihan ang lobby na may darating kayong bisita. Ilagay ang room o unit number sa address notes.' },
    stepArrive: { title: 'Darating ang therapist', text: 'Dala niya ang kailangan para sa massage ninyo. Lugar na mahihigan lang ang kailangan ninyo.' },
    stepPay: { title: 'Online o cash', text: 'Bayaran ang halagang nasa app — online pag-book, o cash pagdating ng therapist. Hindi kailangan ang tip.' },
    coverQ: (name) => `Sakop ba ninyo ang buong ${name}?`,
    coverA: (maxKm) =>
      `Ang bawat therapist ang nagtatakda kung gaano kalayo siya bibiyahe, hanggang ${maxKm} km mula sa pinanggagalingan niya, kaya depende ito sa kung sino ang naka-duty malapit sa inyo. I-type ang address ninyo sa app at makikita ninyo kung sino mismo ang makakarating.`,
    ldNameSuffix: (name) => ` sa ${name}`,
    eyebrow: (name) => `Home service massage · ${name}`,
    title: (name) => `Home service massage sa *${name}*`,
    lead: (intro, homes) => `${intro} Pupunta ang verified therapist sa inyong ${homes}. Makikita ang buong presyo sa app; magbayad online pag-book o ng cash pagdating niya.`,
    whereTitle: (name) => `Saan sa *${name}*`,
    whereText: (maxKm) => `Bumibiyahe ang mga therapist hanggang ${maxKm} km mula sa pinanggagalingan nila. Sinusuri ng app ang eksaktong address ninyo at ipinapakita kung sino ang makakarating.`,
    edgeText: (maxKm) => `Nasa gilid na ng sakop namin ang lugar na ito: hanggang ${maxKm} km mula sa pinanggagalingan ang biyahe ng bawat therapist. I-type muna ang address ninyo sa app; kung wala pang makakarating sa inyo, sasabihin ito ng app bago kayo mag-book.`,
    placesNote: (name) => `Mga lugar at distrito sa ${name}, ayon sa OpenStreetMap:`,
    nearby: 'Malapit din',
    pricesTitle: (short) => `Presyo sa ${short}`,
    pricesText: 'Pareho sa buong Metro Manila, at pareho sa app. Full body massage ang Swedish at Deep Tissue. Ang travel fee lang ang nagbabago, depende sa layo.',
    firstTitle: (short) => `Ang unang booking ninyo sa ${short}`,
    faqTitle: (short) => `Mga tanong tungkol sa ${short}`,
    otherAreas: 'Iba pang lugar',
    getTitle: (short) => `I-download ang EasyGoSpa sa ${short}`,
    localTitle: (name) => `Sa paligid ng *${name}*`,
    spotsText: (name) => `Mga hotel, condo at landmark sa ${name}, ayon sa OpenStreetMap. Bawat hotel at gusali ay may sariling patakaran sa bisita.`,
    hotelsLabel: 'Mga hotel',
    homesLabel: 'Mga condo at tirahan',
    placesLabel: 'Mga mall at landmark',
    tipsTitle: (short) => `Bago dumating ang therapist sa ${short}`,
    distTitle: (short) => `Gaano kalayo mula sa ${short}`,
    distNote: 'Tuwid na layo sa pagitan ng gitna ng bawat lugar.',
    km: (km) => `${km} km`,
    pricesLine: (cheapest, minutes) => `Ang ${minutes}-minutong masahe ay mula ${cheapest}, pareho ang presyo sa buong Metro Manila. Ang pamasahe lang ang nagbabago ayon sa layo.`,
    pricesLink: 'Tingnan ang lahat ng presyo',
    servicesLink: 'Tingnan ang lahat ng masahe',
  },

  // ── 项目总页 ──
  massage: {
    metaTitle: 'Mga Home Service Massage at Presyo – Metro Manila',
    metaDesc: (shortNames, cheapest) =>
      `${shortNames.join(', ')} massage, home service sa buong Metro Manila mula ${cheapest}, 24/7. Pareho ang presyo ng lahat ng therapist; online o cash ang bayad pagdating.`,
    crumb: 'Massage',
    facts: (v) => [
      { big: `${v.count} massage`, small: 'lahat home service' },
      { big: `Mula ${v.cheapest}`, small: `${v.minutes}-minutong massage` },
      { big: 'Parehong presyo', small: 'sa lahat ng therapist' },
      { big: 'Bukas 24/7', small: 'mag-book ngayon o pumili ng oras' },
    ],
    eyebrow: 'Mga treatment · Metro Manila',
    title: 'Lahat ng massage, *iisang price list*',
    lead: 'Deep tissue, hot stone, aromatherapy, shiatsu, Swedish at Thai, lahat home service. Pareho ang presyo ng lahat ng therapist, at makikita ang kabuuang presyo bago kayo mag-confirm.',
    needTitle: 'Ano ang kailangan ng katawan ninyo ngayon?',
    needText: 'Pumili ng kailangan, at makikita ang massage at ang presyo nito. Full body massage ang Swedish at Deep Tissue.',
    priceTitle: 'Price list',
    priceText: 'Bawat treatment at tagal, pareho sa app.',
    costText: 'Presyo ng massage at travel fee, at may night fee pagkalipas ng hatinggabi.',
  },

  // ── 各项目页 ──
  service: {
    metaTitle: (id, name, price, minutes) =>
      id === 'thai-dry-massage' ? `Thai Massage Home Service (Dry, Walang Langis) ${price} / ${minutes} minuto`
      : name.length > 32 ? `${name} ${price} / ${minutes} minuto – Home Service Metro Manila`
      : `${name} Home Service ${price} / ${minutes} minuto – Metro Manila`,
    metaDesc: (tagline, price, minutes) =>
      `${tagline} Mula ${price} para sa ${minutes} minuto, 24/7. Pupunta ang verified therapist sa inyong condo, bahay o hotel; online o cash ang bayad pagdating.`,
    crumb: 'Massage',
    factSmall: (minutes) => `${minutes} minuto`,
    steps: (short) => [
      { title: 'Pumili ng therapist', text: `Buksan ang app, pumili ng therapist na malapit sa inyo na nag-aalok ng ${short}, at ng tagal.` },
      { title: 'Ngayon o mamaya', text: 'Mag-book para ngayon mismo, o pumili ng oras ngayong araw o bukas, hindi bababa sa 1 oras mula ngayon.' },
      { title: 'Darating ang therapist', text: 'Dala niya ang kailangan. Sabihin kung gaano kadiin ang gusto ninyo.' },
      { title: 'Online o cash', text: 'Bayaran ang halagang nasa app — online pag-book, o cash pagdating niya.' },
    ],
    eyebrow: 'Home service massage · Metro Manila',
    title: (name) => `${name}, *home service*`,
    lead: (tagline, threeAreas) => `${tagline} Pupunta ang verified therapist sa inyong condo, bahay o hotel sa ${threeAreas} at sa iba pang bahagi ng Metro Manila.`,
    feelTitle: 'Ano ang pakiramdam',
    goodFor: 'Bagay para sa',
    prepare: 'Ano ang ihahanda',
    costTitle: (short) => `Magkano ang ${short}?`,
    costText: 'Presyo ng massage at travel fee, at may night fee pagkalipas ng hatinggabi. Ganito rin ang kabuuang makikita sa app bago kayo mag-confirm.',
    allTitle: 'Lahat ng treatment',
    allText: 'Pareho ang presyo ng lahat ng therapist, saanman sa Metro Manila.',
    others: 'Iba pang massage',
    bookingTitle: (short) => `Pag-book ng ${short} sa bahay`,
    areasChips: (name) => `${name} sa bahay sa`,
  },

  // ── 价格页 ──
  prices: {
    metaTitle: 'Magkano ang Home Service Massage? Price List – Metro Manila',
    metaDesc: (v) =>
      `Massage mula ${v.cheapest} para sa 60 minuto. Travel fee ${v.firstFee} hanggang ${v.lastFee} depende sa layo, night fee ${v.nightFee} mula ${v.nightFrom}. Pareho ang presyo ng lahat ng therapist. Online o cash ang bayad pagdating.`,
    crumb: 'Presyo',
    fees: (v) => [
      { title: 'Travel fee', text: `Depende sa layo ng therapist sa inyo: ${v.travelLine}. Lampas ${v.maxKm} km, wala nang therapist na itutugma sa inyo ang app.` },
      { title: 'Night fee', text: `May dagdag na ${v.nightFee} ang mga session na magsisimula ${v.nightWindow}. Kung para sa mamaya ang booking, ang oras ng simula na pinili ninyo ang susundin.` },
      { title: 'Hindi kailangan ang tip', text: 'Ang halagang nasa app ang babayaran ninyo — online pag-book, o cash pagdating ng therapist. Walang idinadagdag pagkatapos.' },
      { title: 'Pagdagdag habang nasa session', text: 'Puwede kayo o ang therapist na magdagdag ng oras o ibang treatment sa app, ayon sa presyo sa app. Idadagdag lang ito kapag tinanggap ng kabilang panig. Babayaran ang dagdag online, o cash pagkatapos ng session.' },
    ],
    eyebrow: 'Presyo · Metro Manila',
    title: '*Presyo* ng home service massage',
    lead: 'Galing mismo sa EasyGoSpa app ang bawat presyo sa page na ito, at pareho ito sa lahat ng therapist. Ang kabuuang makikita ninyo sa app ang babayaran ninyo — online pag-book, o cash pagdating ng therapist. Walang dagdag na singil sa online.',
    massageTitle: 'Presyo ng massage',
    massageText: 'Bawat treatment at tagal. Pumili ng mas mahabang session sa app kung gusto ninyo ng mas maraming oras sa isang bahagi ng katawan.',
    feesTitle: 'Ano ang idinadagdag, at ano ang hindi',
    totalTitle: 'Kuwentahin ang kabuuan',
    totalText: 'Piliin ang massage, ang layo ng therapist at ang oras.',
    faqTitle: 'Mga tanong tungkol sa bayad',
  },

  // ── 酒店页 ──
  hotel: {
    metaTitle: 'Hotel Massage sa Makati, BGC, Pasay at Manila – 24/7',
    metaDesc: (v) =>
      `Pupunta ang verified therapist sa inyong hotel room sa Makati, BGC, Pasay o Manila, 24/7. Mula ${v.cheapest}, night fee ${v.nightFee} mula ${v.nightFrom}. Mag-book sa EasyGoSpa app, online o cash ang bayad pagdating.`,
    crumb: 'Hotel massage',
    areas: {
      makati: 'Mga business hotel at serviced apartment sa paligid ng Ayala at Makati Avenue.',
      'bgc-taguig': 'Mga mas bagong hotel sa Bonifacio Global City at McKinley.',
      pasay: 'Mga hotel sa tabi ng bay sa Mall of Asia at sa Newport City malapit sa airport.',
      manila: 'Malate at Ermita sa kahabaan ng Roxas Boulevard, at ang mga matagal nang hotel sa downtown.',
      paranaque: 'Ang mga resort hotel sa Entertainment City at ang mga hotel malapit sa airport.',
    },
    facts: (v) => [
      { big: `Mula ${v.cheapest}`, small: `${v.minutes}-minutong massage` },
      { big: 'Online o cash', small: 'QR Ph, GCash, Maya o cash pagdating' },
      { big: 'Bukas 24/7', small: 'pagkatapos ng flight o mahabang araw' },
      { big: `Hanggang ${v.maxKm} km`, small: 'mga therapist na malapit sa hotel ninyo' },
    ],
    steps: [
      { title: 'Mag-book sa app', text: 'Pumili ng therapist at treatment. Ilagay ang pangalan ng hotel at room number sa address notes; ang therapist lang ang makakakita nito.' },
      { title: 'Sabihan ang front desk', text: 'May mga hotel na humihiling na i-register ang bisita. Pasabihan na lang ang reception para hindi na maghintay ang therapist.' },
      { title: 'Darating ang therapist', text: 'Dala niya ang kailangan para sa massage ninyo. Sapat na ang kama sa kuwarto.' },
      { title: 'Online o cash', text: 'Bayaran ang halagang nasa app — online pag-book, o cash pagdating niya. Hindi kailangan ang tip.' },
    ],
    ldNameSuffix: ' sa inyong hotel room',
    eyebrow: 'Mga hotel at serviced apartment · Metro Manila',
    title: 'Hotel massage sa Makati, BGC, Pasay at Manila, *sa inyong hotel room*',
    lead: 'Naka-check in kayo sa Makati, BGC, Pasay o sa may Manila Bay? Pupunta ang verified therapist sa inyong hotel room. Makikita ang buong presyo sa app; magbayad online pag-book o ng cash pagdating niya.',
    howTitle: 'Paano ito sa hotel',
    areasTitle: 'Mga hotel area na pinupuntahan namin',
    areasText: (maxKm) => `Bumibiyahe ang mga therapist hanggang ${maxKm} km. Makikita sa app kung sino ang makakarating sa hotel ninyo.`,
    lateTitle: 'Late na ba ang dating ninyo?',
    lateText: (nightWindow, nightFee) => `Bukas 24/7. May dagdag na ${nightFee} na night fee ang mga session na magsisimula ${nightWindow}, at makikita ito bago kayo mag-confirm.`,
    faqTitle: 'Mga tanong ng mga hotel guest',
    getTitle: 'I-download ang EasyGoSpa bago pa kayo mag-landing',
  },

  // ── 问答总页 ──
  faqPage: {
    metaTitle: 'FAQ ng Home Service Massage – Booking, Presyo, Therapist',
    metaDesc: 'Paano mag-book, magkano, paano magbayad, sino ang mga therapist at saan sila pumupunta. Lahat ng dapat malaman bago ang unang EasyGoSpa massage ninyo sa bahay sa Metro Manila.',
    crumb: 'Mga tanong',
    eyebrow: 'Mga tanong · EasyGoSpa',
    title: 'Home service massage: lahat ng dapat malaman bago *mag-book*',
    lead: 'Maiikling sagot, kapareho ng mga patakaran sa app. Kung wala rito ang tanong ninyo, isang pindot lang ang support sa loob ng app kapag may booking na kayo.',
  },

  // ── 关于我们 ──
  about: {
    metaTitle: 'Tungkol sa EasyGoSpa – Home Service Massage App sa Metro Manila',
    metaDesc: (company) =>
      `Ang EasyGoSpa ay home service massage app para sa Metro Manila, pinapatakbo ng ${company}, rehistrado sa SEC. Verified na therapist, iisang price list, online o cash ang bayad pagdating.`,
    crumb: 'Tungkol sa amin',
    ldName: 'Tungkol sa EasyGoSpa',
    facts: (reg) => [
      { big: 'Rehistrado sa SEC', small: `Reg. No. ${reg}` },
      { big: 'Iisang price list', small: 'pareho sa lahat ng therapist' },
      { big: 'Online o cash', small: 'QR Ph, GCash, Maya o cash pagdating' },
      { big: '10 AM–11 PM', small: 'Support sa WhatsApp, telepono o email' },
    ],
    steps: [
      { title: 'Mag-sign up sa app', text: 'Nagre-register ang mga therapist sa parehong EasyGoSpa app na ginagamit ninyo sa pag-book.' },
      { title: 'Mano-manong sinusuri ang ID', text: 'Valid na Philippine ID, harap at likod, at isang selfie. Mano-manong sinusuri ng aming team ang bawat isa.' },
      { title: 'Isang totoong litrato', text: 'Nag-a-upload ang bawat therapist ng isang malinaw na litrato nila. Ginagawa namin itong profile photo nila sa EasyGoSpa style, para makita ninyo kung sino ang darating.' },
      { title: 'Aprubado muna, saka puwedeng i-book', text: 'Ang mga aprubadong therapist lang na may profile photo ang puwedeng mag-online at tumanggap ng booking.' },
    ],
    promises: [
      { title: 'Kayo ang pipili kung sino ang darating', text: 'Ang therapist lang na pinili ninyo ang makakatanggap ng booking ninyo.' },
      { title: 'Presyo muna bago mag-confirm', text: 'Makikita muna ang treatment, travel fee at night fee.' },
      { title: 'Online o cash', text: 'QR Ph, GCash, Maya o cash pagdating. Kayo ang pipili sa bawat booking.' },
      { title: 'Mga review na mapagkakatiwalaan', text: 'Isang review bawat booking, at hindi makikita ng therapist kung sino ang sumulat.' },
    ],
    details: {
      company: 'Kumpanya',
      reg: 'SEC Reg. No.',
      office: 'Rehistradong opisina',
      phone: 'Telepono at WhatsApp',
      whatsapp: 'Mag-chat sa WhatsApp',
      email: 'Email',
      hours: 'Oras ng support',
      hoursValue: '10 AM–11 PM, araw-araw',
      follow: 'I-follow kami',
    },
    eyebrow: 'Tungkol sa EasyGoSpa · Metro Manila',
    title: 'Tungkol sa *EasyGoSpa*',
    lead: 'Ang EasyGoSpa ay home service massage app para sa Metro Manila. Pumipili kayo ng verified therapist sa app, nakikita muna ang buong presyo, at nagbabayad online pag-book o ng cash pagdating niya sa inyong condo, bahay o hotel.',
    whatTitle: 'Ano ang ginagawa namin',
    nameList: (names) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} at ${names[names.length - 1]}` : names[0]),
    minuteList: (minutes) => (minutes.length > 1 ? `${minutes.slice(0, -1).join(', ')} o ${minutes[minutes.length - 1]} minuto` : `${minutes[0]} minuto`),
    what1: (names, minutes) => `Nagpapadala ang EasyGoSpa ng massage therapist sa inyo. Mag-book sa app para ngayon mismo, o para sa oras ngayong araw o bukas. Pumili sa ${names}, sa tagal na ${minutes}.`,
    what2: 'May takdang presyo ang bawat treatment at tagal, at pareho ito sa lahat ng therapist. Ang travel fee lang ang nagbabago, depende sa layo. Makikita sa app ang kabuuang presyo bago kayo mag-confirm. Iyon ang babayaran ninyo, online man o cash, at hindi kailangan ang tip.',
    what3: 'Para sa relaxation at wellness massage ang EasyGoSpa. Wala nang iba pang iniaalok.',
    seeLinks: ['Tingnan ang mga treatment', ' o ', 'ang buong price list', '.'],
    whereTitle: 'Saan kami pumupunta',
    whereText: (maxKm) => `Bumibiyahe ang bawat therapist hanggang ${maxKm} km mula sa pinanggagalingan niya. Sinusuri ng app ang eksaktong address ninyo at ipinapakita kung sino ang makakarating.`,
    joinTitle: 'Paano sumasali ang mga therapist',
    joinText: 'Dumadaan ang bawat therapist sa parehong mga hakbang bago ninyo sila ma-book.',
    promisesTitle: 'Ano ang maaasahan ninyo',
    detailsTitle: 'Detalye ng kumpanya',
    more: 'Iba pa',
    questions: 'Mga tanong',
    terms: 'Mga tuntunin',
    privacy: 'Privacy',
    refunds: 'Refund',
  },

  // ── 招技师（对技师说话用 ka / mo，跟 /tl/join 一致） ──
  recruit: {
    path: '/tl/join',
    bandTitle: 'Massage therapist ka ba?',
    bandText: 'Sumali sa EasyGoSpa at makakuha ng bookings malapit sa iyo.',
    bandBtn: 'Paano sumali',
    aboutLine: ['Gusto mo bang magtrabaho kasama namin? ', 'Mag-apply bilang therapist', '.'],
    faqLine: ['Therapist ka ba? Tingnan ', 'kung paano sumali sa EasyGoSpa', '.'],
    navLabel: 'Mag-apply bilang therapist',
    teamTitle: 'Sumali sa team ng EasyGoSpa',
    teamLine: (from) => `Ikaw ang sarili mong boss. ${from} pataas kada booking.`,
    teamBtn: 'Mag-apply bilang therapist',
    teamAlt: 'Mga massage therapist ng EasyGoSpa na naka-uniporme, nagtatawanan sa labas ng isang condo',
    footHead: 'Para sa mga therapist',
    footJoin: 'Mag-apply bilang therapist',
    footGuide: 'Gabay para sa therapist',
    guidePath: '/tl/join/guide',
    other: { label: 'English', path: '/join', lang: 'en' },
  },
}

export default tl
