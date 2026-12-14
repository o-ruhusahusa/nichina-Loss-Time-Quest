import {
  Coupon,
  GroupMission,
  LanguageCode,
  SoloMission,
  StampMilestone,
  StationStampInfo,
} from '../types';

export interface LocalizedText {
  en: string;
  'zh-CN': string;
  'zh-TW': string;
  ko: string;
}

function pick(
  lang: LanguageCode,
  fallback: string,
  map: Record<string, LocalizedText>,
  key: string
): string {
  if (lang === 'ja') return fallback;
  return map[key]?.[lang] ?? fallback;
}

const STATION_NAME_MAP: Record<string, LocalizedText> = {
  油津駅: { en: 'Aburatsu Sta.', 'zh-CN': '油津站', 'zh-TW': '油津站', ko: '아부라쓰역' },
  飫肥駅: { en: 'Obi Sta.', 'zh-CN': '饫肥站', 'zh-TW': '飫肥站', ko: '오비역' },
  日南駅: { en: 'Nichinan Sta.', 'zh-CN': '日南站', 'zh-TW': '日南站', ko: '니치난역' },
  南郷駅: { en: 'Nango Sta.', 'zh-CN': '南乡站', 'zh-TW': '南鄉站', ko: '난고역' },
  伊比井駅: { en: 'Ibii Sta.', 'zh-CN': '伊比井站', 'zh-TW': '伊比井站', ko: '이비이역' },
  北郷駅: { en: 'Kitago Sta.', 'zh-CN': '北乡站', 'zh-TW': '北鄉站', ko: '기타고역' },
  全駅: { en: 'All Stations', 'zh-CN': '全线各站', 'zh-TW': '全線各站', ko: '전역' },
};

const STATION_NOTE_MAP: Record<string, LocalizedText> = {
  'カープ一本松＆商店街': {
    en: 'Carp Station & Arcade',
    'zh-CN': '鲤鱼站舍与商店街',
    'zh-TW': '鯉魚站舍與商店街',
    ko: '카프역사 & 상점가',
  },
  '飫肥城下町・小京都': {
    en: 'Obi Castle Town',
    'zh-CN': '饫肥城下町·小京都',
    'zh-TW': '飫肥城下町・小京都',
    ko: '오비 성하마을',
  },
  日南市中心街: {
    en: 'Central Nichinan',
    'zh-CN': '日南市中心街',
    'zh-TW': '日南市中心街',
    ko: '니치난 중심가',
  },
  ライオンズ南郷スタジアム: {
    en: 'Lions Nango Stadium',
    'zh-CN': '南乡棒球场',
    'zh-TW': '南鄉棒球場',
    ko: '난고 스타디움',
  },
  '日南海岸・鵜戸神宮方面': {
    en: 'Nichinan Coast & Udo',
    'zh-CN': '日南海岸·鹈户神宫',
    'zh-TW': '日南海岸・鵜戶神宮',
    ko: '니치난 해안·우도신궁',
  },
  '北郷温泉郷・猪八重渓谷': {
    en: 'Kitago Onsen & Gorge',
    'zh-CN': '北乡温泉·猪八重溪谷',
    'zh-TW': '北鄉溫泉・豬八重溪谷',
    ko: '기타고 온천·이노하에 계곡',
  },
};

const TRAIN_DEST_MAP: Record<string, LocalizedText> = {
  宮崎: { en: 'Miyazaki', 'zh-CN': '宫崎', 'zh-TW': '宮崎', ko: '미야자키' },
  南宮崎: { en: 'Minami-Miyazaki', 'zh-CN': '南宫崎', 'zh-TW': '南宮崎', ko: '미나미미야자키' },
  志布志: { en: 'Shibushi', 'zh-CN': '志布志', 'zh-TW': '志布志', ko: '시부시' },
  油津: { en: 'Aburatsu', 'zh-CN': '油津', 'zh-TW': '油津', ko: '아부라쓰' },
  南郷: { en: 'Nango', 'zh-CN': '南乡', 'zh-TW': '南鄉', ko: '난고' },
};

const TRAIN_TYPE_MAP: Record<string, LocalizedText> = {
  普通: { en: 'Local', 'zh-CN': '普通', 'zh-TW': '普通', ko: '보통' },
  快速: { en: 'Rapid', 'zh-CN': '快速', 'zh-TW': '快速', ko: '쾌속' },
};

const TRAIN_NAME_MAP: Record<string, LocalizedText> = {
  日南マリーン号: {
    en: 'Nichinan Marine',
    'zh-CN': '日南海洋号',
    'zh-TW': '日南海洋號',
    ko: '니치난 마린호',
  },
};

const TRAIN_NOTE_MAP: Record<string, LocalizedText> = {
  当駅始発: {
    en: 'Starts here',
    'zh-CN': '本站始发',
    'zh-TW': '本站始發',
    ko: '당역 출발',
  },
};

const RANK_MAP: Record<string, LocalizedText> = {
  日南レジェンド: {
    en: 'Nichinan Legend',
    'zh-CN': '日南传说',
    'zh-TW': '日南傳說',
    ko: '니치난 레전드',
  },
  油津マスター: {
    en: 'Aburatsu Master',
    'zh-CN': '油津大师',
    'zh-TW': '油津大師',
    ko: '아부라쓰 마스터',
  },
  飫肥探検家: {
    en: 'Obi Explorer',
    'zh-CN': '饫肥探险家',
    'zh-TW': '飫肥探險家',
    ko: '오비 탐험가',
  },
  待ち時間ルーキー: {
    en: 'Wait-Time Rookie',
    'zh-CN': '候车新手',
    'zh-TW': '候車新手',
    ko: '대기시간 루키',
  },
  見習い冒険者: {
    en: 'Apprentice Explorer',
    'zh-CN': '见习冒险者',
    'zh-TW': '見習冒險者',
    ko: '견습 모험가',
  },
};

const SOLO_LEVEL_MAP: Record<string, LocalizedText> = {
  日南線レジェンド旅人: {
    en: 'Nichinan Legend Traveler',
    'zh-CN': '日南线传说旅人',
    'zh-TW': '日南線傳說旅人',
    ko: '니치난선 레전드 여행자',
  },
  日南海岸マスター: {
    en: 'Nichinan Coast Master',
    'zh-CN': '日南海岸大师',
    'zh-TW': '日南海岸大師',
    ko: '니치난 해안 마스터',
  },
  '飫肥・油津エキスパート': {
    en: 'Obi & Aburatsu Expert',
    'zh-CN': '饫肥·油津达人',
    'zh-TW': '飫肥・油津專家',
    ko: '오비·아부라쓰 전문가',
  },
  日南線ウォーカー: {
    en: 'Nichinan Line Walker',
    'zh-CN': '日南线漫步者',
    'zh-TW': '日南線漫步者',
    ko: '니치난선 워커',
  },
  ひとり旅ビギナー: {
    en: 'Solo Trip Beginner',
    'zh-CN': '独行旅人新手',
    'zh-TW': '獨旅新手',
    ko: '혼행 비기너',
  },
};

const GROUP_LEVEL_MAP: Record<string, LocalizedText> = {
  日南線マスターズ: {
    en: 'Nichinan Line Masters',
    'zh-CN': '日南线大师队',
    'zh-TW': '日南線大師隊',
    ko: '니치난선 마스터즈',
  },
  日南レジェンド同盟: {
    en: 'Nichinan Legend Alliance',
    'zh-CN': '日南传说联盟',
    'zh-TW': '日南傳說聯盟',
    ko: '니치난 레전드 동맹',
  },
  油津マスター探検隊: {
    en: 'Aburatsu Master Explorers',
    'zh-CN': '油津大师探险队',
    'zh-TW': '油津大師探險隊',
    ko: '아부라쓰 마스터 탐험대',
  },
  放課後ビギナー: {
    en: 'After-School Beginners',
    'zh-CN': '放学新手队',
    'zh-TW': '放學新手隊',
    ko: '방과 후 비기너',
  },
};

const UNIT_MAP: Record<string, LocalizedText> = {
  枚: { en: 'photos', 'zh-CN': '张', 'zh-TW': '張', ko: '장' },
  件: { en: 'posts', 'zh-CN': '条', 'zh-TW': '則', ko: '건' },
  駅: { en: 'stations', 'zh-CN': '站', 'zh-TW': '站', ko: '역' },
  回: { en: 'times', 'zh-CN': '次', 'zh-TW': '次', ko: '회' },
  pt: { en: 'pt', 'zh-CN': 'pt', 'zh-TW': 'pt', ko: 'pt' },
};

const COMPASS_MAP: Record<string, LocalizedText> = {
  北: { en: 'North', 'zh-CN': '正北', 'zh-TW': '正北', ko: '북' },
  北東: { en: 'Northeast', 'zh-CN': '东北', 'zh-TW': '東北', ko: '북동' },
  東: { en: 'East', 'zh-CN': '正东', 'zh-TW': '正東', ko: '동' },
  南東: { en: 'Southeast', 'zh-CN': '东南', 'zh-TW': '東南', ko: '남동' },
  南: { en: 'South', 'zh-CN': '正南', 'zh-TW': '正南', ko: '남' },
  南西: { en: 'Southwest', 'zh-CN': '西南', 'zh-TW': '西南', ko: '남서' },
  西: { en: 'West', 'zh-CN': '正西', 'zh-TW': '正西', ko: '서' },
  北西: { en: 'Northwest', 'zh-CN': '西北', 'zh-TW': '西北', ko: '북서' },
};

const SAMPLE_LABEL_MAP: Record<string, LocalizedText> = {
  aburatsu_station: { en: 'Carp Aburatsu Sta.', 'zh-CN': '鲤鱼油津站', 'zh-TW': '鯉魚油津站', ko: '카프 아부라쓰역' },
  obi_station: { en: 'JR Obi Station', 'zh-CN': 'JR日南线 饫肥站', 'zh-TW': 'JR日南線 飫肥站', ko: 'JR 니치난선 오비역' },
  obi_street: { en: 'Obi Otemon Street', 'zh-CN': '饫肥城下町 大手门通', 'zh-TW': '飫肥城下町 大手門通', ko: '오비 오테몬 거리' },
  obi_castle: { en: 'Obi Castle Gate', 'zh-CN': '饫肥城 大手门', 'zh-TW': '飫肥城 大手門', ko: '오비성 오테몬' },
  horikawa_canal: { en: 'Horikawa Canal Bridge', 'zh-CN': '油津 堀川运河·堀川桥', 'zh-TW': '油津 堀川運河・堀川橋', ko: '호리카와 운하 다리' },
  yumemi_bridge: { en: 'Yumemi Bridge', 'zh-CN': '堀川运河 梦美桥', 'zh-TW': '堀川運河 夢見橋', ko: '유메미 다리' },
  nichinan_train: { en: 'JR KiHa 40 Train', 'zh-CN': 'JR日南线 KiHa40列车', 'zh-TW': 'JR日南線 KiHa40列車', ko: 'JR 니치난선 키하40' },
  nichinan_coast: { en: 'Nichinan Coastline', 'zh-CN': '日南海岸·鬼之洗衣板', 'zh-TW': '日南海岸・鬼之洗衣板', ko: '니치난 해안·도깨비 빨래판' },
  udo_jingu: { en: 'Udo Jingu Shrine', 'zh-CN': '鹈户神宫', 'zh-TW': '鵜戶神宮', ko: '우도 신궁' },
  chicken_nanban: { en: 'Chicken Nanban', 'zh-CN': '宫崎名产 南蛮炸鸡', 'zh-TW': '宮崎名產 南蠻炸雞', ko: '치킨 난반' },
  cream_soda: { en: 'Melon Cream Soda', 'zh-CN': '哈密瓜奶油苏打', 'zh-TW': '哈密瓜奶油蘇打', ko: '메론 크림 소다' },
  shaved_ice: { en: 'Shaved Ice', 'zh-CN': '清凉刨冰', 'zh-TW': '清涼刨冰', ko: '시원한 빙수' },
};

const COUPON_MAP: Record<
  string,
  Record<Exclude<LanguageCode, 'ja'>, Omit<Coupon, 'id' | 'cost' | 'validUntil' | 'barcode' | 'stations'>>
> = {
  'c-ice': {
    en: {
      title: '¥50 OFF Convenience Store Ice Cream',
      shop: 'Partner Convenience Stores near Aburatsu & Obi',
      desc: 'Valid on any cup or bar ice cream. Great for cooling down between trains!',
      category: 'Sweets',
      distanceHint: '1–3 min walk from station',
    },
    'zh-CN': {
      title: '便利店冰淇淋立减50日元',
      shop: '油津站前·饫肥站前 合作便利店各店',
      desc: '适用于各类杯装及棒装冰淇淋，候车清凉解暑首选！',
      category: '甜品',
      distanceHint: '距站前步行1～3分钟',
    },
    'zh-TW': {
      title: '便利商店冰淇淋折價50日圓',
      shop: '油津站前・飫肥站前 合作便利商店各店',
      desc: '適用於各式杯裝與雪糕冰淇淋，等車消暑剛剛好！',
      category: '甜點',
      distanceHint: '距站前步行1～3分鐘',
    },
    ko: {
      title: '편의점 아이스크림 50엔 할인',
      shop: '아부라쓰역·오비역 앞 제휴 편의점',
      desc: '모든 컵/바 아이스크림에 사용 가능. 기다리며 시원하게 즐기세요!',
      category: '디저트',
      distanceHint: '역에서 도보 1~3분',
    },
  },
  'c-fries': {
    en: {
      title: 'FREE Small French Fries',
      shop: 'Aburatsu Yotten Cafe Corner',
      desc: 'Freshly fried crispy fries! Share with friends during your wait time.',
      category: 'Food',
      distanceHint: '5 min walk from Aburatsu Sta.',
    },
    'zh-CN': {
      title: '小份炸薯条免费兑换券',
      shop: '油津Yotten 咖啡角',
      desc: '现炸香脆薯条免费送！和朋友一起分享让候车时光更有趣。',
      category: '美食',
      distanceHint: '从油津站步行5分钟',
    },
    'zh-TW': {
      title: '免費兌換小份現炸薯條',
      shop: '油津Yotten 咖啡角',
      desc: '贈送現炸酥脆薯條！和朋友分享讓等車時光更開心。',
      category: '美食',
      distanceHint: '從油津站步行5分鐘',
    },
    ko: {
      title: '감자튀김 S사이즈 무료 교환권',
      shop: '아부라쓰 Yotten 카페 코너',
      desc: '갓 튀긴 따끈한 감자튀김 무료 증정! 친구와 함께 나눠 먹어보세요.',
      category: '푸드',
      distanceHint: '아부라쓰역에서 도보 5분',
    },
  },
  'c-bakery': {
    en: {
      title: '¥30 OFF Freshly Baked Bread',
      shop: 'Aburatsu Retro Bakery',
      desc: 'Valid on popular savory buns and melonpan at our beloved local bakery.',
      category: 'Bakery',
      distanceHint: '4 min walk from Aburatsu Sta.',
    },
    'zh-CN': {
      title: '现烤面包立减30日元券',
      shop: '油津复古面包坊',
      desc: '可用于当地人气调理面包、菠萝包等各类现烤面包。',
      category: '烘焙',
      distanceHint: '从油津站步行4分钟',
    },
    'zh-TW': {
      title: '現烤麵包折價30日圓券',
      shop: '油津復古麵包坊',
      desc: '適用於當地人氣鹹麵包與菠蘿麵包等各式商品。',
      category: '烘焙',
      distanceHint: '從油津站步行4分鐘',
    },
    ko: {
      title: '갓 구운 빵 30엔 할인 쿠폰',
      shop: '아부라쓰 레트로 베이커리',
      desc: '지역에서 사랑받는 빵집의 인기 조리빵·멜론빵 등에 사용할 수 있습니다.',
      category: '베이커리',
      distanceHint: '아부라쓰역에서 도보 4분',
    },
  },
  'c-obiten': {
    en: {
      title: 'FREE 1 Nichinan "Obiten" Snack',
      shop: 'Obi Castle Town Obiten Partner Shops',
      desc: 'Traditional fluffy sweet fishcake made with tofu and brown sugar. Free 1 pc with ¥500+ purchase.',
      category: 'Local Specialty',
      distanceHint: '12 min walk from Obi Sta.',
    },
    'zh-CN': {
      title: '日南名产“饫肥天”免费赠送1个',
      shop: '饫肥城下町 饫肥天本铺合作店',
      desc: '鱼浆拌入豆腐与黑糖炸制的松软甜香特产。消费满500日元免费赠送1个。',
      category: '地方名产',
      distanceHint: '从饫肥站步行12分钟（城下町）',
    },
    'zh-TW': {
      title: '日南名產「飫肥天」免費贈送1個',
      shop: '飫肥城下町 飫肥天本舖合作店',
      desc: '魚漿拌入豆腐與黑糖油炸的鬆軟甜香名產。消費滿500日圓即贈1個。',
      category: '地方名產',
      distanceHint: '從飫肥站步行12分鐘（城下町）',
    },
    ko: {
      title: '니치난 명물 "오비텐" 1개 무료 증정',
      shop: '오비 성하마을 오비텐 제휴 매장',
      desc: '생선살에 두부와 흑설탕을 넣어 튀긴 폭신하고 달콤한 명물 간식! 500엔 이상 구매 시 1개 증정.',
      category: '지역 명물',
      distanceHint: '오비역에서 도보 12분(성하마을)',
    },
  },
  'c-drinkbar': {
    en: {
      title: '¥100 OFF Drink Bar',
      shop: 'Nichinan Station Cafe & Diner',
      desc: 'Great for studying or chatting after school! Valid on single or set drink bar.',
      category: 'Cafe & Drink',
      distanceHint: '2 min walk from Nichinan Sta.',
    },
    'zh-CN': {
      title: '自助饮料吧立减100日元',
      shop: '日南站前 家庭餐厅&咖啡馆',
      desc: '放学聊天或复习功课的最佳拍档！单点或套餐饮料吧均可使用。',
      category: '咖啡·饮品',
      distanceHint: '从日南站步行2分钟',
    },
    'zh-TW': {
      title: '自助飲料吧折價100日圓',
      shop: '日南站前 家庭餐廳＆咖啡廳',
      desc: '放學聊天或念書的好夥伴！單點或套餐飲料吧皆可使用。',
      category: '咖啡・飲品',
      distanceHint: '從日南站步行2分鐘',
    },
    ko: {
      title: '드링크바 100엔 할인',
      shop: '니치난역 앞 패밀리레스토랑 & 카페',
      desc: '방과 후 수다나 시험 공부할 때 딱! 드링크바 단품 또는 세트 주문 시 사용 가능.',
      category: '카페·음료',
      distanceHint: '니치난역에서 도보 2분',
    },
  },
  'c-nango-mango': {
    en: {
      title: '¥50 OFF Miyazaki Mango & Hyuganatsu Soft Serve',
      shop: 'Nango Tropical Parlor',
      desc: 'Recommended during waits at Nango! Rich Miyazaki fruit soft-serve ice cream.',
      category: 'Local Sweets',
      distanceHint: '5 min walk from Nango Sta.',
    },
    'zh-CN': {
      title: '日南芒果&日向夏霜淇淋立减50日元',
      shop: '南乡站前 热带风味甜品店',
      desc: '南乡候车必吃！浓郁宫崎水果霜淇淋立减50日元。',
      category: '地方甜品',
      distanceHint: '从南乡站步行5分钟',
    },
    'zh-TW': {
      title: '日南芒果＆日向夏霜淇淋折價50日圓',
      shop: '南鄉站前 熱帶風味冰店',
      desc: '南鄉等車推薦！濃郁宮崎水果霜淇淋折價50日圓。',
      category: '地方甜點',
      distanceHint: '從南鄉站步行5分鐘',
    },
    ko: {
      title: '니치난 망고 & 휴가나쓰 소프트 50엔 할인',
      shop: '난고역 앞 트로피컬 팔러',
      desc: '난고 대기시간 추천! 진한 미야자키 과일 소프트아이스크림 50엔 할인.',
      category: '지역 디저트',
      distanceHint: '난고역에서 도보 5분',
    },
  },
  'c-ibii-coffee': {
    en: {
      title: '¥50 OFF Seaside Pour-Over Coffee',
      shop: 'Ibii Seaside Coffee Stand',
      desc: 'Take a breather overlooking the Nichinan coast! ¥50 off hot coffee or lemon squash.',
      category: 'Cafe & Drink',
      distanceHint: '5 min walk from Ibii Sta.',
    },
    'zh-CN': {
      title: '海边手冲咖啡立减50日元',
      shop: '伊比井海景咖啡站',
      desc: '眺望日南海岸美景小憩片刻！热咖啡与鲜榨柠檬气泡饮立减50日元。',
      category: '咖啡·饮品',
      distanceHint: '从伊比井站步行5分钟',
    },
    'zh-TW': {
      title: '海邊手沖咖啡折價50日圓',
      shop: '伊比井海景咖啡站',
      desc: '眺望日南海岸絕景歇口氣！熱咖啡與檸檬蘇打全品折50日圓。',
      category: '咖啡・飲品',
      distanceHint: '從伊比井站步行5分鐘',
    },
    ko: {
      title: '바닷가 핸드드립 커피 50엔 할인',
      shop: '이비이 시사이드 커피 스탠드',
      desc: '니치난 해안 절경을 바라보며 한숨 돌리기! 커피·레몬스쿼시 전 품목 50엔 할인.',
      category: '카페·음료',
      distanceHint: '이비이역에서 도보 5분',
    },
  },
  'c-kitago-onsen': {
    en: {
      title: 'Kitago Onsen Towel & Drink Discount',
      shop: 'Kitago Onsen Tourist Info & Partner Baths',
      desc: 'For long waits at Kitago! Free rental towel + ¥30 off a chilled post-bath drink.',
      category: 'Onsen & Relax',
      distanceHint: '10 min walk from Kitago Sta.',
    },
    'zh-CN': {
      title: '北乡温泉浴后饮品&毛巾优惠',
      shop: '北乡温泉乡 站前观光所·合作温泉',
      desc: '适合北乡长候车时间！足汤/日归温泉免费租毛巾＋冰镇饮品立减30日元。',
      category: '温泉疗愈',
      distanceHint: '从北乡站步行10分钟',
    },
    'zh-TW': {
      title: '北鄉溫泉浴後飲品＆毛巾優惠',
      shop: '北鄉溫泉鄉 站前案內所・合作溫泉',
      desc: '北鄉長時間等車首選！足湯/日歸溫泉免費租毛巾＋冰涼飲品折30日圓。',
      category: '溫泉療癒',
      distanceHint: '從北鄉站步行10分鐘',
    },
    ko: {
      title: '기타고 온천 목욕 후 음료 & 수건 할인',
      shop: '기타고 온천향 역 앞 안내소·제휴 온천',
      desc: '기타고 긴 대기시간에 추천! 족욕·당일 온천 수건 대여 무료 + 시원한 음료 30엔 할인.',
      category: '힐링·온천',
      distanceHint: '기타고역에서 도보 10분',
    },
  },
  'c-snack': {
    en: {
      title: '¥50 OFF Station Kiosk Snacks & Drinks',
      shop: 'Nichinan Line Station Kiosks',
      desc: '¥50 off snacks or Miyazaki local drinks (like Yoghurppe) on purchases of ¥200+.',
      category: 'Kiosk & Snacks',
      distanceHint: 'Right at each station',
    },
    'zh-CN': {
      title: '车站小卖部零食·饮品立减50日元',
      shop: '日南市各车站Kiosk·站前卖店',
      desc: '购买满200日元零食或宫崎本地饮品（Yoghurppe等）即可立减50日元！',
      category: '卖店·零食',
      distanceHint: '日南线各站即达',
    },
    'zh-TW': {
      title: '車站商店零食・飲品折價50日圓',
      shop: '日南市各站Kiosk・站前賣店',
      desc: '購買滿200日圓零食或宮崎限定飲品（優格露等）即可現折50日圓！',
      category: '商店・零食',
      distanceHint: '日南線各站旁',
    },
    ko: {
      title: '역 매점 과자·음료 50엔 할인',
      shop: '니치난시 각 역 키오스크·매점',
      desc: '200엔 이상 과자 또는 미야자키 지역 음료(요구르페 등) 구매 시 50엔 할인!',
      category: '매점·스낵',
      distanceHint: '니치난선 각 역 바로 앞',
    },
  },
};

const SOLO_MISSION_MAP: Record<
  string,
  Record<Exclude<LanguageCode, 'ja'>, { title: string; desc: string }>
> = {
  'solo-first-post': {
    en: {
      title: 'First Solo Journey Log',
      desc: 'Post 1 station memory photo in solo or public mode',
    },
    'zh-CN': {
      title: '首次独自旅行记录',
      desc: '在个人模式或公开模式发布1张车站回忆照片',
    },
    'zh-TW': {
      title: '首次獨旅記錄',
      desc: '在個人模式或公開模式發佈1張車站回憶照片',
    },
    ko: {
      title: '첫 번째 나홀로 여행 기록',
      desc: '개인 모드 또는 전체 공개로 역 추억 사진 1장을 올려보세요',
    },
  },
  'solo-three-posts': {
    en: {
      title: 'Nichinan Snap Collector',
      desc: 'Record 3 scenic or food photos during train waits',
    },
    'zh-CN': {
      title: '日南线街拍收藏家',
      desc: '累计记录3张候车时发现的风景或美食照片',
    },
    'zh-TW': {
      title: '日南線街拍收藏家',
      desc: '累計記錄3張等車時發現的風景或美食照片',
    },
    ko: {
      title: '니치난선 스냅 컬렉터',
      desc: '대기 시간에 발견한 풍경이나 맛집을 총 3장 기록하세요',
    },
  },
  'solo-two-stations': {
    en: {
      title: 'Visit 2 Nichinan Line Stations',
      desc: 'Complete quests or memories at 2+ different JR Nichinan Line stations',
    },
    'zh-CN': {
      title: '打卡日南线2座车站',
      desc: '在JR日南线2个以上不同车站完成任务或发布回忆',
    },
    'zh-TW': {
      title: '制霸日南線2座車站',
      desc: '在JR日南線2個以上不同車站完成任務或發佈回憶',
    },
    ko: {
      title: '니치난선 2개 역 순회 달성',
      desc: 'JR 니치난선의 서로 다른 2개 이상 역에서 퀘스트나 추억을 기록하세요',
    },
  },
  'solo-aburatsu-obi': {
    en: {
      title: 'Explore Aburatsu or Obi Spots',
      desc: 'Record a wait-time memory at either Aburatsu or Obi Station',
    },
    'zh-CN': {
      title: '探索油津或饫肥名胜',
      desc: '在油津站或饫肥站记录一次候车回忆',
    },
    'zh-TW': {
      title: '探索油津或飫肥名勝',
      desc: '在油津站或飫肥站記錄一次等車回憶',
    },
    ko: {
      title: '아부라쓰 또는 오비 명소 탐방',
      desc: '아부라쓰역 또는 오비역 중 한 곳에서 대기 시간 추억을 기록하세요',
    },
  },
  'solo-points-300': {
    en: {
      title: 'Lost-Time Master (300 pt)',
      desc: 'Earn 300 personal points to unlock bigger coupon rewards',
    },
    'zh-CN': {
      title: '候车时光达人（累计300pt）',
      desc: '个人积分累计达到300pt，离兑换心仪优惠券更近一步',
    },
    'zh-TW': {
      title: '候車時光達人（累計300pt）',
      desc: '個人點數累計達300pt，離兌換心儀優惠券更進一步',
    },
    ko: {
      title: '로스타임 달인 (누적 300pt)',
      desc: '개인 포인트를 총 300pt 모아 쿠폰 교환에 다가가세요',
    },
  },
};

const GROUP_MISSION_TITLE_MAP: Record<string, LocalizedText> = {
  '放課後に駅周辺の思い出写真を3枚シェア': {
    en: 'Share 3 station area photos after school',
    'zh-CN': '放学后分享3张车站周边回忆照片',
    'zh-TW': '放學後分享3張車站周邊回憶照片',
    ko: '방과 후 역 주변 추억 사진 3장 공유',
  },
  '油津・飫肥駅のクエストをグループ合計3回クリア': {
    en: 'Clear 3 quests at Aburatsu & Obi Stations together',
    'zh-CN': '小组累计完成3次油津站或饫肥站任务',
    'zh-TW': '群組累計完成3次油津站或飫肥站任務',
    ko: '아부라쓰·오비역 퀘스트 그룹 합계 3회 클리어',
  },
  'グループ累計1000pt達成でランクアップ！': {
    en: 'Reach 1,000 total group points to level up!',
    'zh-CN': '小组累计达到1000pt即可升级！',
    'zh-TW': '群組累計達1000pt即可升級！',
    ko: '그룹 누적 1000pt 달성으로 랭크업!',
  },
  'スイーツ＆カフェの写真を3件投稿': {
    en: 'Post 3 sweets & cafe photos',
    'zh-CN': '发布3条甜品与咖啡馆照片',
    'zh-TW': '發佈3則甜點與咖啡廳照片',
    ko: '디저트 & 카페 사진 3건 올리기',
  },
  'グループ累計700pt達成！': {
    en: 'Reach 700 total group points!',
    'zh-CN': '小组累计达到700pt！',
    'zh-TW': '群組累計達700pt！',
    ko: '그룹 누적 700pt 달성!',
  },
  '最初の放課後思い出写真を投稿しよう': {
    en: 'Post your first after-school memory photo',
    'zh-CN': '发布第一张放学后回忆照片吧',
    'zh-TW': '發佈第一張放學後回憶照片吧',
    ko: '첫 번째 방과 후 추억 사진을 올려보세요',
  },
  'グループ累計500pt達成でランクアップ！': {
    en: 'Reach 500 total group points to level up!',
    'zh-CN': '小组累计达到500pt即可升级！',
    'zh-TW': '群組累計達500pt即可升級！',
    ko: '그룹 누적 500pt 달성으로 랭크업!',
  },
};

const STAMP_MAP: Record<
  string,
  Record<Exclude<LanguageCode, 'ja'>, { stampTitle: string; highlight: string }>
> = {
  aburatsu: {
    en: { stampTitle: 'Red Bricks & Carp Town', highlight: 'Horikawa Canal & Retro Arcade stamp' },
    'zh-CN': { stampTitle: '红砖与鲤鱼之城', highlight: '堀川运河与复古商店街探险印章' },
    'zh-TW': { stampTitle: '紅磚與鯉魚之城', highlight: '堀川運河與復古商店街探險印章' },
    ko: { stampTitle: '붉은 벽돌과 카프의 거리', highlight: '호리카와 운하 & 레트로 상점가 스탬프' },
  },
  obi: {
    en: { stampTitle: 'Little Kyoto Castle Town', highlight: 'Obi Castle & Obiten food walk stamp' },
    'zh-CN': { stampTitle: '小京都·城下町之旅', highlight: '饫肥城与边走边吃美食印章' },
    'zh-TW': { stampTitle: '小京都・城下町之旅', highlight: '飫肥城與邊走邊吃美食印章' },
    ko: { stampTitle: '작은 교토·성하마을 여행', highlight: '오비성과 먹거리 산책 스탬프' },
  },
  nichinan: {
    en: { stampTitle: 'Downtown Hub', highlight: 'After-school cafes & station snap stamp' },
    'zh-CN': { stampTitle: '市区交流枢纽', highlight: '放学后咖啡与站前街拍印章' },
    'zh-TW': { stampTitle: '市區交流樞紐', highlight: '放學後咖啡與站前街拍印章' },
    ko: { stampTitle: '도심 교류 허브', highlight: '방과 후 카페 & 역 앞 스냅 스탬프' },
  },
  nango: {
    en: { stampTitle: 'Sea Breeze & Stadium', highlight: 'Blue ocean & Lions town stamp' },
    'zh-CN': { stampTitle: '海风与棒球场', highlight: '南乡海岸蓝天与狮队之城印章' },
    'zh-TW': { stampTitle: '海風與棒球場', highlight: '南鄉海岸藍天與獅隊之城印章' },
    ko: { stampTitle: '바닷바람과 스타디움', highlight: '난고 해안과 라이온즈의 거리 스탬프' },
  },
  ibii: {
    en: { stampTitle: 'Nichinan Coast Panorama', highlight: 'Horizon & palm trees coastal stamp' },
    'zh-CN': { stampTitle: '日南海岸绝景', highlight: '海平线与椰林海岸风光印章' },
    'zh-TW': { stampTitle: '日南海岸絕景', highlight: '海平線與椰林海岸風光印章' },
    ko: { stampTitle: '니치난 해안 절경 뷰', highlight: '수평선과 야자수를 만나는 해변 스탬프' },
  },
  kitago: {
    en: { stampTitle: 'Cedar Woods & Onsen', highlight: 'Obi cedar aroma & Kitago Onsen stamp' },
    'zh-CN': { stampTitle: '杉林与温泉疗愈', highlight: '饫肥杉木清香与北乡温泉印章' },
    'zh-TW': { stampTitle: '杉林與溫泉療癒', highlight: '飫肥杉木清香與北鄉溫泉印章' },
    ko: { stampTitle: '삼나무 숲과 온천 힐링', highlight: '오비 삼나무 향과 기타고 온천 스탬프' },
  },
};

const MILESTONE_MAP: Record<
  string,
  Record<Exclude<LanguageCode, 'ja'>, { badgeTitle: string; desc: string }>
> = {
  'stamp-2': {
    en: { badgeTitle: 'Nichinan Line Traveler', desc: 'Clear a quest or post a memory at 2 stations!' },
    'zh-CN': { badgeTitle: '日南线旅人', desc: '在2座车站完成任务或发布回忆！' },
    'zh-TW': { badgeTitle: '日南線旅人', desc: '在2座車站完成任務或發佈回憶！' },
    ko: { badgeTitle: '니치난선 트래블러', desc: '2개 역에서 퀘스트 또는 추억 게시를 달성하세요!' },
  },
  'stamp-4': {
    en: { badgeTitle: 'Lost-Time Ace', desc: 'Explore 4 stations and uncover local gems!' },
    'zh-CN': { badgeTitle: '日南候车达人', desc: '巡游4座车站，发掘本地魅力！' },
    'zh-TW': { badgeTitle: '日南候車達人', desc: '巡遊4座車站，發掘在地魅力！' },
    ko: { badgeTitle: '니치난 로스타임 달인', desc: '4개 역을 돌며 지역의 매력을 발굴하세요!' },
  },
  'stamp-6': {
    en: { badgeTitle: 'JR Nichinan Line Master', desc: 'Legendary explorer who collected all 6 station stamps!' },
    'zh-CN': { badgeTitle: 'JR日南线 全站制霸', desc: '集齐全部6站印章的传说级探险家！' },
    'zh-TW': { badgeTitle: 'JR日南線 全站制霸', desc: '集齊全部6站印章的傳說級探險家！' },
    ko: { badgeTitle: 'JR 니치난선 전역 컴플리트', desc: '6개 역 스탬프를 모두 모은 전설의 탐험가!' },
  },
};

export function translateStationName(name: string, lang: LanguageCode): string {
  return pick(lang, name, STATION_NAME_MAP, name);
}

export function translateStationShort(name: string, lang: LanguageCode): string {
  if (lang === 'ja') return name.replace('駅', '');
  const full = translateStationName(name, lang);
  if (lang === 'en') return full.replace(' Sta.', '');
  if (lang === 'ko') return full.replace('역', '');
  return full.replace('站', '');
}

export function translateStationNote(note: string, lang: LanguageCode): string {
  return pick(lang, note, STATION_NOTE_MAP, note);
}

export function translateTrainDest(dest: string, lang: LanguageCode): string {
  return pick(lang, dest, TRAIN_DEST_MAP, dest);
}

export function translateTrainType(trainType: string, lang: LanguageCode): string {
  return pick(lang, trainType, TRAIN_TYPE_MAP, trainType);
}

export function translateTrainName(name: string | undefined, lang: LanguageCode): string {
  if (!name) return '';
  return pick(lang, name, TRAIN_NAME_MAP, name);
}

export function translateTrainNote(note: string | undefined, lang: LanguageCode): string {
  if (!note) return '';
  return pick(lang, note, TRAIN_NOTE_MAP, note);
}

export function translateRankTitle(title: string, lang: LanguageCode): string {
  return pick(lang, title, RANK_MAP, title);
}

export function translateSoloLevelTitle(title: string, lang: LanguageCode): string {
  return pick(lang, title, SOLO_LEVEL_MAP, title);
}

export function translateGroupLevelTitle(title: string, lang: LanguageCode): string {
  return pick(lang, title, GROUP_LEVEL_MAP, title);
}

export function translateUnit(unit: string, lang: LanguageCode): string {
  return pick(lang, unit, UNIT_MAP, unit);
}

export function translateCompassLabel(jaLabel: string, lang: LanguageCode): string {
  return pick(lang, jaLabel, COMPASS_MAP, jaLabel);
}

export function translateSampleLabel(id: string, fallback: string, lang: LanguageCode): string {
  return pick(lang, fallback, SAMPLE_LABEL_MAP, id);
}

export function translateCoupon(coupon: Coupon, lang: LanguageCode): Coupon {
  if (lang === 'ja') return coupon;
  const entry = COUPON_MAP[coupon.id]?.[lang];
  if (!entry) return coupon;
  return { ...coupon, ...entry };
}

export function translateSoloMission(mission: SoloMission, lang: LanguageCode): SoloMission {
  if (lang === 'ja') return mission;
  const entry = SOLO_MISSION_MAP[mission.id]?.[lang];
  return {
    ...mission,
    title: entry?.title ?? mission.title,
    desc: entry?.desc ?? mission.desc,
    unit: translateUnit(mission.unit, lang),
  };
}

export function translateGroupMission(mission: GroupMission, lang: LanguageCode): GroupMission {
  if (lang === 'ja') return mission;
  return {
    ...mission,
    title: pick(lang, mission.title, GROUP_MISSION_TITLE_MAP, mission.title),
    unit: translateUnit(mission.unit, lang),
  };
}

export function translateStamp(stamp: StationStampInfo, lang: LanguageCode): StationStampInfo {
  if (lang === 'ja') return stamp;
  const entry = STAMP_MAP[stamp.stationId]?.[lang];
  if (!entry) return stamp;
  return { ...stamp, ...entry };
}

export function translateStampMilestone(
  milestone: StampMilestone,
  lang: LanguageCode
): StampMilestone {
  if (lang === 'ja') return milestone;
  const entry = MILESTONE_MAP[milestone.id]?.[lang];
  if (!entry) return milestone;
  return { ...milestone, ...entry };
}

export function formatDurationLocalized(minutes: number, lang: LanguageCode): string {
  const hrs = Math.floor(minutes / 60);
  const rem = minutes % 60;
  if (lang === 'en') {
    if (minutes < 60) return `${minutes} min`;
    return rem === 0 ? `${hrs} hr` : `${hrs}h ${rem}m`;
  }
  if (lang === 'zh-CN') {
    if (minutes < 60) return `${minutes}分钟`;
    return rem === 0 ? `${hrs}小时` : `${hrs}小时${rem}分`;
  }
  if (lang === 'zh-TW') {
    if (minutes < 60) return `${minutes}分鐘`;
    return rem === 0 ? `${hrs}小時` : `${hrs}小時${rem}分`;
  }
  if (lang === 'ko') {
    if (minutes < 60) return `${minutes}분`;
    return rem === 0 ? `${hrs}시간` : `${hrs}시간 ${rem}분`;
  }
  if (minutes < 60) return `${minutes}分`;
  return rem === 0 ? `${hrs}時間` : `${hrs}時間${rem}分`;
}

export function formatMinutesUntilLocalized(minutes: number, lang: LanguageCode): string {
  const hrs = Math.floor(minutes / 60);
  const rem = minutes % 60;
  if (lang === 'en') {
    if (minutes < 60) return `in ${minutes}m`;
    return rem === 0 ? `in ${hrs}h` : `in ${hrs}h ${rem}m`;
  }
  if (lang === 'zh-CN') {
    if (minutes < 60) return `${minutes}分钟后`;
    return rem === 0 ? `${hrs}小时后` : `${hrs}小时${rem}分后`;
  }
  if (lang === 'zh-TW') {
    if (minutes < 60) return `${minutes}分鐘後`;
    return rem === 0 ? `${hrs}小時後` : `${hrs}小時${rem}分後`;
  }
  if (lang === 'ko') {
    if (minutes < 60) return `${minutes}분 후`;
    return rem === 0 ? `${hrs}시간 후` : `${hrs}시간 ${rem}분 후`;
  }
  if (minutes < 60) return `あと${minutes}分`;
  return rem === 0 ? `あと${hrs}時間` : `あと${hrs}時間${rem}分`;
}

export function formatDistanceKmLocalized(distanceKm: number, lang: LanguageCode): string {
  const prefix =
    lang === 'en' ? '~' : lang === 'ko' ? '약 ' : '約';
  if (distanceKm < 1) {
    const meters = Math.max(10, Math.round((distanceKm * 1000) / 10) * 10);
    return `${prefix}${meters}m`;
  }
  if (distanceKm < 10) {
    return `${prefix}${distanceKm.toFixed(1)}km`;
  }
  return `${prefix}${Math.round(distanceKm)}km`;
}

export function formatDistanceMetersLocalized(meters: number, lang: LanguageCode): string {
  const prefix =
    lang === 'en' ? '~' : lang === 'ko' ? '약 ' : '約';
  if (meters < 1000) {
    return `${prefix}${Math.max(1, Math.round(meters))}m`;
  }
  return `${prefix}${(meters / 1000).toFixed(1)}km`;
}

export function formatCountdownLocalized(sec: number, lang: LanguageCode): string {
  const hrs = Math.floor(sec / 3600);
  const mins = Math.floor((sec % 3600) / 60);
  const remSec = sec % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(remSec).padStart(2, '0');
  if (lang === 'en') {
    return hrs > 0 ? `${hrs}h ${mm}m ${ss}s` : `${mm}m ${ss}s`;
  }
  if (lang === 'zh-CN') {
    return hrs > 0 ? `${hrs}小时 ${mm}分 ${ss}秒` : `${mm}分 ${ss}秒`;
  }
  if (lang === 'zh-TW') {
    return hrs > 0 ? `${hrs}小時 ${mm}分 ${ss}秒` : `${mm}分 ${ss}秒`;
  }
  if (lang === 'ko') {
    return hrs > 0 ? `${hrs}시간 ${mm}분 ${ss}초` : `${mm}분 ${ss}초`;
  }
  return hrs > 0 ? `${hrs}時間 ${mm}分 ${ss}秒` : `${mm}分 ${ss}秒`;
}
