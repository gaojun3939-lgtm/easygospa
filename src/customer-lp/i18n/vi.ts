// 越南语：照 en.ts 的结构翻，键和函数一一对应（老板 11-12「加越南语、泰语」）。
// 术语跟 App 的 vi.ts 走：kỹ thuật viên（技师）、Phí di chuyển（车费）、Phụ phí ban đêm（夜间费）、
// Chia sẻ hành trình（分享行程）、Đã xác minh（已认证）、Massage Thụy Điển / mô sâu / Thái / chân。
// 类目词用「massage tại nhà」（越南人搜上门按摩最常用的说法），称呼客人用「bạn」，跟 App 一致。
// 地名是拉丁字母，照原样写（Makati、BGC…），不翻。价格、车费、公里数、钟点全部从参数来，不写死。
import { peso } from '@/customer-lp/lib/format'
import type { Dict } from './en'

/** 钟点：0 → nửa đêm，6 → 6 giờ sáng，12 → 12 giờ trưa，15 → 3 giờ chiều，20 → 8 giờ tối */
const hourVi = (h: number) =>
  h === 0 ? 'nửa đêm' : h === 12 ? '12 giờ trưa' : h < 12 ? `${h} giờ sáng` : h < 18 ? `${h - 12} giờ chiều` : `${h - 12} giờ tối`
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

const COMMON_PREPARE = [
  'Một chỗ để nằm — giường là đủ.',
  'Báo trước với lễ tân hoặc bảo vệ ở sảnh nếu tòa nhà, khách sạn yêu cầu đăng ký khách.',
  'Nếu trả tiền mặt, chuẩn bị sẵn đúng số tiền; ứng dụng cho bạn thấy số tiền trước khi xác nhận. Đã thanh toán online thì không cần chuẩn bị gì.',
]

const vi: Dict = {
  // ── 通用的写法 ──
  hour: (h) => hourVi(h),
  nightWindow: (from, to) => `từ ${hourVi(from)} đến ${hourVi(to)}`,
  travelLine: (tiers) => tiers.map((t) => `${peso(t.fee)} trong phạm vi ${t.maxKm} km`).join(', '),
  areaList: (names) => names.join(', '),
  min: (m) => `${m} phút`,
  km: (n) => `${n} km`,

  // ── 顶栏、页脚、下载区这些每页都有的 ──
  header: {
    homeAria: 'Trang chủ EasyGoSpa',
    navAria: 'Menu chính',
    services: 'Dịch vụ',
    prices: 'Bảng giá',
    how: 'Cách đặt lịch',
    areas: 'Khu vực',
    faq: 'Hỏi đáp',
    getApp: 'Tải ứng dụng',
    /** 菜单、圆章里名字下面那行小字 */
    tagline: 'Massage tại nhà',
    /** 手机上右上角菜单按钮（读屏念的） */
    openMenu: 'Mở menu',
    closeMenu: 'Đóng menu',
    langAria: 'Ngôn ngữ',
  },
  footer: {
    homeAria: 'Trang chủ EasyGoSpa',
    intro: 'Massage tại nhà ở Metro Manila, phục vụ 24/7. Kỹ thuật viên đã được xác minh đến tận căn hộ, nhà riêng hoặc khách sạn của bạn. Đặt lịch trên ứng dụng EasyGoSpa, thanh toán online (QR Ph, GCash, Maya) hoặc trả tiền mặt khi kỹ thuật viên đến nơi.',
    facebook: 'Facebook',
    instagram: 'Instagram',
    maps: 'EasyGoSpa trên Google Maps',
    massageAria: 'Massage',
    massage: 'Massage',
    hotel: 'Massage tại khách sạn',
    prices: 'Bảng giá',
    areasAria: 'Khu vực',
    areasHead: 'Massage tại nhà ở',
    companyAria: 'Công ty',
    company: 'Công ty',
    about: 'Về chúng tôi',
    join: 'Trở thành kỹ thuật viên',
    questions: 'Hỏi đáp',
    contact: 'Liên hệ',
    phone: 'Điện thoại · WhatsApp',
    email: 'Email',
    hours: 'Giờ phục vụ',
    open: 'Phục vụ 24/7',
    whatsapp: 'Nhắn tin qua WhatsApp',
    legal: (company, reg, year) => `© ${year} ${company} · Số đăng ký SEC ${reg}`,
    policiesAria: 'Chính sách',
    privacy: 'Quyền riêng tư',
    terms: 'Điều khoản',
    refunds: 'Hoàn tiền',
  },
  getApp: {
    title: 'Tải EasyGoSpa',
    storeBoth: 'EasyGoSpa dùng được trên cả điện thoại Android và iPhone. Tải miễn phí trên Google Play (Android) và App Store (iPhone).',
    storePlay: 'Miễn phí trên Google Play. Sắp có trên App Store.',
    storeApple: 'Miễn phí trên App Store. Sắp có trên Google Play.',
    storeNone: 'Sắp có trên Google Play và App Store.',
    phoneBoth: 'điện thoại',
    phonePlay: 'điện thoại Android',
    phoneApple: 'iPhone',
    scan: (phone) => [`Quét mã bằng ${phone}`, 'để tải ứng dụng'],
  },
  badges: {
    play: 'TẢI NỘI DUNG TRÊN',
    playSoon: 'SẮP CÓ TRÊN',
    apple: 'Tải về trên',
    appleSoon: 'Sắp có trên',
    soon: 'Sắp ra mắt',
  },
  // 招技师页只有英文和他加禄语，这个语言的页面不放招技师的横条和那两句话
  recruit: null,
  blocks: {
    crumbAria: 'Đường dẫn',
    glanceAria: 'Tóm tắt',
    massage: 'Massage',
  },
  calc: {
    massage: 'Massage',
    duration: 'Thời lượng',
    distance: 'Khoảng cách',
    start: 'Giờ bắt đầu',
    within: (km) => `Trong phạm vi ${km} km`,
    range: (from, to) => `${cap(hourVi(from))} – ${hourVi(to)}`,
    travel: 'Phí di chuyển',
    night: 'Phụ phí ban đêm',
    total: 'Tổng cộng',
    pay: 'Thanh toán online trên ứng dụng, hoặc trả tiền mặt khi kỹ thuật viên đến nơi.',
    note: 'Ứng dụng hiển thị đầy đủ giá trước khi bạn xác nhận.',
  },
  picker: {
    from: (price) => `từ ${price}`,
  },
  appSteps: {
    title: 'Đặt lịch trong ba bước',
    steps: [
      { title: 'Tải EasyGoSpa', alt: 'Màn hình chào mừng của ứng dụng EasyGoSpa' },
      { title: 'Chọn kỹ thuật viên và dịch vụ', alt: 'Chọn dịch vụ và thời lượng trong ứng dụng EasyGoSpa' },
      { title: 'Thanh toán online hoặc trả tiền mặt khi kỹ thuật viên đến', alt: 'Xem đầy đủ giá trước khi xác nhận trong ứng dụng EasyGoSpa' },
    ],
  },
  map: {
    title: 'Khu vực phục vụ',
    aria: 'Bản đồ các khu vực ở Metro Manila mà EasyGoSpa phục vụ',
    focusAria: (name) => `Bản đồ ${name} ở Metro Manila`,
    credit: 'Dữ liệu bản đồ ©',
    osm: 'những người đóng góp OpenStreetMap',
  },
  film: {
    aria: 'EasyGoSpa — massage tại nhà ở Metro Manila',
    eyebrow: 'Massage tại nhà · Metro Manila · 24/7',
    h1: 'Massage tại nhà, đặt lịch qua ứng dụng',
    line1: 'Kỹ thuật viên đã được xác minh đến tận căn hộ, nhà riêng hoặc khách sạn của bạn.',
    line2: 'Thanh toán online trên ứng dụng, hoặc trả tiền mặt khi kỹ thuật viên đến nơi.',
    get: 'Tải EasyGoSpa',
    chaptersAria: 'Các đoạn video',
    chapters: ['Manila', 'Đã xác minh', 'Thanh toán', 'Tải ứng dụng'],
    play: 'Phát',
    pause: 'Tạm dừng',
    replay: 'Xem lại',
  },

  // ── 好几页都用的句子 ──
  common: {
    inArea: (name) => `Massage tại nhà ở ${name}`,
    areasChips: 'Massage tại nhà ở',
    aboutEach: 'Về từng loại massage',
    chooseMassage: 'Chọn loại massage',
    questions: 'Hỏi đáp',
    costTitle: 'Chi phí bao nhiêu?',
    costText: 'Chọn loại massage và xem đầy đủ giá.',
    moreIn: ['Xem thêm tại ', 'trang Hỏi đáp', '.'],
    areaNote: (maxKm) => `Kỹ thuật viên di chuyển tối đa ${maxKm} km. Ứng dụng cho bạn biết ai có thể đến chỗ bạn.`,
    confidenceTitle: 'Vì sao bạn có thể yên tâm đặt lịch',
    confidence: [
      { title: 'Đã kiểm tra giấy tờ', text: 'Giấy tờ tùy thân của mọi kỹ thuật viên đều được kiểm tra.', alt: 'Hồ sơ kỹ thuật viên trong ứng dụng EasyGoSpa với dấu xác minh của EasyGoSpa' },
      { title: 'Hồ sơ được đội ngũ duyệt', text: 'Mọi hồ sơ đều được duyệt trước khi kỹ thuật viên được nhận đơn.', alt: 'Tiến trình duyệt giấy tờ trong ứng dụng EasyGoSpa sau khi kỹ thuật viên gửi giấy tờ' },
      { title: 'Biết giá trước khi xác nhận', text: 'Giá dịch vụ, phí di chuyển và phụ phí ban đêm đều hiển thị trước.', alt: 'Giá dịch vụ, phí di chuyển và tổng cộng hiển thị trong ứng dụng EasyGoSpa trước khi bạn xác nhận' },
      { title: 'Chọn kỹ thuật viên bạn ưng ý', text: 'Xem ảnh và điểm đánh giá rồi chọn. Chỉ người bạn chọn mới đến.', alt: 'Thẻ kỹ thuật viên trong ứng dụng EasyGoSpa có ảnh, điểm đánh giá và trạng thái rảnh' },
    ],
    payCash: { big: 'Online hoặc tiền mặt', small: 'QR Ph, GCash, Maya hoặc tiền mặt khi đến' },
    ldService: (service) => `${service} tận nơi`,
    ldOffer: (minutes) => `${minutes} phút`,
    ldAreaServed: (area) => `${area}, Metro Manila`,
  },

  // ── 问答（全站同一份） ──
  faq: {
    groups: { booking: 'Đặt lịch', price: 'Giá và thanh toán', therapist: 'Kỹ thuật viên và an toàn', area: 'Khu vực phục vụ' },
    items: (v) => ({
      book: { q: 'Đặt lịch như thế nào?', a: 'Tải ứng dụng EasyGoSpa, chọn một kỹ thuật viên gần bạn và một dịch vụ, rồi xác nhận. Bạn có thể đặt ngay hoặc hẹn giờ.' },
      later: { q: 'Có đặt trước được không?', a: 'Được. Đặt ngay bây giờ, hoặc chọn một giờ trong hôm nay hay ngày mai, sớm nhất sau 1 tiếng. Lịch hẹn được xác nhận khi kỹ thuật viên nhận đơn.' },
      hours: { q: 'Có phục vụ 24 giờ không?', a: `Có, 24/7. Bạn đặt lịch trên ứng dụng bất cứ lúc nào, đặt ngay hoặc đặt trước. Buổi massage bắt đầu ${v.nightWindow} sẽ được cộng thêm phụ phí ban đêm ${v.nightFee}, hiển thị rõ trước khi bạn xác nhận.` },
      fast: { q: 'Bao lâu thì kỹ thuật viên đến?', a: 'Chọn “Đến ngay”, kỹ thuật viên bạn chọn có 15 phút để nhận đơn. Khi đã nhận, ứng dụng hiển thị thời gian đến dự kiến dựa trên khoảng cách.' },
      noaccept: { q: 'Nếu kỹ thuật viên không nhận đơn thì sao?', a: 'Đơn sẽ tự động hủy và bạn không mất phí. Sau đó ứng dụng hiển thị các kỹ thuật viên gần bạn đang sẵn sàng, dịch vụ bạn chọn được giữ nguyên để bạn chọn người khác.' },
      cancel: { q: 'Tôi có thể hủy không?', a: 'Được. Trước khi kỹ thuật viên nhận đơn, bạn có thể hủy miễn phí ngay trong ứng dụng. Sau khi kỹ thuật viên đã nhận đơn, hãy bấm “Đơn này gặp vấn đề?” trên trang tiến độ để liên hệ bộ phận hỗ trợ; họ có thể hủy hoặc đổi giờ, địa chỉ hay dịch vụ giúp bạn.' },
      multi: { q: 'Tôi có thể đặt nhiều buổi massage không?', a: 'Được. Mỗi đơn là riêng biệt, có kỹ thuật viên và khoản thanh toán riêng. Bạn có thể có tối đa 3 đơn chưa hoàn tất cùng lúc; khách mới chỉ được đặt 1 đơn cho đến khi hoàn tất buổi massage đầu tiên.' },
      pay: { q: 'Thanh toán thế nào?', a: 'Có hai cách: thanh toán online trên ứng dụng khi đặt lịch (QR Ph, GCash hoặc Maya), hoặc trả tiền mặt cho kỹ thuật viên khi họ đến nơi. Nếu đã thanh toán online thì không cần tiền mặt: khi kỹ thuật viên đến, đọc “Mã bắt đầu” 4 số trên trang đơn cho kỹ thuật viên để bắt đầu. Thanh toán online không mất thêm phí. Toàn bộ giá — dịch vụ, phí di chuyển và phụ phí ban đêm nếu có — hiển thị trong ứng dụng trước khi bạn xác nhận.' },
      travel: { q: 'Phí di chuyển là bao nhiêu?', a: `Tùy vào khoảng cách giữa kỹ thuật viên và bạn: ${v.travelLine}.` },
      night: { q: 'Có phụ phí ban đêm không?', a: `Có. Buổi massage bắt đầu ${v.nightWindow} sẽ được cộng thêm ${v.nightFee}. Ứng dụng hiển thị rõ trước khi bạn xác nhận.` },
      same: { q: 'Mọi kỹ thuật viên có cùng giá không?', a: 'Có. Giá được định theo dịch vụ và thời lượng, kỹ thuật viên nào cũng tính như nhau. Chỉ phí di chuyển thay đổi theo khoảng cách.' },
      tips: { q: 'Có cần tip không?', a: 'Không. Bạn không bắt buộc phải tip. Bạn trả đúng số tiền hiển thị trong ứng dụng, không thêm gì.' },
      addon: { q: 'Có thể thêm giờ hoặc thêm dịch vụ trong lúc massage không?', a: 'Được. Bạn và kỹ thuật viên đều có thể thêm trong ứng dụng, tính theo bảng giá của ứng dụng. Chỉ được thêm khi bên kia đồng ý trong vòng 5 phút. Phần thêm có thể thanh toán trực tuyến hoặc bằng tiền mặt khi kết thúc buổi massage, mỗi lần do bạn tự chọn. Nếu chọn trực tuyến, bạn cần thanh toán trong 5 phút sau khi bên kia đồng ý thì mới được thêm.' },
      verified: { q: 'Kỹ thuật viên có được xác minh không?', a: 'Có. Giấy tờ tùy thân của mọi kỹ thuật viên đều được kiểm tra, và đội ngũ của chúng tôi duyệt từng hồ sơ trước khi họ được nhận đơn.' },
      choose: { q: 'Tôi có được tự chọn kỹ thuật viên không?', a: 'Có. Bạn chọn một kỹ thuật viên trong danh sách, và chỉ người đó nhận được đơn của bạn. Không ai khác có thể nhận.' },
      bring: { q: 'Kỹ thuật viên mang theo những gì?', a: 'Mọi thứ cần thiết cho buổi massage. Bạn chỉ cần một chỗ để nằm.' },
      pro: { q: 'EasyGoSpa có chỉ cung cấp massage chuyên nghiệp không?', a: 'Đúng vậy. EasyGoSpa chỉ cung cấp massage thư giãn và chăm sóc sức khỏe. Không có bất kỳ dịch vụ nào khác. Bạn có thể dừng buổi massage và liên hệ bộ phận hỗ trợ bất cứ lúc nào.' },
      review: { q: 'Tôi có thể để lại đánh giá không?', a: 'Sau buổi massage, mỗi đơn được đánh giá một lần: 1 đến 5 sao, vài thẻ nhận xét và một ghi chú ngắn. Kỹ thuật viên không biết khách nào viết, và người khác chỉ thấy chữ cái đầu trong tên bạn.' },
      areas: { q: 'Phục vụ những khu vực nào?', a: `${v.areaList}. Kỹ thuật viên di chuyển tối đa ${v.maxKm} km. Ứng dụng cho bạn biết ai có thể đến chỗ bạn.` },
      condo: { q: 'Có đến căn hộ chung cư không?', a: `Có — căn hộ, nhà riêng và khách sạn khắp Metro Manila, cách kỹ thuật viên tối đa ${v.maxKm} km. Một số tòa nhà yêu cầu bạn báo trước với lễ tân hoặc bảo vệ ở sảnh là có khách đến.` },
      hotel: { q: 'Có đến khách sạn không?', a: 'Có. Đặt lịch đến phòng của bạn, ghi tên khách sạn và số phòng vào phần ghi chú địa chỉ. Một số khách sạn yêu cầu khách đăng ký người đến thăm ở quầy lễ tân.' },
      outside: { q: 'Nếu tôi ở ngoài khu vực phục vụ thì sao?', a: `Ứng dụng đối chiếu địa chỉ của bạn với phạm vi di chuyển của từng kỹ thuật viên, tối đa ${v.maxKm} km. Nếu chưa có ai đến được, ứng dụng báo cho bạn trước khi đặt.` },
    }),
  },

  // ── 17 个区（地名照原样写） ──
  areaLocal: {
    makati: {
      about: "Makati là khu thương mại của Metro Manila. Khách sạn và căn hộ dịch vụ tập trung quanh đại lộ Ayala, Greenbelt và Glorietta; Salcedo Village, Legazpi Village và Rockwell chủ yếu là chung cư; Forbes Park, Dasmariñas, Urdaneta và Bel-Air là khu nhà riêng có bảo vệ.",
      tips: ["Ở khách sạn: ghi tên khách sạn và số phòng vào phần ghi chú địa chỉ, và báo lễ tân là sẽ có khách đến. Mỗi khách sạn có quy định riêng về khách đến thăm.", "Ở chung cư: phần lớn sảnh đều ghi lại khách đến. Ghi tên tòa và số căn hộ, và báo lễ tân hoặc bảo vệ là kỹ thuật viên sắp đến.", "Ở khu dân cư có bảo vệ như Forbes Park, Dasmariñas, Urdaneta, Bel-Air: báo bảo vệ là sẽ có khách đến và ghi rõ đi vào cổng nào."],
      faqs: [
        { q: "Có thể đặt massage tại khách sạn ở Ayala không?", a: "Có. Ghi tên khách sạn và số phòng vào phần ghi chú địa chỉ, và báo lễ tân là sẽ có khách đến." },
        { q: "Có đến chung cư ở Rockwell / Salcedo không?", a: "Có. Đăng ký khách đến với lễ tân và ghi tên tòa và số căn hộ vào phần ghi chú địa chỉ." },
        { q: "Có đến Forbes Park, Dasmariñas, Bel-Air không?", a: "Có. Báo bảo vệ khu dân cư là sẽ có khách đến và ghi cổng cần đi vào phần ghi chú địa chỉ." },
      ],
    },
    'bgc-taguig': {
      about: "Bonifacio Global City (BGC) là khu đô thị quy hoạch với chung cư, văn phòng và trung tâm thương mại quanh Bonifacio High Street, Uptown và Serendra. McKinley Hill có chung cư và biệt thự riêng, còn phần còn lại của Taguig về phía Lower Bicutan chủ yếu là nhà riêng.",
      tips: ["Ở chung cư: phần lớn sảnh đều ghi lại khách đến. Ghi tên tòa và số căn hộ, và báo lễ tân hoặc bảo vệ là kỹ thuật viên sắp đến.", "Ở khách sạn: ghi tên khách sạn và số phòng vào phần ghi chú địa chỉ, và báo lễ tân là sẽ có khách đến. Mỗi khách sạn có quy định riêng về khách đến thăm.", "Ở khu dân cư có bảo vệ như McKinley Hill: báo bảo vệ là sẽ có khách đến và ghi rõ đi vào cổng nào."],
      faqs: [
        { q: "Có đến chung cư ở BGC không?", a: "Có. Đăng ký khách đến với lễ tân và ghi tên tòa và số căn hộ vào phần ghi chú địa chỉ." },
        { q: "Có thể đặt massage tại khách sạn ở BGC không?", a: "Có. Ghi tên khách sạn và số phòng vào phần ghi chú địa chỉ, và báo lễ tân là sẽ có khách đến." },
        { q: "Có đến McKinley Hill / Taguig không?", a: "Có, tùy kỹ thuật viên nào đang làm gần bạn. Nhập địa chỉ vào ứng dụng để xem ai đến được." },
      ],
    },
    pasay: {
      about: "Pasay trải dài từ sân bay đến vịnh Manila. Khách sạn lớn và chung cư tập trung quanh Mall of Asia và bờ vịnh, và ở Newport City đối diện nhà ga số 3 sân bay NAIA; các khu phố cũ nằm dọc đại lộ Taft, Roxas và EDSA.",
      tips: ["Ở khách sạn: ghi tên khách sạn và số phòng vào phần ghi chú địa chỉ, và báo lễ tân là sẽ có khách đến. Mỗi khách sạn có quy định riêng về khách đến thăm.", "Vừa hạ cánh? Bạn có thể đặt ngay, hoặc chọn giờ muộn hơn trong hôm nay hay ngày mai, đến khách sạn là được massage.", "Ở chung cư: phần lớn sảnh đều ghi lại khách đến. Ghi tên tòa và số căn hộ, và báo lễ tân hoặc bảo vệ là kỹ thuật viên sắp đến."],
      faqs: [
        { q: "Có thể đặt massage tại khách sạn ở Newport City không?", a: "Có. Ghi tên khách sạn và số phòng vào phần ghi chú địa chỉ, và báo lễ tân là sẽ có khách đến." },
        { q: "Tôi có thể đặt vào đêm khuya không?", a: "Có, chúng tôi mở cửa 24/7. Nếu có phụ phí ban đêm, ứng dụng sẽ hiển thị trước khi bạn xác nhận." },
        { q: "Có đến chung cư ở Mall of Asia không?", a: "Có. Đăng ký khách đến với lễ tân và ghi tên tòa và số căn hộ vào phần ghi chú địa chỉ." },
      ],
    },
    manila: {
      about: "Thành phố Manila cũ và đông đúc. Khách sạn nằm dọc đại lộ Roxas ở Malate và Ermita; Binondo là khu phố Tàu cũ; Sampaloc và khu đại học đầy chung cư và ký túc xá sinh viên; Tondo và Santa Ana chủ yếu là nhà riêng trên những con phố đông.",
      tips: ["Ở khách sạn: ghi tên khách sạn và số phòng vào phần ghi chú địa chỉ, và báo lễ tân là sẽ có khách đến. Mỗi khách sạn có quy định riêng về khách đến thăm.", "Ở chung cư sinh viên hoặc ký túc xá gần các trường đại học: hãy kiểm tra quy định khách đến của tòa nhà trước khi đặt.", "Ở nhà trong hẻm nhỏ: ghi một điểm mốc (nhà thờ, trường học hoặc cửa hàng) và màu cổng vào phần ghi chú địa chỉ để kỹ thuật viên tìm thấy ngay."],
      faqs: [
        { q: "Có thể đặt massage tại khách sạn ở Roxas Boulevard không?", a: "Có. Ghi tên khách sạn và số phòng vào phần ghi chú địa chỉ, và báo lễ tân là sẽ có khách đến." },
        { q: "Kỹ thuật viên tìm nhà tôi Binondo / Tondo thế nào?", a: "Ghi một điểm mốc và màu cổng vào phần ghi chú địa chỉ. Kỹ thuật viên cũng có thể nhắn cho bạn trong ứng dụng trên đường đến." },
        { q: "Có đến chung cư ở UST / University Belt không?", a: "Có. Đăng ký khách đến với lễ tân và ghi tên tòa và số căn hộ vào phần ghi chú địa chỉ." },
      ],
    },
    mandaluyong: {
      about: "Mandaluyong nằm giữa Makati và Ortigas. Phía Ortigas quanh đại lộ Shaw, SM Megamall và Shangri-La Plaza là nhà cao tầng và trung tâm thương mại; Boni và Pioneer có chung cư mới hơn; Wack Wack và Addition Hills là khu dân cư.",
      tips: ["Ở chung cư: phần lớn sảnh đều ghi lại khách đến. Ghi tên tòa và số căn hộ, và báo lễ tân hoặc bảo vệ là kỹ thuật viên sắp đến.", "Ở khách sạn: ghi tên khách sạn và số phòng vào phần ghi chú địa chỉ, và báo lễ tân là sẽ có khách đến. Mỗi khách sạn có quy định riêng về khách đến thăm.", "Ở khu dân cư có bảo vệ như Wack Wack: báo bảo vệ là sẽ có khách đến và ghi rõ đi vào cổng nào."],
      faqs: [
        { q: "Có đến chung cư ở Shaw / Boni không?", a: "Có. Đăng ký khách đến với lễ tân và ghi tên tòa và số căn hộ vào phần ghi chú địa chỉ." },
        { q: "Có thể đặt massage tại khách sạn ở Shangri-La Plaza không?", a: "Có. Ghi tên khách sạn và số phòng vào phần ghi chú địa chỉ, và báo lễ tân là sẽ có khách đến." },
        { q: "Có đến Wack Wack / Addition Hills không?", a: "Có. Báo bảo vệ khu dân cư là sẽ có khách đến và ghi cổng cần đi vào phần ghi chú địa chỉ." },
      ],
    },
    pasig: {
      about: "Pasig gồm văn phòng và chung cư của Ortigas Center, phố ẩm thực Kapitolyo, các tòa nhà mới dọc C-5 và Ugong, và các khu dân cư có bảo vệ như Valle Verde về phía Rosario và Santolan.",
      tips: ["Ở chung cư: phần lớn sảnh đều ghi lại khách đến. Ghi tên tòa và số căn hộ, và báo lễ tân hoặc bảo vệ là kỹ thuật viên sắp đến.", "Ở khu dân cư có bảo vệ như Valle Verde: báo bảo vệ là sẽ có khách đến và ghi rõ đi vào cổng nào.", "Ở nhà trong hẻm nhỏ: ghi một điểm mốc (nhà thờ, trường học hoặc cửa hàng) và màu cổng vào phần ghi chú địa chỉ để kỹ thuật viên tìm thấy ngay."],
      faqs: [
        { q: "Có đến chung cư ở Ortigas Center không?", a: "Có. Đăng ký khách đến với lễ tân và ghi tên tòa và số căn hộ vào phần ghi chú địa chỉ." },
        { q: "Có đến Valle Verde không?", a: "Có. Báo bảo vệ khu dân cư là sẽ có khách đến và ghi cổng cần đi vào phần ghi chú địa chỉ." },
        { q: "Kỹ thuật viên tìm nhà tôi Kapitolyo thế nào?", a: "Ghi một điểm mốc và màu cổng vào phần ghi chú địa chỉ. Kỹ thuật viên cũng có thể nhắn cho bạn trong ứng dụng trên đường đến." },
      ],
    },
    'quezon-city': {
      about: "Quezon City là thành phố lớn nhất Metro Manila. Chung cư tập trung quanh Eastwood, Vertis North và Araneta City ở Cubao; Diliman và Katipunan là khu đại học; Tomas Morato và Timog là phố nhà hàng; các khu như White Plains, Corinthian Gardens và Teachers Village chủ yếu là nhà riêng.",
      tips: ["Ở chung cư: phần lớn sảnh đều ghi lại khách đến. Ghi tên tòa và số căn hộ, và báo lễ tân hoặc bảo vệ là kỹ thuật viên sắp đến.", "Ở khu dân cư có bảo vệ như White Plains, Corinthian Gardens: báo bảo vệ là sẽ có khách đến và ghi rõ đi vào cổng nào.", "Quezon City rất rộng: nhập địa chỉ chính xác vào ứng dụng để xem kỹ thuật viên nào đủ gần bạn."],
      faqs: [
        { q: "Có đến Quezon City không?", a: "Có, tùy kỹ thuật viên nào đang làm gần bạn. Nhập địa chỉ vào ứng dụng để xem ai đến được." },
        { q: "Có đến chung cư ở Eastwood / Vertis North / Cubao không?", a: "Có. Đăng ký khách đến với lễ tân và ghi tên tòa và số căn hộ vào phần ghi chú địa chỉ." },
        { q: "Có đến White Plains / Corinthian Gardens không?", a: "Có. Báo bảo vệ khu dân cư là sẽ có khách đến và ghi cổng cần đi vào phần ghi chú địa chỉ." },
      ],
    },
    paranaque: {
      about: "Parañaque có các khu nghỉ dưỡng casino của Entertainment City bên vịnh, chung cư gần sân bay và dọc đường Sucat, và những khu nhà riêng lớn như BF Homes, Merville, Multinational Village, Moonwalk và Sun Valley.",
      tips: ["Ở khách sạn: ghi tên khách sạn và số phòng vào phần ghi chú địa chỉ, và báo lễ tân là sẽ có khách đến. Mỗi khách sạn có quy định riêng về khách đến thăm.", "Ở khu dân cư hoặc khu nhà: báo bảo vệ là sẽ có khách đến và ghi khu (Phase) và tên đường vào phần ghi chú địa chỉ.", "Ở chung cư: phần lớn sảnh đều ghi lại khách đến. Ghi tên tòa và số căn hộ, và báo lễ tân hoặc bảo vệ là kỹ thuật viên sắp đến."],
      faqs: [
        { q: "Có thể đặt massage tại khách sạn ở Entertainment City không?", a: "Có. Ghi tên khách sạn và số phòng vào phần ghi chú địa chỉ, và báo lễ tân là sẽ có khách đến." },
        { q: "Có đến BF Homes không?", a: "Có. Báo bảo vệ khu dân cư là sẽ có khách đến và ghi cổng cần đi vào phần ghi chú địa chỉ." },
        { q: "Tôi có thể đặt vào đêm khuya không?", a: "Có, chúng tôi mở cửa 24/7. Nếu có phụ phí ban đêm, ứng dụng sẽ hiển thị trước khi bạn xác nhận." },
      ],
    },
    'san-juan': {
      about: "San Juan là thành phố nhỏ, chủ yếu là nhà ở. Greenhills là trung tâm, với trung tâm mua sắm và chung cư xung quanh; North Greenhills, West Crame và Little Baguio là các khu dân cư nhiều cây xanh; quanh Pinaglabanan là khu phố cũ.",
      tips: ["Ở chung cư: phần lớn sảnh đều ghi lại khách đến. Ghi tên tòa và số căn hộ, và báo lễ tân hoặc bảo vệ là kỹ thuật viên sắp đến.", "Ở khu dân cư có bảo vệ như North Greenhills, Little Baguio: báo bảo vệ là sẽ có khách đến và ghi rõ đi vào cổng nào."],
      faqs: [
        { q: "Có đến chung cư ở Greenhills không?", a: "Có. Đăng ký khách đến với lễ tân và ghi tên tòa và số căn hộ vào phần ghi chú địa chỉ." },
        { q: "Có đến North Greenhills / Little Baguio không?", a: "Có. Báo bảo vệ khu dân cư là sẽ có khách đến và ghi cổng cần đi vào phần ghi chú địa chỉ." },
        { q: "Có đến San Juan không?", a: "Có, tùy kỹ thuật viên nào đang làm gần bạn. Nhập địa chỉ vào ứng dụng để xem ai đến được." },
      ],
    },
    pateros: {
      about: "Pateros là thị trấn duy nhất còn lại ở Metro Manila: một nơi nhỏ ven sông giữa Pasig và Taguig, nổi tiếng từ lâu với nghề nuôi vịt và trứng vịt lộn (balut). Phần lớn là nhà riêng và khu nhà trên những con đường hẹp, gần BGC và C-5.",
      tips: ["Ở nhà trong hẻm nhỏ: ghi một điểm mốc (nhà thờ, trường học hoặc cửa hàng) và màu cổng vào phần ghi chú địa chỉ để kỹ thuật viên tìm thấy ngay.", "Ở khu dân cư hoặc khu nhà: báo bảo vệ là sẽ có khách đến và ghi khu (Phase) và tên đường vào phần ghi chú địa chỉ."],
      faqs: [
        { q: "Có đến Pateros không?", a: "Có, tùy kỹ thuật viên nào đang làm gần bạn. Nhập địa chỉ vào ứng dụng để xem ai đến được." },
        { q: "Kỹ thuật viên tìm nhà tôi thế nào?", a: "Ghi một điểm mốc và màu cổng vào phần ghi chú địa chỉ. Kỹ thuật viên cũng có thể nhắn cho bạn trong ứng dụng trên đường đến." },
        { q: "Giá ở Pateros có giống không?", a: "Giống. Chỉ phí đi lại thay đổi theo khoảng cách, và ứng dụng hiển thị trước khi bạn đặt." },
      ],
    },
    marikina: {
      about: "Marikina là thành phố ven sông phía đông Quezon City, nổi tiếng với nghề làm giày và công viên ven sông. Phần lớn là nhà riêng trong các khu như Marikina Heights, Concepcion và Parang; khu phố cũ quanh San Roque và Santa Elena.",
      tips: ["Ở nhà trong hẻm nhỏ: ghi một điểm mốc (nhà thờ, trường học hoặc cửa hàng) và màu cổng vào phần ghi chú địa chỉ để kỹ thuật viên tìm thấy ngay.", "Ở khu dân cư hoặc khu nhà: báo bảo vệ là sẽ có khách đến và ghi khu (Phase) và tên đường vào phần ghi chú địa chỉ.", "Khi mưa lớn đường có thể chậm; nếu kỹ thuật viên đến muộn, họ sẽ nhắn cho bạn trong ứng dụng."],
      faqs: [
        { q: "Có đến Marikina không?", a: "Có, tùy kỹ thuật viên nào đang làm gần bạn. Nhập địa chỉ vào ứng dụng để xem ai đến được." },
        { q: "Có đến Marikina Heights / Concepcion không?", a: "Có. Báo bảo vệ khu dân cư là sẽ có khách đến và ghi cổng cần đi vào phần ghi chú địa chỉ." },
        { q: "Giá ở Marikina có giống không?", a: "Giống. Chỉ phí đi lại thay đổi theo khoảng cách, và ứng dụng hiển thị trước khi bạn đặt." },
      ],
    },
    'las-pinas': {
      about: "Las Piñas là thành phố phía nam với nhiều khu dân cư và khu nhà: BF Resort, Almanza, Talon và Pamplona, dọc đường Alabang–Zapote và Daang Hari. Khu phố cũ quanh nhà thờ có cây đàn organ tre (Bamboo Organ).",
      tips: ["Ở khu dân cư hoặc khu nhà: báo bảo vệ là sẽ có khách đến và ghi khu (Phase) và tên đường vào phần ghi chú địa chỉ.", "Ở nhà trong hẻm nhỏ: ghi một điểm mốc (nhà thờ, trường học hoặc cửa hàng) và màu cổng vào phần ghi chú địa chỉ để kỹ thuật viên tìm thấy ngay."],
      faqs: [
        { q: "Có phục vụ Las Piñas không?", a: "Có, tùy kỹ thuật viên nào đang làm gần bạn. Nhập địa chỉ vào ứng dụng để xem ai đến được." },
        { q: "Có đến BF Resort / Almanza không?", a: "Có. Báo bảo vệ khu dân cư là sẽ có khách đến và ghi cổng cần đi vào phần ghi chú địa chỉ." },
        { q: "Giá ở Las Piñas có giống không?", a: "Giống. Chỉ phí đi lại thay đổi theo khoảng cách, và ứng dụng hiển thị trước khi bạn đặt." },
      ],
    },
    muntinlupa: {
      about: "Muntinlupa là cực nam của Metro Manila, thường được gọi là Alabang. Ayala Alabang và Alabang Hills là khu nhà riêng có bảo vệ; Filinvest City có khách sạn, chung cư và văn phòng; xa hơn về phía nam, Cupang, Putatan và Tunasan là các khu phố cũ.",
      tips: ["Ở khách sạn: ghi tên khách sạn và số phòng vào phần ghi chú địa chỉ, và báo lễ tân là sẽ có khách đến. Mỗi khách sạn có quy định riêng về khách đến thăm.", "Ở khu dân cư có bảo vệ như Ayala Alabang: báo bảo vệ là sẽ có khách đến và ghi rõ đi vào cổng nào."],
      faqs: [
        { q: "Có phục vụ Muntinlupa không?", a: "Muntinlupa nằm ở rìa khu vực phục vụ. Hãy nhập địa chỉ vào ứng dụng trước; nếu chưa có kỹ thuật viên nào đến được, ứng dụng sẽ báo trước khi bạn đặt." },
        { q: "Có thể đặt massage tại khách sạn ở Filinvest City không?", a: "Có. Ghi tên khách sạn và số phòng vào phần ghi chú địa chỉ, và báo lễ tân là sẽ có khách đến." },
        { q: "Có đến Ayala Alabang không?", a: "Có. Báo bảo vệ khu dân cư là sẽ có khách đến và ghi cổng cần đi vào phần ghi chú địa chỉ." },
      ],
    },
    caloocan: {
      about: "Nam Caloocan lấy Monumento làm trung tâm, nơi EDSA gặp đại lộ Rizal. Grace Park, Sangandaan, Maypajo, Bagong Barrio và Balintawak chủ yếu là nhà riêng trên những con phố đông. Bắc Caloocan, quanh Bagong Silang và Camarin, hiện còn quá xa với kỹ thuật viên của chúng tôi.",
      tips: ["Ở nhà trong hẻm nhỏ: ghi một điểm mốc (nhà thờ, trường học hoặc cửa hàng) và màu cổng vào phần ghi chú địa chỉ để kỹ thuật viên tìm thấy ngay."],
      faqs: [
        { q: "Có phục vụ Caloocan không?", a: "Caloocan nằm ở rìa khu vực phục vụ. Hãy nhập địa chỉ vào ứng dụng trước; nếu chưa có kỹ thuật viên nào đến được, ứng dụng sẽ báo trước khi bạn đặt." },
        { q: "Kỹ thuật viên tìm nhà tôi Monumento thế nào?", a: "Ghi một điểm mốc và màu cổng vào phần ghi chú địa chỉ. Kỹ thuật viên cũng có thể nhắn cho bạn trong ứng dụng trên đường đến." },
        { q: "Giá ở Caloocan có giống không?", a: "Giống. Chỉ phí đi lại thay đổi theo khoảng cách, và ứng dụng hiển thị trước khi bạn đặt." },
      ],
    },
    malabon: {
      about: "Malabon là thị trấn sông nước và nghề cá cũ phía bắc Manila, nổi tiếng với món pancit Malabon. Phần lớn là nhà riêng trên những con đường hẹp quanh Concepcion, San Agustin, Tugatog và Potrero, và một số con đường thấp bị ngập khi mưa lớn.",
      tips: ["Ở nhà trong hẻm nhỏ: ghi một điểm mốc (nhà thờ, trường học hoặc cửa hàng) và màu cổng vào phần ghi chú địa chỉ để kỹ thuật viên tìm thấy ngay.", "Khi mưa lớn đường có thể chậm; nếu kỹ thuật viên đến muộn, họ sẽ nhắn cho bạn trong ứng dụng."],
      faqs: [
        { q: "Có phục vụ Malabon không?", a: "Malabon nằm ở rìa khu vực phục vụ. Hãy nhập địa chỉ vào ứng dụng trước; nếu chưa có kỹ thuật viên nào đến được, ứng dụng sẽ báo trước khi bạn đặt." },
        { q: "Kỹ thuật viên tìm nhà tôi thế nào?", a: "Ghi một điểm mốc và màu cổng vào phần ghi chú địa chỉ. Kỹ thuật viên cũng có thể nhắn cho bạn trong ứng dụng trên đường đến." },
        { q: "Giá ở Malabon có giống không?", a: "Giống. Chỉ phí đi lại thay đổi theo khoảng cách, và ứng dụng hiển thị trước khi bạn đặt." },
      ],
    },
    navotas: {
      about: "Navotas là thành phố cảng cá bên vịnh Manila, cạnh Malabon. Phần lớn là những ngôi nhà san sát quanh cảng cá, San Jose, San Roque, Tangos và Tanza.",
      tips: ["Ở nhà trong hẻm nhỏ: ghi một điểm mốc (nhà thờ, trường học hoặc cửa hàng) và màu cổng vào phần ghi chú địa chỉ để kỹ thuật viên tìm thấy ngay."],
      faqs: [
        { q: "Có phục vụ Navotas không?", a: "Navotas nằm ở rìa khu vực phục vụ. Hãy nhập địa chỉ vào ứng dụng trước; nếu chưa có kỹ thuật viên nào đến được, ứng dụng sẽ báo trước khi bạn đặt." },
        { q: "Kỹ thuật viên tìm nhà tôi thế nào?", a: "Ghi một điểm mốc và màu cổng vào phần ghi chú địa chỉ. Kỹ thuật viên cũng có thể nhắn cho bạn trong ứng dụng trên đường đến." },
        { q: "Giá ở Navotas có giống không?", a: "Giống. Chỉ phí đi lại thay đổi theo khoảng cách, và ứng dụng hiển thị trước khi bạn đặt." },
      ],
    },
    valenzuela: {
      about: "Valenzuela là thành phố công nghiệp phía bắc dọc quốc lộ MacArthur và đường cao tốc NLEX. Phần lớn là nhà riêng trong các khu nhà quanh Malinta, Karuhatan, Marulas và Dalandanan.",
      tips: ["Ở khu dân cư hoặc khu nhà: báo bảo vệ là sẽ có khách đến và ghi khu (Phase) và tên đường vào phần ghi chú địa chỉ.", "Ở nhà trong hẻm nhỏ: ghi một điểm mốc (nhà thờ, trường học hoặc cửa hàng) và màu cổng vào phần ghi chú địa chỉ để kỹ thuật viên tìm thấy ngay."],
      faqs: [
        { q: "Có phục vụ Valenzuela không?", a: "Valenzuela nằm ở rìa khu vực phục vụ. Hãy nhập địa chỉ vào ứng dụng trước; nếu chưa có kỹ thuật viên nào đến được, ứng dụng sẽ báo trước khi bạn đặt." },
        { q: "Có đến Malinta / Karuhatan không?", a: "Có. Báo bảo vệ khu dân cư là sẽ có khách đến và ghi cổng cần đi vào phần ghi chú địa chỉ." },
        { q: "Giá ở Valenzuela có giống không?", a: "Giống. Chỉ phí đi lại thay đổi theo khoảng cách, và ứng dụng hiển thị trước khi bạn đặt." },
      ],
    },
  },
  areas: {
    makati: {
      name: 'Makati',
      short: 'Makati',
      intro: 'Căn hộ và khách sạn quanh Ayala, Poblacion, Legazpi, Salcedo Village và khu Rockwell, cùng các khu dân cư yên tĩnh xa hơn.',
      keyword: 'Massage tại nhà Makati',
    },
    'bgc-taguig': {
      name: 'BGC, Taguig',
      short: 'BGC',
      intro: 'Bonifacio Global City và McKinley Hill, các căn hộ quanh khu Fort, và phần còn lại của Taguig về phía Lower Bicutan.',
      keyword: 'Massage tại nhà BGC, Taguig',
    },
    pasay: {
      name: 'Pasay',
      short: 'Pasay',
      intro: 'Khách sạn và căn hộ ven vịnh quanh Mall of Asia và Newport City gần sân bay, cùng các khu dọc Taft và EDSA.',
      keyword: 'Massage tại nhà Pasay',
    },
    manila: {
      name: 'Manila',
      short: 'Manila',
      intro: 'Thành phố Manila: Malate và Ermita ven vịnh, Binondo và Intramuros, Sampaloc và Santa Mesa gần các trường đại học, và các quận ở giữa.',
      keyword: 'Massage tại nhà Manila',
    },
    mandaluyong: {
      name: 'Mandaluyong',
      short: 'Mandaluyong',
      intro: 'Phía Ortigas dọc Shaw Boulevard và EDSA, các căn hộ quanh Boni và Pioneer, và những con phố dân cư phía sau.',
      keyword: 'Massage tại nhà Mandaluyong',
    },
    pasig: {
      name: 'Pasig',
      short: 'Pasig',
      intro: 'Ortigas Center và Kapitolyo, các căn hộ dọc C-5 và Ugong, và các khu dân cư về phía Rosario và Santolan.',
      keyword: 'Massage tại nhà Pasig',
    },
    'quezon-city': {
      name: 'Quezon City',
      short: 'Quezon City',
      intro: 'Thành phố lớn nhất Metro Manila: Diliman và Katipunan, Cubao và Eastwood, Tomas Morato và Timog, ra đến Fairview và Novaliches.',
      keyword: 'Massage tại nhà Quezon City',
    },
    paranaque: {
      name: 'Parañaque',
      short: 'Parañaque',
      intro: 'BF Homes và các khu dân cư dọc Sucat và Doña Soledad, Baclaran và các khách sạn ven vịnh ở Entertainment City, cùng các căn hộ gần sân bay.',
      keyword: 'Massage tại nhà Parañaque',
    },
    // 11-13 补的 9 个（卡洛奥坎只写南边）
    'san-juan': {
      name: 'San Juan',
      short: 'San Juan',
      intro: 'Khu Greenhills và các căn hộ quanh trung tâm mua sắm, các khu dân cư West Crame và Little Baguio, cùng những con phố quanh Pinaglabanan.',
      keyword: 'Massage tại nhà San Juan',
    },
    pateros: {
      name: 'Pateros',
      short: 'Pateros',
      intro: 'Thị trấn duy nhất của Metro Manila, nằm giữa Pasig và Taguig: khu phố cổ (Poblacion) bên sông, các con phố dân cư ở Santa Ana và Santo Rosario, và các khu nhà ở về phía Taguig.',
      keyword: 'Massage tại nhà Pateros',
    },
    marikina: {
      name: 'Marikina',
      short: 'Marikina',
      intro: 'Các khu dân cư Marikina Heights, Concepcion và Parang, khu phố cổ quanh San Roque và Santa Elena bên sông, và các căn hộ dọc Marcos Highway.',
      keyword: 'Massage tại nhà Marikina',
    },
    'las-pinas': {
      name: 'Las Piñas',
      short: 'Las Piñas',
      intro: 'BF Resort và các khu dân cư dọc đường Alabang–Zapote, Pamplona, Talon và Almanza, cùng khu phố cổ quanh nhà thờ Bamboo Organ.',
      keyword: 'Massage tại nhà Las Piñas',
    },
    muntinlupa: {
      name: 'Muntinlupa',
      short: 'Muntinlupa',
      intro: 'Khu Alabang: các khu dân cư Ayala Alabang, căn hộ và khách sạn ở Filinvest City, và các khu xa hơn về phía nam như Cupang, Putatan và Tunasan.',
      keyword: 'Massage tại nhà Muntinlupa, Alabang',
    },
    caloocan: {
      name: 'Caloocan',
      short: 'Caloocan',
      intro: 'Nam Caloocan quanh Monumento: Grace Park, Sangandaan và Maypajo, Bagong Barrio và Balintawak. Bắc Caloocan, quanh Bagong Silang và Camarin, hiện còn quá xa đối với kỹ thuật viên của chúng tôi.',
      keyword: 'Massage tại nhà Caloocan',
    },
    malabon: {
      name: 'Malabon',
      short: 'Malabon',
      intro: 'Thành phố ven sông lâu đời: Concepcion và San Agustin, Tugatog và Potrero, và các khu dân cư đến tận Tinajeros và Longos.',
      keyword: 'Massage tại nhà Malabon',
    },
    navotas: {
      name: 'Navotas',
      short: 'Navotas',
      intro: 'Thành phố cảng cá bên vịnh: Navotas East và West, San Jose và San Roque, cùng các khu Tangos và Tanza.',
      keyword: 'Massage tại nhà Navotas',
    },
    valenzuela: {
      name: 'Valenzuela',
      short: 'Valenzuela',
      intro: 'Thành phố phía bắc dọc MacArthur Highway và đường cao tốc NLEX: Malinta và Karuhatan, Dalandanan và Marulas, đến tận Canumay và Lawang Bato.',
      keyword: 'Massage tại nhà Valenzuela',
    },
  },

  // ── 4 个项目：名字和介绍照抄 App 的 vi.ts ──
  // 项目名字和介绍照官网原文（11-15 老板「所有的项目 以 官网为主」），顺序照官网；足底按摩已下架
  services: {
    'deep-tissue-massage': {
      name: 'Massage mô sâu',
      short: 'Mô sâu',
      description: 'Giải tỏa tình trạng căng cơ mãn tính bằng lực ấn mạnh, tập trung đúng điểm, giúp giảm cứng cơ, cải thiện khả năng vận động và làm dịu những cơn đau mỏi sâu.',
    },
    'hot-stone-massage': {
      name: 'Massage đá nóng',
      short: 'Đá nóng',
      description: 'Đá núi lửa ấm kết hợp với massage êm dịu giúp thư giãn cơ căng cứng, cải thiện tuần hoàn, giảm căng thẳng và mang lại cảm giác thư thái sâu lắng.',
    },
    'aromatherapy-massage': {
      name: 'Massage tinh dầu toàn thân thư giãn cao cấp',
      short: 'Tinh dầu',
      description: 'Trải nghiệm vô cùng êm dịu cho các giác quan với tinh dầu thiên nhiên chiết xuất từ thực vật. Những động tác massage rất nhẹ nhàng cùng hương thơm trị liệu giúp tâm trí bình yên, giảm lo âu, nuôi dưỡng làn da và thư giãn sâu hệ thần kinh.',
    },
    'shiatsu-massage': {
      name: 'Massage Shiatsu (không dùng dầu)',
      short: 'Shiatsu',
      description: 'Kỹ thuật massage khô truyền thống của Nhật Bản (không dùng dầu), dùng ngón tay và lòng bàn tay ấn đúng điểm. Giúp giải tỏa sâu những nút thắt cơ khó chịu và khôi phục dòng năng lượng của cơ thể. Lý tưởng cho người thích lực ấn mạnh, sâu mà không muốn cảm giác trơn của dầu.',
    },
    'swedish-massage': {
      name: 'Massage Thụy Điển',
      short: 'Thụy Điển',
      description: 'Massage toàn thân nhẹ nhàng, thư giãn với dầu massage và những động tác vuốt mượt mà, liền mạch. Giúp cải thiện tuần hoàn máu, xua tan căng thẳng hằng ngày và làm dịu tình trạng căng cơ nhẹ. Hoàn hảo để thư giãn trọn vẹn và là lựa chọn tuyệt vời cho người mới bắt đầu.',
    },
    'thai-dry-massage': {
      name: 'Massage Thái toàn thân',
      short: 'Thái',
      description: 'Thường được gọi là “yoga thụ động”, liệu pháp massage chủ động không dùng dầu này kết hợp lực ấn sâu với các động tác kéo giãn và uốn người toàn thân. Giúp giảm cứng khớp, tăng đáng kể độ dẻo dai và giúp bạn tràn đầy năng lượng trở lại.',
    },
  },
  serviceCopy: {
    'swedish-massage': {
      label: 'Thư giãn',
      tagline: 'Động tác xoa vuốt nhẹ nhàng, nhịp nhàng, lực nhẹ đến vừa, giúp toàn thân thư giãn dần.',
      feel: 'Kiểu massage toàn thân kinh điển. Kỹ thuật viên dùng những động tác chậm, đều tay trên toàn thân, giúp bạn thả lỏng dần thay vì ấn sâu.',
      goodFor: ['Thư giãn sau một tuần dài', 'Lần đầu massage tại nhà', 'Khó thả lỏng trước khi ngủ', 'Mỏi mệt chung, không đau chỗ nào cụ thể'],
      prepare: COMMON_PREPARE,
    },
    'deep-tissue-massage': {
      label: 'Thả lỏng cơ căng cứng',
      tagline: 'Lực ấn chậm, chắc vào những chỗ căng cứng.',
      feel: 'Massage toàn thân với lực tay mạnh hơn. Kỹ thuật viên dành nhiều thời gian hơn cho những chỗ bị co cứng — thường là vai, cổ và vùng thắt lưng — và ấn sâu hơn vào đó. Hãy nói lực bạn muốn; cảm giác nên mạnh, nhưng không đau.',
      goodFor: ['Vai gáy cứng vì ngồi bàn giấy', 'Đau lưng sau những chuyến lái xe hay bay dài', 'Cơ vẫn căng sau khi tập luyện', 'Khi thấy massage Thụy Điển quá nhẹ'],
      prepare: COMMON_PREPARE,
    },
    'thai-dry-massage': {
      label: 'Kéo giãn, không dầu',
      tagline: 'Không dùng dầu. Bấm huyệt và kéo giãn, mặc đồ rộng rãi.',
      feel: 'Massage qua lớp quần áo, không dùng dầu. Kỹ thuật viên bấm huyệt dọc cơ thể và giúp bạn kéo giãn nhẹ nhàng, để khi xong bạn thấy cơ thể nhẹ nhõm, dẻo dai và thẳng lưng hơn.',
      goodFor: ['Cảm thấy cứng khắp người', 'Khi bạn muốn mặc nguyên quần áo', 'Không có thời gian tắm sau đó', 'Ngồi văn phòng lâu, hông căng cứng'],
      prepare: ['Mặc quần áo rộng rãi, thoải mái để dễ kéo giãn.', ...COMMON_PREPARE],
    },
    'hot-stone-massage': {
      label: 'Ấm áp, thả lỏng',
      tagline: 'Đá ấm và động tác chậm rãi giúp cơ căng cứng thả lỏng.',
      feel: 'Massage toàn thân kết hợp đá ấm, trơn láng. Hơi ấm giúp cơ căng cứng mềm ra nhanh hơn, nên cảm giác sâu mà không cần ấn mạnh.',
      goodFor: ['Lưng và vai căng cứng', 'Ngồi máy lạnh cả ngày, người lạnh', 'Một buổi tối thư giãn thật chậm', 'Muốn thư giãn sâu mà không cần lực mạnh'],
      prepare: COMMON_PREPARE,
    },
    'aromatherapy-massage': {
      label: 'Tĩnh tâm',
      tagline: 'Tinh dầu thiên nhiên và động tác rất nhẹ nhàng.',
      feel: 'Massage toàn thân chậm rãi, rất nhẹ nhàng với tinh dầu từ thực vật. Lực nhẹ và hương thơm dịu giúp bạn buông bỏ suy nghĩ và dễ ngủ hơn.',
      goodFor: ['Căng thẳng, đầu óc không ngừng nghĩ', 'Khó ngủ', 'Muốn kiểu massage nhẹ nhàng nhất', 'Nghỉ ngơi sau chuyến đi'],
      prepare: COMMON_PREPARE,
    },
    'shiatsu-massage': {
      label: 'Ấn mạnh, không dầu',
      tagline: 'Ấn bằng ngón tay và lòng bàn tay kiểu Nhật, không dùng dầu.',
      feel: 'Massage truyền thống Nhật Bản, làm qua lớp quần áo. Kỹ thuật viên dùng ngón tay và lòng bàn tay ấn dọc cơ thể, giải tỏa những nút cơ cứng đầu mà không cần dầu.',
      goodFor: ['Nút cơ cứng ở cổ và lưng', 'Thích lực ấn mạnh', 'Không muốn dùng dầu', 'Cứng mỏi vì ngồi làm việc'],
      prepare: ['Mặc quần áo rộng, thoải mái.', ...COMMON_PREPARE],
    },
  },
  serviceCopyFallback: {
    label: '',
    tagline: 'Massage chuyên nghiệp, ngay tại chỗ của bạn.',
    feel: 'Kỹ thuật viên mang theo những gì cần thiết và làm theo nhịp của bạn.',
    goodFor: ['Thư giãn tại nhà', 'Xua tan căng thẳng thường ngày'],
    prepare: COMMON_PREPARE,
  },

  // ── 技师页 ──
  therapists: {
    footerLink: 'Kỹ thuật viên',
    indexMetaTitle: 'Kỹ thuật viên massage tại nhà ở Metro Manila',
    indexMetaDesc: (n) =>
      `${n} kỹ thuật viên massage đã được xác minh ở Metro Manila đến tận căn hộ, nhà riêng hoặc khách sạn của bạn. Xem ảnh, dịch vụ và đánh giá, rồi đặt lịch trên ứng dụng EasyGoSpa.`,
    crumb: 'Kỹ thuật viên',
    indexEyebrow: 'Kỹ thuật viên · Metro Manila',
    indexTitle: 'Kỹ thuật viên massage *đã được xác minh*',
    indexLead: 'Mọi kỹ thuật viên ở đây đều đã qua kiểm tra giấy tờ và duyệt hồ sơ. Chọn một người trên ứng dụng EasyGoSpa và chỉ người đó nhận được đơn của bạn.',
    areaTitle: (name) => `Kỹ thuật viên có thể đến *${name}*`,
    areaText: 'Kỹ thuật viên đã được xác minh có phạm vi di chuyển bao gồm khu vực này. Ứng dụng kiểm tra địa chỉ chính xác của bạn trước khi đặt.',
    seeAll: 'Xem tất cả kỹ thuật viên',
    isNew: 'Mới',
    reviewCount: (n) => `${n} đánh giá`,
    doneLabel: 'đơn đã hoàn thành',
    levels: { gold: 'Vàng', silver: 'Bạc' },
    rangeLabel: 'phạm vi di chuyển',
    joinedLabel: 'tham gia EasyGoSpa',
    photoAlt: (name) => `${name}, kỹ thuật viên massage EasyGoSpa`,
    profileMetaTitle: (name, place) => `${name} – Kỹ thuật viên massage tại nhà${place ? `, ${place}` : ''}`,
    profileMetaDesc: (name, treatments, from) =>
      `${name} là kỹ thuật viên massage đã được xác minh của EasyGoSpa, phục vụ ${treatments} tại căn hộ, nhà riêng hoặc khách sạn của bạn ở Metro Manila.${from ? ` Từ ${from}.` : ''} Đặt lịch trên ứng dụng, thanh toán online hoặc trả tiền mặt khi kỹ thuật viên đến.`,
    profileEyebrow: 'Kỹ thuật viên đã được xác minh · Metro Manila',
    verified: 'Đã kiểm tra giấy tờ · Hồ sơ được đội ngũ duyệt',
    aboutTitle: (name) => `Về ${name}`,
    treatmentsTitle: 'Dịch vụ và giá',
    treatmentsText: 'Cùng giá với mọi kỹ thuật viên EasyGoSpa. Ứng dụng hiển thị tổng tiền đầy đủ trước khi bạn xác nhận.',
    bookTitle: (name) => `Đặt lịch với ${name}`,
    bookSteps: (name) => [
      { title: 'Mở EasyGoSpa', text: `Tìm ${name} trong danh sách kỹ thuật viên gần bạn.` },
      { title: 'Chọn dịch vụ và giờ', text: 'Đặt ngay bây giờ, hoặc chọn giờ trong hôm nay hay ngày mai. Xem đầy đủ giá trước.' },
      { title: 'Online hoặc tiền mặt', text: `Chỉ ${name} nhận được đơn của bạn. Thanh toán online khi đặt lịch, hoặc trả tiền mặt khi họ đến.` },
    ],
    reviewsTitle: 'Đánh giá của khách hàng',
    noReviews: 'Chưa có đánh giá. Đánh giá sẽ hiển thị ở đây sau buổi massage đầu tiên.',
    tags: { skilled: 'Tay nghề giỏi', on_time: 'Đúng giờ', pressure_right: 'Lực vừa đủ', relaxing: 'Rất thư giãn', friendly: 'Thân thiện', clean: 'Sạch sẽ gọn gàng', book_again: 'Sẽ đặt lịch lại' },
    others: 'Kỹ thuật viên khác',
    ldJob: 'Kỹ thuật viên massage',
  },

  // ── 首页 ──
  home: {
    metaTitle: 'Massage tại nhà ở Metro Manila | Ứng dụng EasyGoSpa',
    metaDesc: 'Kỹ thuật viên massage đã được xác minh đến tận căn hộ, nhà riêng hoặc khách sạn của bạn ở Metro Manila, 24/7. Xem giá, đặt lịch trên ứng dụng EasyGoSpa, thanh toán online hoặc trả tiền mặt khi kỹ thuật viên đến nơi.',
    ogDesc: 'Kỹ thuật viên đã được xác minh đến tận căn hộ, nhà riêng hoặc khách sạn, 24/7. Đặt qua ứng dụng, thanh toán online hoặc trả tiền mặt khi kỹ thuật viên đến.',
    factsAria: 'Vì sao chọn EasyGoSpa',
    facts: (v) => [
      { big: `Từ ${v.cheapest}`, small: `massage ${v.minutes} phút` },
      { big: 'Online hoặc tiền mặt', small: 'QR Ph, GCash, Maya hoặc tiền mặt khi đến' },
      { big: 'Phục vụ 24/7', small: 'đặt ngay hoặc chọn giờ' },
      { big: `Tối đa ${v.maxKm} km`, small: 'kỹ thuật viên gần bạn' },
    ],
    needTitle: 'Hôm nay cơ thể bạn cần gì?',
    needText: 'Cùng giá với ứng dụng EasyGoSpa.',
    statement: 'Kẹt xe cứ để ngoài kia.',
    statementText: 'Kỹ thuật viên đến tận căn hộ, nhà riêng hoặc khách sạn của bạn.',
    scenesTitle: 'Dành cho những ngày như thế này',
    scenes: [
      { title: 'Sau một tuần dài', text: 'Đi lại cả tuần, đôi chân đã mỏi nhừ. Cứ ngồi nghỉ, để buổi massage tự tìm đến bạn.' },
      { title: 'Khi bạn không thể ra ngoài', text: 'Con đã ngủ, hoặc đơn giản là bạn muốn ở nhà.' },
      { title: 'Đang ở khách sạn', text: 'Đặt lịch đến phòng sau chuyến bay hay một ngày họp dài.' },
    ],
    compareTitle: 'Không giống buổi đi spa *quen thuộc*',
    compareSpa: 'Đi spa',
    compareUs: 'EasyGoSpa',
    compare: [
      { row: 'Di chuyển', spa: 'Kẹt xe và tìm chỗ đỗ', us: 'Kỹ thuật viên đến chỗ bạn' },
      { row: 'Ở đâu', spa: 'Phòng ở spa', us: 'Căn hộ, nhà riêng hoặc khách sạn của bạn' },
      { row: 'Sau khi massage', spa: 'Lại phải về nhà', us: 'Bạn đã ở nhà rồi' },
      { row: 'Thanh toán', spa: 'Tại quầy', us: 'Online trên ứng dụng, hoặc tiền mặt khi đến' },
    ],
    firstTitle: 'Lần đặt lịch đầu tiên',
    first: [
      { title: 'Đặt lịch trên ứng dụng', text: 'Chọn kỹ thuật viên, dịch vụ và giờ. Xem đầy đủ giá trước.' },
      { title: 'Báo lễ tân hoặc bảo vệ', text: 'Một số tòa nhà yêu cầu bạn báo trước với lễ tân hoặc bảo vệ ở sảnh là có khách đến.' },
      { title: 'Kỹ thuật viên đến nơi', text: 'Họ mang theo những gì cần cho buổi massage.' },
      { title: 'Online hoặc tiền mặt', text: 'Thanh toán online khi đặt lịch, hoặc trả cho kỹ thuật viên khi họ đến nơi.' },
    ],
    proTitle: 'Chỉ massage chuyên nghiệp',
    proText: 'EasyGoSpa chỉ cung cấp massage thư giãn và chăm sóc sức khỏe. Không có bất kỳ dịch vụ nào khác.',
    /** 各块标题上面的小胶囊（11-15 照 easygospa.com 的模版加的） */
    pills: {
      massage: 'Các gói massage',
      stats: 'Metro Manila · 24/7',
      needs: 'Chọn kiểu massage',
      places: 'Tại chỗ của bạn',
      compare: 'Tại nhà hay spa',
      cost: 'Giá rõ ràng',
      first: 'Lần đầu?',
      standard: 'Massage tại nhà chuyên nghiệp',
    },
    /** 「身体需要什么」卡片下面那行 */
    more: 'Xem chi tiết',
    /** 手机上每块标题右边那个「全部 ›」 */
    all: 'Xem tất cả',
  },

  // ── 地区总页 ──
  areasIndex: {
    metaTitle: 'Massage tại nhà ở Metro Manila – 17 khu vực',
    metaDesc: (areaList, cheapest) => `Massage tại nhà ở ${areaList}, 24/7. Từ ${cheapest}, thanh toán online hoặc trả tiền mặt khi kỹ thuật viên đến. Đặt lịch trên ứng dụng EasyGoSpa.`,
    crumb: 'Khu vực',
    facts: (v) => [
      { big: `Từ ${v.cheapest}`, small: `massage ${v.minutes} phút` },
      { big: `${v.count} khu vực`, small: 'khắp Metro Manila' },
      { big: 'Online hoặc tiền mặt', small: 'QR Ph, GCash, Maya hoặc tiền mặt khi đến' },
      { big: 'Phục vụ 24/7', small: 'đặt ngay hoặc chọn giờ' },
    ],
    ldListName: 'Các khu vực massage tại nhà ở Metro Manila',
    eyebrow: 'Khu vực · Metro Manila',
    title: 'Massage tại nhà khắp *Metro Manila*',
    lead: 'Mười bảy thành phố và thị trấn, một ứng dụng. Chọn khu vực của bạn để xem chi phí, cách một buổi massage diễn ra và những khu mà kỹ thuật viên đến được.',
    pick: 'Chọn khu vực của bạn',
    faqTitle: 'Câu hỏi về khu vực phục vụ',
  },

  // ── 各区页（17 个区同一套） ──
  area: {
    metaTitle: (name, keyword) => keyword || `Massage tại nhà ${name}`,
    metaDesc: (name, cheapest) =>
      `Massage tại nhà ở ${name} từ ${cheapest}, 24/7. Kỹ thuật viên đã được xác minh đến tận căn hộ, nhà riêng hoặc khách sạn; thanh toán online hoặc trả tiền mặt khi kỹ thuật viên đến. Đặt lịch trên ứng dụng EasyGoSpa.`,
    facts: (v) => [
      { big: `Từ ${v.cheapest}`, small: `massage ${v.minutes} phút` },
      { big: `Phí di chuyển ${v.firstFee}`, small: `trong phạm vi ${v.firstKm} km, tối đa ${v.lastFee} trong phạm vi ${v.maxKm} km` },
      { big: 'Online hoặc tiền mặt', small: 'QR Ph, GCash, Maya hoặc tiền mặt khi đến' },
      { big: 'Phục vụ 24/7', small: 'đặt ngay, hoặc chọn giờ hôm nay hay ngày mai' },
    ],
    homes: { 'condo-hotel': 'căn hộ hoặc phòng khách sạn', 'condo-house': 'căn hộ hoặc nhà riêng', 'house-condo': 'nhà riêng hoặc căn hộ' },
    stepBook: (short) => ({ title: 'Đặt lịch trên ứng dụng', text: `Chọn một kỹ thuật viên đến được địa chỉ của bạn ở ${short}, một dịch vụ và giờ hẹn. Xem đầy đủ giá trước.` }),
    stepHouse: { title: 'Giúp họ tìm đường', text: 'Ghi cổng, tên đường hoặc điểm mốc vào phần ghi chú địa chỉ. Chỉ kỹ thuật viên của bạn nhìn thấy.' },
    stepLobby: { title: 'Báo lễ tân hoặc bảo vệ', text: 'Một số tòa nhà yêu cầu bạn báo trước với lễ tân hoặc bảo vệ ở sảnh là có khách đến. Số phòng hoặc số căn hộ ghi vào phần ghi chú địa chỉ.' },
    stepArrive: { title: 'Kỹ thuật viên đến nơi', text: 'Họ mang theo những gì cần cho buổi massage. Bạn chỉ cần một chỗ để nằm.' },
    stepPay: { title: 'Online hoặc tiền mặt', text: 'Trả đúng số tiền hiển thị trong ứng dụng — online khi đặt lịch, hoặc tiền mặt khi kỹ thuật viên đến nơi. Không bắt buộc tip.' },
    coverQ: (name) => `Có phục vụ toàn bộ ${name} không?`,
    coverA: (maxKm) =>
      `Mỗi kỹ thuật viên tự đặt phạm vi di chuyển, tối đa ${maxKm} km tính từ nơi họ xuất phát, nên còn tùy ai đang làm việc gần bạn. Nhập địa chỉ vào ứng dụng, ứng dụng sẽ cho bạn thấy chính xác ai có thể đến.`,
    ldNameSuffix: (name) => ` ở ${name}`,
    eyebrow: (name) => `Massage tại nhà · ${name}`,
    title: (name) => `Massage tại nhà ở *${name}*`,
    lead: (intro, homes) => `${intro} Kỹ thuật viên đã được xác minh đến tận ${homes} của bạn. Xem đầy đủ giá trên ứng dụng; thanh toán online khi đặt lịch hoặc trả tiền mặt khi họ đến nơi.`,
    whereTitle: (name) => `Phục vụ những đâu ở *${name}*`,
    whereText: (maxKm) => `Kỹ thuật viên di chuyển tối đa ${maxKm} km tính từ nơi xuất phát. Ứng dụng kiểm tra địa chỉ chính xác của bạn và cho biết ai có thể đến.`,
    edgeText: (maxKm) => `Khu vực này nằm ở rìa phạm vi phục vụ: mỗi kỹ thuật viên di chuyển tối đa ${maxKm} km tính từ nơi xuất phát. Hãy nhập địa chỉ trong ứng dụng trước; nếu hiện chưa có ai đến được, ứng dụng sẽ báo cho bạn trước khi đặt lịch.`,
    placesNote: (name) => `Các khu và phường ở ${name}, theo tên trên OpenStreetMap:`,
    nearby: 'Khu vực lân cận',
    pricesTitle: (short) => `Bảng giá ở ${short}`,
    pricesText: 'Giống nhau ở mọi nơi trong Metro Manila, và giống trong ứng dụng. Massage Thụy Điển và massage mô sâu là massage toàn thân. Chỉ phí di chuyển thay đổi theo khoảng cách.',
    firstTitle: (short) => `Lần đặt lịch đầu tiên ở ${short}`,
    faqTitle: (short) => `Câu hỏi về ${short}`,
    otherAreas: 'Khu vực khác',
    getTitle: (short) => `Tải EasyGoSpa để đặt lịch ở ${short}`,
    localTitle: (name) => `Quanh *${name}*`,
    spotsText: (name) => `Khách sạn, chung cư và địa danh ở ${name} (tên theo OpenStreetMap). Mỗi khách sạn và tòa nhà có quy định riêng về khách đến thăm.`,
    hotelsLabel: 'Khách sạn',
    homesLabel: 'Chung cư và nhà ở',
    placesLabel: 'Trung tâm thương mại và địa danh',
    tipsTitle: (short) => `Trước khi kỹ thuật viên đến ${short}`,
    distTitle: (short) => `Từ ${short} đến các khu lân cận`,
    distNote: 'Khoảng cách đường thẳng giữa trung tâm các khu.',
    km: (km) => `${km} km`,
    pricesLine: (cheapest, minutes) => `Massage ${minutes} phút từ ${cheapest}, cùng một giá trên toàn Metro Manila. Chỉ phí đi lại thay đổi theo khoảng cách.`,
    pricesLink: 'Xem tất cả giá',
    servicesLink: 'Xem tất cả dịch vụ',
  },

  // ── 项目总页 ──
  massage: {
    metaTitle: 'Các loại massage tại nhà và bảng giá – Metro Manila',
    metaDesc: (shortNames, cheapest) =>
      `Massage tại nhà khắp Metro Manila: ${shortNames.join(', ')}. Từ ${cheapest}, 24/7. Mọi kỹ thuật viên cùng một giá; thanh toán online hoặc trả tiền mặt khi kỹ thuật viên đến.`,
    crumb: 'Massage',
    facts: (v) => [
      { big: `${v.count} loại massage`, small: 'tất cả đều tại nhà' },
      { big: `Từ ${v.cheapest}`, small: `massage ${v.minutes} phút` },
      { big: 'Cùng một giá', small: 'với mọi kỹ thuật viên' },
      { big: 'Phục vụ 24/7', small: 'đặt ngay hoặc chọn giờ' },
    ],
    eyebrow: 'Dịch vụ · Metro Manila',
    title: 'Mọi loại massage, *một bảng giá*',
    lead: 'Massage mô sâu, đá nóng, tinh dầu, Shiatsu, Thụy Điển và Thái, tất cả đều tại nhà. Mọi kỹ thuật viên cùng một giá, và bạn thấy tổng tiền trước khi xác nhận.',
    needTitle: 'Hôm nay cơ thể bạn cần gì?',
    needText: 'Chọn nhu cầu, xem loại massage phù hợp và giá. Massage Thụy Điển và massage mô sâu là massage toàn thân.',
    priceTitle: 'Bảng giá',
    priceText: 'Theo dịch vụ và thời lượng, giống trong ứng dụng.',
    costText: 'Giá massage cộng phí di chuyển, thêm phụ phí ban đêm sau nửa đêm.',
  },

  // ── 各项目页 ──
  service: {
    metaTitle: (id, name, price, minutes) =>
      id === 'thai-dry-massage' ? `Massage Thái tại nhà (không dầu) ${price} / ${minutes} phút – Metro Manila`
      : name.length > 32 ? `${name} ${price} / ${minutes} phút – tại nhà, Metro Manila`
      : `${name} tại nhà ${price} / ${minutes} phút – Metro Manila`,
    metaDesc: (tagline, price, minutes) =>
      `${tagline} Từ ${price} cho ${minutes} phút, 24/7. Kỹ thuật viên đã được xác minh đến tận căn hộ, nhà riêng hoặc khách sạn của bạn; thanh toán online hoặc trả tiền mặt khi kỹ thuật viên đến.`,
    crumb: 'Massage',
    factSmall: (minutes) => `${minutes} phút`,
    steps: (short) => [
      { title: 'Chọn kỹ thuật viên', text: `Mở ứng dụng, chọn một kỹ thuật viên gần bạn có cung cấp ${short}, và chọn thời lượng.` },
      { title: 'Đến ngay hoặc chọn giờ', text: 'Đặt ngay bây giờ, hoặc chọn một giờ trong hôm nay hay ngày mai, sớm nhất sau 1 tiếng.' },
      { title: 'Kỹ thuật viên đến nơi', text: 'Họ mang theo những gì cần thiết. Hãy nói lực bạn thích.' },
      { title: 'Online hoặc tiền mặt', text: 'Trả đúng số tiền hiển thị trong ứng dụng — online khi đặt lịch, hoặc tiền mặt khi họ đến nơi.' },
    ],
    eyebrow: 'Massage tại nhà · Metro Manila',
    title: (name) => `${name} *tại nhà*`,
    lead: (tagline, threeAreas) => `${tagline} Kỹ thuật viên đã được xác minh đến tận căn hộ, nhà riêng hoặc khách sạn của bạn ở ${threeAreas} và khắp Metro Manila.`,
    feelTitle: 'Cảm giác thế nào',
    goodFor: 'Phù hợp khi',
    prepare: 'Cần chuẩn bị gì',
    costTitle: (short) => `${short} giá bao nhiêu?`,
    costText: 'Giá massage cộng phí di chuyển, thêm phụ phí ban đêm sau nửa đêm. Ứng dụng hiển thị đúng tổng tiền này trước khi bạn xác nhận.',
    allTitle: 'Tất cả dịch vụ',
    allText: 'Mọi kỹ thuật viên cùng một giá, ở mọi nơi trong Metro Manila.',
    others: 'Các loại massage khác',
    bookingTitle: (short) => `Đặt ${short} tại nhà`,
    areasChips: (name) => `${name} tại nhà ở`,
  },

  // ── 价格页 ──
  prices: {
    metaTitle: 'Bảng giá massage tại nhà – Metro Manila',
    metaDesc: (v) =>
      `Massage 60 phút từ ${v.cheapest}. Phí di chuyển từ ${v.firstFee} đến ${v.lastFee} tùy khoảng cách, phụ phí ban đêm ${v.nightFee} từ ${v.nightFrom}. Mọi kỹ thuật viên cùng một giá. Thanh toán online hoặc trả tiền mặt khi đến nơi.`,
    crumb: 'Bảng giá',
    fees: (v) => [
      { title: 'Phí di chuyển', text: `Tùy vào khoảng cách giữa kỹ thuật viên và bạn: ${v.travelLine}. Xa hơn ${v.maxKm} km, ứng dụng sẽ không ghép bạn với kỹ thuật viên.` },
      { title: 'Phụ phí ban đêm', text: `Buổi massage bắt đầu ${v.nightWindow} sẽ được cộng thêm ${v.nightFee}. Với đơn hẹn giờ, tính theo giờ bắt đầu bạn đã chọn.` },
      { title: 'Không bắt buộc tip', text: 'Bạn trả đúng số tiền hiển thị trong ứng dụng — online khi đặt lịch, hoặc tiền mặt khi kỹ thuật viên đến nơi. Không cộng thêm gì sau đó.' },
      { title: 'Thêm trong lúc massage', text: 'Bạn và kỹ thuật viên đều có thể thêm giờ hoặc thêm dịch vụ trong ứng dụng, tính theo bảng giá của ứng dụng. Chỉ được thêm khi bên kia đồng ý. Phần thêm có thể thanh toán trực tuyến hoặc bằng tiền mặt khi kết thúc.' },
    ],
    eyebrow: 'Bảng giá · Metro Manila',
    title: '*Bảng giá* massage tại nhà',
    lead: 'Mọi mức giá trên trang này đều lấy trực tiếp từ ứng dụng EasyGoSpa và giống nhau với mọi kỹ thuật viên. Tổng tiền bạn thấy trong ứng dụng là số tiền bạn trả — online khi đặt lịch, hoặc tiền mặt khi kỹ thuật viên đến nơi. Thanh toán online không mất thêm phí.',
    massageTitle: 'Giá massage',
    massageText: 'Theo dịch vụ và thời lượng. Chọn buổi dài hơn trong ứng dụng nếu bạn muốn massage kỹ hơn một vùng.',
    feesTitle: 'Những gì được cộng thêm, và những gì không',
    totalTitle: 'Tính tổng tiền',
    totalText: 'Chọn loại massage, khoảng cách tới kỹ thuật viên và giờ bắt đầu.',
    faqTitle: 'Câu hỏi về thanh toán',
  },

  // ── 酒店页 ──
  hotel: {
    metaTitle: 'Massage tại khách sạn ở Makati, BGC, Pasay và Manila – đến tận phòng',
    metaDesc: (v) =>
      `Kỹ thuật viên đã được xác minh đến tận phòng khách sạn của bạn ở Makati, BGC, Pasay hoặc Manila, 24/7. Từ ${v.cheapest}, phụ phí ban đêm ${v.nightFee} từ ${v.nightFrom}. Đặt lịch trên ứng dụng EasyGoSpa, thanh toán online hoặc trả tiền mặt khi kỹ thuật viên đến.`,
    crumb: 'Massage tại khách sạn',
    areas: {
      makati: 'Khách sạn cho khách công tác và căn hộ dịch vụ quanh Ayala và Makati Avenue.',
      'bgc-taguig': 'Các khách sạn mới ở Bonifacio Global City và McKinley.',
      pasay: 'Khách sạn ven vịnh ở Mall of Asia và ở Newport City cạnh sân bay.',
      manila: 'Malate và Ermita dọc Roxas Boulevard, cùng các khách sạn lâu đời ở trung tâm.',
      paranaque: 'Các khách sạn nghỉ dưỡng ở Entertainment City và khách sạn sân bay.',
    },
    facts: (v) => [
      { big: `Từ ${v.cheapest}`, small: `massage ${v.minutes} phút` },
      { big: 'Online hoặc tiền mặt', small: 'QR Ph, GCash, Maya hoặc tiền mặt khi đến' },
      { big: 'Phục vụ 24/7', small: 'sau chuyến bay hay một ngày dài' },
      { big: `Tối đa ${v.maxKm} km`, small: 'kỹ thuật viên gần khách sạn của bạn' },
    ],
    steps: [
      { title: 'Đặt lịch đến phòng', text: 'Chọn kỹ thuật viên và dịch vụ. Ghi tên khách sạn và số phòng vào phần ghi chú địa chỉ; chỉ kỹ thuật viên của bạn nhìn thấy.' },
      { title: 'Báo cho lễ tân', text: 'Một số khách sạn yêu cầu khách đăng ký người đến thăm. Báo trước với lễ tân để kỹ thuật viên không phải chờ ở cửa.' },
      { title: 'Kỹ thuật viên đến nơi', text: 'Họ mang theo những gì cần cho buổi massage. Giường trong phòng là đủ.' },
      { title: 'Online hoặc tiền mặt', text: 'Trả đúng số tiền hiển thị trong ứng dụng — online khi đặt lịch, hoặc tiền mặt khi họ đến nơi. Không bắt buộc tip.' },
    ],
    ldNameSuffix: ' tại phòng khách sạn',
    eyebrow: 'Khách sạn và căn hộ dịch vụ · Metro Manila',
    title: 'Massage tại khách sạn ở Makati, BGC, Pasay và Manila, *ngay trong phòng*',
    lead: 'Bạn đang ở Makati, BGC, Pasay hay khu ven vịnh? Kỹ thuật viên đã được xác minh đến tận phòng khách sạn của bạn. Xem đầy đủ giá trên ứng dụng; thanh toán online khi đặt lịch hoặc trả tiền mặt khi họ đến nơi.',
    howTitle: 'Cách đặt ở khách sạn',
    areasTitle: 'Các khu khách sạn chúng tôi đến',
    areasText: (maxKm) => `Kỹ thuật viên di chuyển tối đa ${maxKm} km. Ứng dụng cho bạn biết ai có thể đến khách sạn của bạn.`,
    lateTitle: 'Hạ cánh muộn?',
    lateText: (nightWindow, nightFee) => `Phục vụ 24/7. Buổi massage bắt đầu ${nightWindow} sẽ được cộng thêm phụ phí ban đêm ${nightFee}, hiển thị rõ trước khi bạn xác nhận.`,
    faqTitle: 'Câu hỏi của khách lưu trú',
    getTitle: 'Tải EasyGoSpa trước khi hạ cánh',
  },

  // ── 问答总页 ──
  faqPage: {
    metaTitle: 'Hỏi đáp về massage tại nhà – Đặt lịch, giá, kỹ thuật viên',
    metaDesc: 'Cách đặt lịch, chi phí, cách thanh toán, kỹ thuật viên là ai và họ đến những đâu. Mọi điều cần biết trước buổi massage tại nhà đầu tiên với EasyGoSpa ở Metro Manila.',
    crumb: 'Hỏi đáp',
    eyebrow: 'Hỏi đáp · EasyGoSpa',
    title: 'Massage tại nhà: mọi điều cần biết trước khi *đặt lịch*',
    lead: 'Câu trả lời ngắn gọn, cùng quy định như trong ứng dụng. Nếu không thấy câu hỏi của bạn, khi đã có đơn bạn có thể liên hệ bộ phận hỗ trợ ngay trong ứng dụng.',
  },

  // ── 关于我们 ──
  about: {
    metaTitle: 'Về EasyGoSpa – Ứng dụng massage tại nhà ở Metro Manila',
    metaDesc: (company) =>
      `EasyGoSpa là ứng dụng massage tại nhà ở Metro Manila, do ${company} vận hành, đã đăng ký với SEC. Kỹ thuật viên đã được xác minh, một bảng giá chung, thanh toán online hoặc trả tiền mặt khi kỹ thuật viên đến.`,
    crumb: 'Về chúng tôi',
    ldName: 'Về EasyGoSpa',
    facts: (reg) => [
      { big: 'Đã đăng ký SEC', small: `Số đăng ký ${reg}` },
      { big: 'Một bảng giá', small: 'giống nhau với mọi kỹ thuật viên' },
      { big: 'Online hoặc tiền mặt', small: 'QR Ph, GCash, Maya hoặc tiền mặt khi đến' },
      { big: '10h – 23h', small: 'Hỗ trợ qua WhatsApp, điện thoại hoặc email' },
    ],
    steps: [
      { title: 'Đăng ký trên ứng dụng', text: 'Kỹ thuật viên đăng ký trên chính ứng dụng EasyGoSpa mà bạn dùng để đặt lịch.' },
      { title: 'Kiểm tra giấy tờ thủ công', text: 'Giấy tờ tùy thân Philippines còn hiệu lực, mặt trước và mặt sau, kèm một ảnh selfie. Đội ngũ của chúng tôi kiểm tra thủ công từng hồ sơ.' },
      { title: 'Một tấm ảnh thật', text: 'Mỗi kỹ thuật viên tải lên một tấm ảnh rõ nét của chính mình. Chúng tôi làm thành ảnh hồ sơ theo phong cách EasyGoSpa, để bạn biết ai sẽ đến.' },
      { title: 'Được duyệt mới nhận đơn', text: 'Chỉ kỹ thuật viên đã được duyệt và có ảnh hồ sơ mới có thể bắt đầu nhận đơn.' },
    ],
    promises: [
      { title: 'Bạn chọn người đến', text: 'Chỉ kỹ thuật viên bạn chọn mới nhận được đơn của bạn.' },
      { title: 'Biết giá trước khi xác nhận', text: 'Giá dịch vụ, phí di chuyển và phụ phí ban đêm đều hiển thị trước.' },
      { title: 'Online hoặc tiền mặt', text: 'QR Ph, GCash, Maya hoặc tiền mặt khi đến. Bạn tự chọn mỗi lần đặt.' },
      { title: 'Đánh giá đáng tin cậy', text: 'Mỗi đơn chỉ một đánh giá, và kỹ thuật viên không biết ai đã viết.' },
    ],
    details: {
      company: 'Công ty',
      reg: 'Số đăng ký SEC',
      office: 'Địa chỉ đăng ký',
      phone: 'Điện thoại và WhatsApp',
      whatsapp: 'Nhắn tin qua WhatsApp',
      email: 'Email',
      hours: 'Giờ hỗ trợ',
      hoursValue: '10 giờ sáng – 11 giờ đêm, mỗi ngày',
      follow: 'Theo dõi chúng tôi',
    },
    eyebrow: 'Về EasyGoSpa · Metro Manila',
    title: 'Về *EasyGoSpa*',
    lead: 'EasyGoSpa là ứng dụng massage tại nhà ở Metro Manila. Bạn chọn một kỹ thuật viên đã được xác minh trên ứng dụng, xem đầy đủ giá trước, và thanh toán online khi đặt lịch hoặc trả tiền mặt khi họ đến căn hộ, nhà riêng hoặc khách sạn của bạn.',
    whatTitle: 'Chúng tôi làm gì',
    nameList: (names) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} hoặc ${names[names.length - 1]}` : names[0]),
    minuteList: (minutes) => (minutes.length > 1 ? `${minutes.slice(0, -1).join(', ')} hoặc ${minutes[minutes.length - 1]} phút` : `${minutes[0]} phút`),
    what1: (names, minutes) =>
      `EasyGoSpa đưa kỹ thuật viên massage đến tận chỗ bạn. Bạn có thể đặt ngay, hoặc hẹn một giờ trong hôm nay hay ngày mai. Chọn ${names}, thời lượng ${minutes}.`,
    what2: 'Giá được định theo dịch vụ và thời lượng, giống nhau với mọi kỹ thuật viên. Chỉ phí di chuyển thay đổi theo khoảng cách. Ứng dụng hiển thị đầy đủ tổng tiền trước khi bạn xác nhận, bạn trả đúng số đó, online hoặc tiền mặt, và không bắt buộc tip.',
    what3: 'EasyGoSpa chỉ cung cấp massage thư giãn và chăm sóc sức khỏe. Không có bất kỳ dịch vụ nào khác.',
    seeLinks: ['Xem các dịch vụ', ' hoặc ', 'bảng giá đầy đủ', '.'],
    whereTitle: 'Khu vực phục vụ',
    whereText: (maxKm) => `Mỗi kỹ thuật viên di chuyển tối đa ${maxKm} km tính từ nơi xuất phát. Ứng dụng kiểm tra địa chỉ chính xác của bạn và cho biết ai có thể đến.`,
    joinTitle: 'Kỹ thuật viên tham gia như thế nào',
    joinText: 'Mọi kỹ thuật viên đều qua cùng các bước trước khi bạn có thể đặt lịch với họ.',
    promisesTitle: 'Điều bạn có thể tin tưởng',
    detailsTitle: 'Thông tin công ty',
    more: 'Thêm',
    questions: 'Hỏi đáp',
    terms: 'Điều khoản',
    privacy: 'Quyền riêng tư',
    refunds: 'Hoàn tiền',
  },
}

export default vi
