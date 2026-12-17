// 每个区自己的内容（11-20 老板「照你改的做」）：区页原来八九成文字是同一个模板，谷歌抓了不收。
// 这里放只属于这个区的真东西：
//   SPOTS —— 这个区常见的酒店、公寓楼、商场和地标名字。全部在 OpenStreetMap 上查得到（11-20 拉的），
//             只写「常见的上门地址」，不写「合作」；酒店各家规矩不一样，页面上统一提醒先跟前台说。
//   AREA_LOCAL_EN —— 英文的区介绍、上门注意事项、本区问答。其他六种语言在各自字典的 areaLocal 里（11-20 全部写齐）。
// 规矩：只写地理和我们自己规矩里站得住的话；不写技师人数、不编评价、不写「合作酒店」。

export type AreaSpots = {
  hotels: string[]
  homes: string[]
  places: string[]
}

export type AreaLocalWords = {
  /** 两三句：这个区是什么样的地方 */
  about: string
  /** 在这个区上门前要注意的事（两三条） */
  tips: string[]
  /** 这个区专属的问答（三条） */
  faqs: { q: string; a: string }[]
}

export const AREA_SPOTS: Record<string, AreaSpots> = {
  makati: {
    hotels: ['Raffles Makati', 'Fairmont Makati', 'Makati Shangri-La', 'Dusit Thani Manila', 'Holiday Inn & Suites Makati', 'Ascott Makati', 'Discovery Primea'],
    homes: ['Edades Tower', 'The Proscenium Residences', 'One Legaspi Park', 'Garden Towers', 'Trump Tower at Century City', 'One Central', 'Two Central', 'Somerset Central Salcedo'],
    places: ['Greenbelt', 'Glorietta', 'Power Plant Mall', 'Circuit Lane', 'Century City Mall', 'Makati Medical Center'],
  },
  'bgc-taguig': {
    hotels: ['Grand Hyatt Manila', 'Shangri-La The Fort', 'Seda BGC', 'Ascott Bonifacio Global City', 'F1 Hotel Manila'],
    homes: ['Serendra', 'Uptown Parksuites', 'Forbeswood Parklane', 'Pacific Plaza Towers', 'Park Triangle Residences', 'The Verve Residences', 'Avida Towers 9th Avenue', 'One McKinley Place'],
    places: ['Bonifacio High Street', 'Market! Market!', 'SM Aura', 'Venice Grand Canal Mall', 'Mitsukoshi BGC', "St. Luke's Medical Center Global City"],
  },
  pasay: {
    hotels: ['Conrad Manila', 'Hilton Manila', 'Sheraton Manila Hotel', 'Manila Marriott Hotel', 'Hotel Okura Manila', 'Belmont Hotel', 'Savoy Hotel Manila', 'Hotel Jen Manila'],
    homes: ['Shore Residences', 'Sea Residences', 'Shell Residences'],
    places: ['SM Mall of Asia', 'Newport Mall', 'Metro Point Mall', 'Adventist Medical Center Manila'],
  },
  manila: {
    hotels: ['The Manila Hotel', 'Diamond Hotel', 'Century Park Hotel', 'Bayview Park Hotel', 'Admiral Hotel', 'Hotel Lucky Chinatown', 'Hotel Benilde'],
    homes: ['Illumina Residences Manila', 'Torre de Manila', 'Pacific Skyloft Residences', 'Avida Towers San Lazaro', 'San Lazaro Residences'],
    places: ['Robinsons Manila', 'SM City Manila', 'Lucky Chinatown Mall', 'University of Santo Tomas', 'De La Salle University Manila', 'Philippine General Hospital'],
  },
  mandaluyong: {
    hotels: ['EDSA Shangri-La Hotel', 'Novotel Suites Manila', 'Lancaster Hotel', 'Go Hotels Mandaluyong'],
    homes: ['Light Residences', 'Flair Towers', 'Axis Residences', 'Pioneer Heights', 'Wack Wack Twin Towers', 'Paloverde Tower'],
    places: ['SM Megamall', 'Shangri-La Plaza', 'The Podium', 'Starmall EDSA-Shaw', 'ACE Medical Center Mandaluyong'],
  },
  pasig: {
    hotels: ['Marco Polo Ortigas', 'Discovery Suites', 'Joy~Nostalg Hotel & Suites'],
    homes: ['The Grove by Rockwell', 'Lumiere Residences', 'Prisma Residences', 'Sheridan Towers', 'The Royalton', 'Valle Verde Terraces'],
    places: ['Estancia Mall', 'Tiendesitas', 'Kapitolyo', 'The Medical City', 'University of Asia & the Pacific'],
  },
  'quezon-city': {
    hotels: ['Novotel Manila Araneta City', 'Seda Vertis North', 'Crowne Plaza Manila Galleria', 'Luxent Hotel', 'Sequoia Hotel', 'Microtel UP Technohub'],
    homes: ['Trees Residences', 'Grass Residences', 'Avida Towers Cloverleaf', 'The Magnolia Residences', 'High Park Vertis', 'Princeton Residences'],
    places: ['Ayala Malls TriNoma', 'Ayala Malls Vertis North', 'Eastwood Mall', 'Gateway Mall', 'Robinsons Magnolia', 'University of the Philippines Diliman', 'Ateneo de Manila University', "St. Luke's Medical Center Quezon City"],
  },
  paranaque: {
    hotels: ['Okada Manila', 'Solaire Resort & Casino', 'Nobu Hotel Manila', 'Hyatt Regency Manila City of Dreams', 'Nüwa Manila'],
    homes: ['Azure Urban Resort Residences', 'Field Residences'],
    places: ['Ayala Malls Manila Bay', 'SM City Sucat', 'SM BF Parañaque', 'Medical Center Parañaque'],
  },
  'san-juan': {
    hotels: [],
    homes: ['The Viridian at Greenhills', 'Xavier Residences', 'The Connor at Greenhills', 'Annapolis Wilshire Plaza', 'Little Baguio Terraces'],
    places: ['Greenhills Promenade', 'Cardinal Santos Medical Center', 'San Juan Medical Center'],
  },
  pateros: {
    hotels: [],
    homes: ['Santo Rosario Subdivision', 'Lexington Garden Village', 'Grand Monaco Executive Homes'],
    places: [],
  },
  marikina: {
    hotels: ['Marikina Hotel and Convention Centre', 'Sans Hotel'],
    homes: [],
    places: ['Ayala Malls Marikina', 'Riverbanks Center', 'Blue Wave Mall', 'Amang Rodriguez Memorial Medical Center', 'Marikina Valley Medical Center'],
  },
  'las-pinas': {
    hotels: [],
    homes: [],
    places: ['SM Southmall', 'Evia Lifestyle Center', 'Robinsons Place Las Piñas', 'Vista Mall Las Piñas', 'University of Perpetual Help System DALTA', 'Las Piñas Doctors Hospital'],
  },
  muntinlupa: {
    hotels: ['Bellevue Manila', 'Acacia Hotel Manila', 'Crimson Hotel Filinvest City', 'Somerset Alabang Manila'],
    homes: ['Avida Towers Alabang', 'Vivant Flats'],
    places: ['Alabang Town Center', 'Commercenter', 'Asian Hospital and Medical Center', 'FEU Alabang'],
  },
  caloocan: {
    hotels: [],
    homes: [],
    places: ['SM City Grand Central', 'Araneta Square Mall', 'University of the East Caloocan', 'Manila Central University', 'Our Lady of Grace Hospital'],
  },
  malabon: {
    hotels: [],
    homes: [],
    places: ['Fisher Mall Malabon', 'Robinsons Town Mall Malabon', 'City of Malabon University', 'Ospital ng Malabon'],
  },
  navotas: {
    hotels: [],
    homes: [],
    places: ['Navotas City Hospital'],
  },
  valenzuela: {
    hotels: [],
    homes: [],
    places: ['SM City Valenzuela', 'Valenzuela Town Center', 'Our Lady of Fatima University', 'Valenzuela Medical Center'],
  },
}

const hotelTip = 'Staying at a hotel: put the hotel name and room number in the address notes, and tell the front desk you are expecting a visitor. Each hotel sets its own visitor rules.'
const condoTip = 'In a condo: most lobbies log visitors. Add the tower name and unit number, and let the lobby or concierge know your therapist is coming.'
const streetTip = 'In a house on a small street: add a landmark (a church, school or store) and the gate colour to the address notes so your therapist finds you first time.'

export const AREA_LOCAL_EN: Record<string, AreaLocalWords> = {
  makati: {
    about:
      "Makati is Metro Manila's business district. Hotels and serviced apartments cluster around Ayala Avenue, Greenbelt and Glorietta; Salcedo Village, Legazpi Village and Rockwell are mostly condo towers; Forbes Park, Dasmariñas, Urdaneta and Bel-Air are gated villages of houses.",
    tips: [
      hotelTip,
      'In a condo in Salcedo, Legazpi or Rockwell: register the visitor with your lobby or concierge, and add the tower and unit number.',
      'In a gated village such as Forbes Park, Dasmariñas, Urdaneta or Bel-Air: tell the guard a visitor is coming and write which gate to use.',
    ],
    faqs: [
      { q: 'Can I book a massage to my hotel room near Ayala?', a: 'Yes. Put the hotel name and room number in the address notes and tell the front desk you are expecting a visitor. Pay online when you book, or in cash when your therapist arrives.' },
      { q: 'My condo in Rockwell or Salcedo has strict security. Can a therapist get in?', a: 'Yes, as long as the lobby expects them. Register the visitor with your lobby or concierge and include the tower and unit number in the address notes.' },
      { q: 'Do you come to Forbes Park, Dasmariñas or Bel-Air?', a: 'Yes. Tell the village guard a visitor is coming and write the gate to use in the address notes, so your therapist is not held at the entrance.' },
    ],
  },
  'bgc-taguig': {
    about:
      'Bonifacio Global City is a planned district of condo towers, offices and malls around Bonifacio High Street, Uptown and Serendra. McKinley Hill has its own condos and villas, and the rest of Taguig out towards Lower Bicutan is mostly houses.',
    tips: [
      'In a BGC condo: lobbies usually log every visitor. Add the building, tower and unit number, and tell the concierge your therapist is coming.',
      hotelTip,
      'In McKinley Hill or a village further out in Taguig: tell the gate a visitor is coming and add a landmark to the address notes.',
    ],
    faqs: [
      { q: 'Do you come to condos in BGC?', a: 'Yes, to your unit. Register the visitor with the lobby or concierge and put the tower and unit number in the address notes.' },
      { q: 'Can I book to a hotel in BGC?', a: 'Yes. Write the hotel name and room number in the address notes and tell the front desk you are expecting a visitor.' },
      { q: 'Do you cover McKinley Hill and the rest of Taguig?', a: 'Yes, depending on who is on shift near you. Type your address in the app and it shows which therapists can reach you.' },
    ],
  },
  pasay: {
    about:
      "Pasay runs from the airport to Manila Bay. Big hotels and condos sit around Mall of Asia and the bay, and in Newport City across from NAIA Terminal 3; the older neighbourhoods line Taft Avenue, Roxas Boulevard and EDSA.",
    tips: [
      hotelTip,
      'Just landed? You can book for now, or pick a time later today or tomorrow, so the massage is ready when you reach the hotel.',
      condoTip,
    ],
    faqs: [
      { q: 'Can I book a massage at an airport hotel in Newport City?', a: 'Yes. Write the hotel name and room number in the address notes and tell the front desk a visitor is coming.' },
      { q: 'My flight lands late at night. Can I still book?', a: 'Yes, we are open 24/7. Book for now or set a time; any late-night fee shows in the app before you confirm.' },
      { q: 'Do you come to condos around Mall of Asia?', a: 'Yes. Register the visitor with your lobby and put the tower and unit number in the address notes.' },
    ],
  },
  manila: {
    about:
      'The City of Manila is old and dense. Hotels line Roxas Boulevard in Malate and Ermita; Binondo is the old Chinatown; Sampaloc and the University Belt are full of student condos and dorms; Tondo and Santa Ana are mostly houses on busy streets.',
    tips: [
      hotelTip,
      'In a student condo or dorm near the universities: check your building\'s visitor rules before you book.',
      streetTip,
    ],
    faqs: [
      { q: 'Do you come to hotels along Roxas Boulevard?', a: 'Yes. Put the hotel name and room number in the address notes and tell the front desk you are expecting a visitor.' },
      { q: 'My house in Binondo or Tondo is on a narrow street. Will the therapist find it?', a: 'Add a landmark, such as a church, school or store, and your gate colour to the address notes. Your therapist can also message you in the app on the way.' },
      { q: 'I live near UST or the University Belt. Can you come to my condo?', a: 'Yes, if your building allows visitors. Check its rules first, then add the tower and unit number in the address notes.' },
    ],
  },
  mandaluyong: {
    about:
      'Mandaluyong sits between Makati and Ortigas. The Ortigas side around Shaw Boulevard, SM Megamall and Shangri-La Plaza is towers and malls; Boni and Pioneer have newer condos; Wack Wack and Addition Hills are residential.',
    tips: [condoTip, hotelTip, 'In a village such as Wack Wack: tell the guard a visitor is coming and write which gate to use.'],
    faqs: [
      { q: 'Do you come to condos near Shaw Boulevard or Boni?', a: 'Yes. Register the visitor with your lobby and put the tower and unit number in the address notes.' },
      { q: 'I am staying at a hotel near Shangri-La Plaza. Can I book?', a: 'Yes. Write the hotel name and room number in the address notes and tell the front desk a visitor is coming.' },
      { q: 'Do you come to houses in Wack Wack or Addition Hills?', a: 'Yes. Let the gate or guard know a visitor is coming and add a landmark to the address notes.' },
    ],
  },
  pasig: {
    about:
      'Pasig covers the office and condo towers of Ortigas Center, the restaurant streets of Kapitolyo, newer towers along C-5 and Ugong, and gated villages such as Valle Verde out towards Rosario and Santolan.',
    tips: [condoTip, 'In a gated village such as Valle Verde: tell the guard a visitor is coming and write which gate to use.', streetTip],
    faqs: [
      { q: 'Do you come to condos in Ortigas Center?', a: 'Yes. Register the visitor with your lobby and add the tower and unit number in the address notes.' },
      { q: 'Can you come to Valle Verde or other gated villages?', a: 'Yes. Tell the village guard a visitor is coming and write the gate to use in the address notes.' },
      { q: 'I live in Kapitolyo. How will the therapist find my house?', a: 'Add a landmark nearby and your gate colour to the address notes. Your therapist can message you in the app on the way.' },
    ],
  },
  'quezon-city': {
    about:
      'Quezon City is the largest city in the metro. Condos cluster around Eastwood, Vertis North and Araneta City in Cubao; Diliman and Katipunan are university towns; Tomas Morato and Timog are restaurant streets; villages such as White Plains, Corinthian Gardens and Teachers Village are mostly houses.',
    tips: [condoTip, 'In a gated village such as White Plains or Corinthian Gardens: tell the guard a visitor is coming and write which gate to use.', 'Quezon City is big: type your exact address in the app to see which therapists are close enough to you.'],
    faqs: [
      { q: 'Do you cover all of Quezon City?', a: 'Quezon City is large: the south is close to Ortigas and Makati, while Fairview and Novaliches in the north are much further out. Type your address in the app to see who can reach you.' },
      { q: 'Do you come to condos in Eastwood, Vertis North or Cubao?', a: 'Yes. Register the visitor with your lobby and put the tower and unit number in the address notes.' },
      { q: 'Can you come to a house in White Plains or Corinthian Gardens?', a: 'Yes. Tell the village guard a visitor is coming and write the gate to use in the address notes.' },
    ],
  },
  paranaque: {
    about:
      'Parañaque has the casino resorts of Entertainment City by the bay, condos near the airport and along Sucat Road, and large villages of houses such as BF Homes, Merville, Multinational Village, Moonwalk and Sun Valley.',
    tips: [hotelTip, 'In BF Homes or another big village: tell the guard a visitor is coming and add the phase and street to the address notes.', condoTip],
    faqs: [
      { q: 'Can I book a massage at a resort in Entertainment City?', a: 'Yes. Write the hotel name and room number in the address notes and tell the front desk you are expecting a visitor.' },
      { q: 'Do you come to BF Homes?', a: 'Yes. BF Homes is large, so add the phase, street and a landmark to the address notes, and tell the gate a visitor is coming.' },
      { q: 'I live near the airport. Can I book late at night?', a: 'Yes, we are open 24/7. Any late-night fee shows in the app before you confirm.' },
    ],
  },
  'san-juan': {
    about:
      'San Juan is a small, mostly residential city. Greenhills is its centre, with the shopping centre and condos around it; North Greenhills, West Crame and Little Baguio are leafy villages; the streets around Pinaglabanan are older neighbourhoods.',
    tips: [condoTip, 'In a village such as North Greenhills or Little Baguio: tell the guard a visitor is coming and write which gate to use.'],
    faqs: [
      { q: 'Do you come to condos around Greenhills?', a: 'Yes. Register the visitor with your lobby and put the tower and unit number in the address notes.' },
      { q: 'Can you come to houses in the Greenhills villages?', a: 'Yes. Tell the village guard a visitor is coming and write the gate to use in the address notes.' },
      { q: 'Is San Juan close to your therapists?', a: 'It sits between Mandaluyong, Quezon City and Manila. Type your address in the app to see exactly who can reach you.' },
    ],
  },
  pateros: {
    about:
      'Pateros is the only town left in Metro Manila: a small riverside place between Pasig and Taguig, long known for duck raising and balut. Homes are mostly houses and subdivisions on narrow streets, a short ride from BGC and C-5.',
    tips: [streetTip, 'In a subdivision: tell the guard a visitor is coming and write which gate to use.'],
    faqs: [
      { q: 'Do you come to Pateros?', a: 'Yes. It sits right next to BGC and Pasig. Type your address in the app to see which therapists can reach you.' },
      { q: 'My street is narrow. Will the therapist find my house?', a: 'Add a landmark and your gate colour to the address notes. Your therapist can message you in the app on the way.' },
      { q: 'Is the price the same in Pateros?', a: 'Yes. Prices are the same across Metro Manila; only the travel fee changes with distance, and the app shows it before you book.' },
    ],
  },
  marikina: {
    about:
      'Marikina is a river city east of Quezon City, known for shoemaking and its riverside park. Most homes are houses in villages such as Marikina Heights, Concepcion and Parang; the old town is around San Roque and Santa Elena.',
    tips: [streetTip, 'In a village: tell the guard a visitor is coming and write which gate to use.', 'In heavy rain the roads by the river can be slow; your therapist can message you in the app if they are running late.'],
    faqs: [
      { q: 'Do you come to Marikina?', a: 'Yes, depending on who is on shift near you. Type your address in the app and it shows which therapists can reach you.' },
      { q: 'Can you come to a house in Marikina Heights or Concepcion?', a: 'Yes. Tell the village guard a visitor is coming and add a landmark to the address notes.' },
      { q: 'Is there an extra fee for Marikina?', a: 'There is no area fee. Only the travel fee changes with distance, and the app shows the full price before you book.' },
    ],
  },
  'las-pinas': {
    about:
      'Las Piñas is a southern city of villages and subdivisions: BF Resort, Almanza, Talon and Pamplona, along Alabang–Zapote Road and Daang Hari. The old town is around the Bamboo Organ church.',
    tips: ['In a village or subdivision: tell the guard a visitor is coming and add the phase and street to the address notes.', streetTip],
    faqs: [
      { q: 'Do you cover Las Piñas?', a: 'Yes, depending on who is on shift near you. Type your address in the app and it shows which therapists can reach you.' },
      { q: 'Can you come to a house in BF Resort or Almanza?', a: 'Yes, when a therapist is close enough. Tell the gate a visitor is coming and add the phase and street to the address notes.' },
      { q: 'Is the price higher this far south?', a: 'The massage price is the same everywhere. Only the travel fee changes with distance, and the app shows it before you book.' },
    ],
  },
  muntinlupa: {
    about:
      'Muntinlupa is the southern end of the metro, better known as Alabang. Ayala Alabang and Alabang Hills are gated villages of houses; Filinvest City has the hotels, condos and offices; Cupang, Putatan and Tunasan further south are older neighbourhoods.',
    tips: [hotelTip, 'In Ayala Alabang or another gated village: tell the guard a visitor is coming and write which gate to use.'],
    faqs: [
      { q: 'Do you cover Alabang?', a: 'Alabang is at the edge of our range. Type your address in the app first; it shows straight away whether a therapist can reach you.' },
      { q: 'Can I book to a hotel in Filinvest City?', a: 'Yes, when a therapist is close enough. Put the hotel name and room number in the address notes and tell the front desk a visitor is coming.' },
      { q: 'Can you come to Ayala Alabang Village?', a: 'Yes, when a therapist is close enough. Tell the village guard a visitor is coming and write the gate to use.' },
    ],
  },
  caloocan: {
    about:
      'South Caloocan is centred on Monumento, where EDSA meets Rizal Avenue. Grace Park, Sangandaan, Maypajo, Bagong Barrio and Balintawak are mostly houses on busy streets. North Caloocan, around Bagong Silang and Camarin, is too far for our therapists for now.',
    tips: [streetTip],
    faqs: [
      { q: 'Do you cover Caloocan?', a: 'South Caloocan, around Monumento, is at the edge of our range. North Caloocan is too far for now. Type your address in the app to check.' },
      { q: 'How will the therapist find my house near Monumento?', a: 'Add a landmark and your gate colour to the address notes. Your therapist can message you in the app on the way.' },
      { q: 'Is the price the same in Caloocan?', a: 'Yes. Only the travel fee changes with distance, and the app shows it before you book.' },
    ],
  },
  malabon: {
    about:
      'Malabon is an old river and fishing town north of Manila, known for pancit Malabon. Homes are mostly houses on narrow streets around Concepcion, San Agustin, Tugatog and Potrero, and some low-lying streets flood in heavy rain.',
    tips: [streetTip, 'In heavy rain travel can take longer; your therapist can message you in the app if they are running late.'],
    faqs: [
      { q: 'Do you cover Malabon?', a: 'Malabon is at the edge of our range. Type your address in the app first; if nobody can reach you yet, it tells you before you book.' },
      { q: 'What happens if it floods?', a: 'If your street is flooded, message your therapist in the app. Your safety and theirs come first.' },
      { q: 'How will the therapist find my house?', a: 'Add a landmark and your gate colour to the address notes. Your therapist can message you on the way.' },
    ],
  },
  navotas: {
    about:
      "Navotas is the fishing port city on Manila Bay, next to Malabon. Homes are mostly houses close together around the fish port, San Jose, San Roque, Tangos and Tanza.",
    tips: [streetTip],
    faqs: [
      { q: 'Do you cover Navotas?', a: 'Navotas is at the edge of our range. Type your address in the app first; if nobody can reach you yet, it tells you before you book.' },
      { q: 'How will the therapist find my house near the fish port?', a: 'Add a landmark and your gate colour to the address notes. Your therapist can message you in the app on the way.' },
      { q: 'Is the price the same in Navotas?', a: 'Yes. Only the travel fee changes with distance, and the app shows it before you book.' },
    ],
  },
  valenzuela: {
    about:
      'Valenzuela is the industrial northern city along MacArthur Highway and the NLEX. Homes are mostly houses in subdivisions around Malinta, Karuhatan, Marulas and Dalandanan.',
    tips: ['In a subdivision: tell the guard a visitor is coming and add the phase and street to the address notes.', streetTip],
    faqs: [
      { q: 'Do you cover Valenzuela?', a: 'Valenzuela is at the edge of our range. Type your address in the app first; if nobody can reach you yet, it tells you before you book.' },
      { q: 'Can you come to a subdivision near Malinta or Karuhatan?', a: 'Yes, when a therapist is close enough. Tell the gate a visitor is coming and add the street to the address notes.' },
      { q: 'Is the price the same in Valenzuela?', a: 'Yes. Only the travel fee changes with distance, and the app shows it before you book.' },
    ],
  },
}

/** 两个区中心之间的直线公里数（区中心在 areas.ts 里） */
export function kmBetween(a: [number, number], b: [number, number]): number {
  const r = (x: number) => (x * Math.PI) / 180
  const dLat = r(b[0] - a[0])
  const dLng = r(b[1] - a[1])
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.sin(dLng / 2) ** 2
  return 12742 * Math.asin(Math.sqrt(h))
}
