import { LanguageCode, QuestClearCondition } from '../types';

type ConditionLangMap = Partial<
  Record<Exclude<LanguageCode, 'ja'>, QuestClearCondition>
>;

export const QUEST_CONDITION_TRANSLATIONS: Record<string, ConditionLangMap> = {
  'q-10-1': {
    en: {
      checkpoints: [
        'Find a safe photo spot behind the yellow platform warning line',
        'Line up an angle showing the station sign or Nichinan train',
      ],
      challenge: {
        type: 'quiz',
        question: 'What is the signature body color of the classic JR Nichinan Line KiHa 40 trains?',
        options: [
          'Pure Shinkansen White',
          'Bright Nichinan Yellow',
          'Neon Green Camo',
        ],
        correctIndex: 1,
        explanation: 'The cheerful yellow diesel cars matching Miyazaki sunshine and citrus are a local icon!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '确认在站台黄色安全线内侧的安全拍摄位置',
        '找好能拍到站牌或日南线黄色列车的角度',
      ],
      challenge: {
        type: 'quiz',
        question: 'JR日南线经典列车（KiHa 40系）最具代表性的车身颜色是？',
        options: [
          '纯白新干线配色',
          '亮眼日南黄（黄色）',
          '荧光绿迷彩',
        ],
        correctIndex: 1,
        explanation: '宛如宫崎阳光与柑橘般明快的黄色列车，是日南线的人气象征！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '確認在月台黃色警戒線內側的安全拍攝位置',
        '找好能拍到站牌或日南線黃色列車的角度',
      ],
      challenge: {
        type: 'quiz',
        question: 'JR日南線經典列車（KiHa 40系）最具代表性的車身顏色是？',
        options: [
          '純白新幹線配色',
          '亮眼日南黃（黃色）',
          '螢光綠迷彩',
        ],
        correctIndex: 1,
        explanation: '宛如宮崎陽光與柑橘般明快的黃色列車，是日南線的人氣象徵！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '승강장 노란 점자 블록 안쪽의 안전한 촬영 위치를 확인했다',
        '역명판 또는 니치난선 열차가 잘 보이는 구도를 찾았다',
      ],
      challenge: {
        type: 'quiz',
        question: 'JR 니치난선을 달리는 명물 열차(키하 40계)의 상징 색상은?',
        options: [
          '새하얀 신칸센 컬러',
          '선명한 니치난 옐로우(노란색)',
          '형광 초록 카모플라주',
        ],
        correctIndex: 1,
        explanation: '미야자키의 햇살과 감귤을 닮은 밝은 노란색 디젤 열차가 지역 명물입니다!',
      },
      requirePhoto: true,
    },
  },
  'q-15-1': {
    en: {
      checkpoints: [
        'Set a concrete mini-goal (pages or vocab words) for this wait',
        'Focus on reading or studying without checking social feeds',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 15,
        label: '15-Sec Focus Start Challenge',
        hint: 'Put distractions aside for 15 seconds to lock into focus mode—keep going after it finishes!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '定好本次候车要完成的页数或单词量小目标',
        '利用发车前的空档专注学习或阅读',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 15,
        label: '15秒 专注开启挑战',
        hint: '先放下干扰专注15秒进入学习状态！完成后也可继续学习。',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '訂好這次候車要完成的頁數或單字量小目標',
        '利用發車前的空檔專注學習或閱讀',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 15,
        label: '15秒 專注開啟挑戰',
        hint: '先放下干擾專注15秒進入學習狀態！完成後也可繼續學習。',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '오늘 진행할 페이지 수나 단어 수 등 작은 목표를 정했다',
        '출발 전 대기 시간을 활용해 집중해서 공부·독서를 했다',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 15,
        label: '15초 집중 스타트 챌린지',
        hint: '15초간 심호흡하며 집중 모드로 들어가 보세요! 완료 후에도 계속 이어갈 수 있습니다.',
      },
      requirePhoto: true,
    },
  },
  'q-15-2': {
    en: {
      checkpoints: [
        'Browse the vending machines or kiosk in/near the station',
        'Spot a Miyazaki or Southern Kyushu specialty drink',
      ],
      challenge: {
        type: 'quiz',
        question: 'Which local company makes Miyazaki’s beloved dairy drink "Yoghurppe"?',
        options: [
          'Hokkaido Milk Co.',
          'Okinawa Citrus House',
          'Dairy (Minami-Nihon Rakuno Kyodo)',
        ],
        correctIndex: 2,
        explanation: 'Based in Miyakonojo, Miyazaki, Dairy has made Yoghurppe a regional classic for decades!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '查看站内或站前自动贩卖机与小卖部的饮品区',
        '找到一款宫崎或南九州限定的特色饮品',
      ],
      challenge: {
        type: 'quiz',
        question: '宫崎人气经典乳酸菌饮品“Yoghurppe”是由哪家公司生产的？',
        options: [
          '北海道牛奶工坊',
          '冲绳香檬堂',
          'Dairy（南日本酪农协同）',
        ],
        correctIndex: 2,
        explanation: '总部位于宫崎县都城市的“Dairy（南日本酪农协同）”打造的国民级饮品！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '查看站內或站前自動販賣機與小賣部的飲品區',
        '找到一款宮崎或南九州限定的特色飲品',
      ],
      challenge: {
        type: 'quiz',
        question: '宮崎人氣經典乳酸菌飲品「Yoghurppe」是由哪家公司生產的？',
        options: [
          '北海道牛奶工坊',
          '沖繩香檬堂',
          'Dairy（南日本酪農協同）',
        ],
        correctIndex: 2,
        explanation: '總部位於宮崎縣都城市的「Dairy（南日本酪農協同）」打造的國民級飲品！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '역 구내·역 앞 자판기나 매점의 음료 라인업을 확인했다',
        '미야자키·남규슈만의 특별한 음료를 하나 찾았다',
      ],
      challenge: {
        type: 'quiz',
        question: '미야자키의 대표 유산균 음료 "요구르페"를 만드는 회사는?',
        options: [
          '홋카이도 밀크 공방',
          '오키나와 시콰사당',
          '데어리(미나미니혼 낙농협동)',
        ],
        correctIndex: 2,
        explanation: '미야자키현 미야코노조시에 본사를 둔 데어리의 스테디셀러입니다!',
      },
      requirePhoto: true,
    },
  },
  'q-20-1': {
    en: {
      checkpoints: [
        'Find an Obi cedar bench or wooden sign near the station plaza',
        'Observe the wood grain and warm craftsmanship up close',
      ],
      challenge: {
        type: 'quiz',
        question: 'Why was Nichinan’s Obi cedar prized for traditional wooden shipbuilding?',
        options: [
          'High resin content makes it light and rot-resistant',
          'It is heavier than iron and sinks fast',
          'It grows 100 meters tall in one year',
        ],
        correctIndex: 0,
        explanation: 'Rich natural oils make Obi cedar durable against moisture and seawater while staying flexible!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '在站前候车处或广场寻找饫肥杉木制作的长椅或指示牌',
        '仔细观察细腻的木纹与木材的温暖质感',
      ],
      challenge: {
        type: 'quiz',
        question: '日南特产“饫肥杉”自江户时代起就被视为造船良材的原因是？',
        options: [
          '富含油脂，质轻且耐水防腐',
          '比铁还重、容易沉入水中',
          '一年就能长到100米高',
        ],
        correctIndex: 0,
        explanation: '丰富的天然树脂让饫肥杉耐潮耐海水，且韧性十足！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '在站前候車處或廣場尋找飫肥杉木製作的長椅或指示牌',
        '仔細觀察細膩的木紋與木材的溫暖質感',
      ],
      challenge: {
        type: 'quiz',
        question: '日南特產「飫肥杉」自江戶時代起就被視為造船良材的原因是？',
        options: [
          '富含油脂，質輕且耐水防腐',
          '比鐵還重、容易沉入水中',
          '一年就能長到100公尺高',
        ],
        correctIndex: 0,
        explanation: '豐富的天然樹脂讓飫肥杉耐潮耐海水，且韌性十足！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '역 앞 대합실이나 광장에서 오비 삼나무 벤치·안내판을 찾았다',
        '고운 나뭇결과 나무의 따뜻한 질감을 자세히 관찰했다',
      ],
      challenge: {
        type: 'quiz',
        question: '니치난 특산품 "오비 삼나무"가 에도 시대부터 목선 재료로 각광받은 이유는?',
        options: [
          '송진(유분)이 많아 가볍고 물과 부식에 강해서',
          '철보다 무거워서 잘 가라앉기 때문에',
          '1년 만에 키가 100m까지 자라서',
        ],
        correctIndex: 0,
        explanation: '풍부한 수지 덕분에 습기와 바닷물에 강하고 휘어지기 쉬워 최고의 목선재로 꼽혔습니다!',
      },
      requirePhoto: true,
    },
  },
  'q-20-2': {
    en: {
      checkpoints: [
        'Step out to the station plaza or ocean-view side',
        'Spot a tropical Nichinan view with sky, sea, or palm trees',
      ],
      challenge: {
        type: 'report',
        prompt: 'Write a quick note about the sky colors, sea view, or breeze today',
        placeholder: 'e.g., Clear blue sky and swaying palm trees felt so tropical!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '来到站前广场或视野开阔的靠海一侧',
        '找到包含蓝天、大海或棕榈树的南国风光',
      ],
      challenge: {
        type: 'report',
        prompt: '用一句话记录今天看到的天空色彩或海风感受',
        placeholder: '例：万里无云的蓝天配棕榈树充满南国度假感！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '來到站前廣場或視野開闊的靠海一側',
        '找到包含藍天、大海或棕櫚樹的南國風光',
      ],
      challenge: {
        type: 'report',
        prompt: '用一句話記錄今天看到的天空色彩或海風感受',
        placeholder: '例：萬里無雲的藍天配棕櫚樹充滿南國度假感！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '역 앞 광장이나 바다가 보이는 탁 트인 곳으로 나왔다',
        '하늘·바다·야자수 등 남국 니치난다운 풍경을 찾았다',
      ],
      challenge: {
        type: 'report',
        prompt: '오늘 올려다본 하늘빛과 바다 분위기, 바람 느낌을 한 줄로 기록해 보세요',
        placeholder: '예: 구름 한 점 없는 파란 하늘과 야자수가 남국 분위기 최고였어요!',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-20-3': {
    en: {
      checkpoints: [
        'Check the local hot-spring boards and maps around Kitago Sta.',
        'Take in the relaxing mountain scenery near the rotary',
      ],
      challenge: {
        type: 'quiz',
        question: 'Which scenic waterfall gorge near Kitago is among Japan’s Top 100 Waterfalls?',
        options: [
          'Aoshima Jungle Gorge',
          'Inohae Gorge (Inohae Keikoku)',
          'Takachiho Gorge',
        ],
        correctIndex: 1,
        explanation: 'Inohae Gorge is famous for mossy forest trails and its cascading waterfalls!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '在北乡站环岛周边查看温泉导览牌与观光地图',
        '感受群山环绕的温泉乡氛围',
      ],
      challenge: {
        type: 'quiz',
        question: '北乡站信息牌上常出现的“日本瀑布百选”关联绝景溪谷是？',
        options: [
          '青岛丛林溪谷',
          '猪八重溪谷',
          '高千穗峡',
        ],
        correctIndex: 1,
        explanation: '拥有大大小小瀑布与翠绿苔藓森林的“猪八重溪谷”是北乡的人气疗愈胜地！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '在北鄉站圓環周邊查看溫泉導覽牌與觀光地圖',
        '感受群山環繞的溫泉鄉氛圍',
      ],
      challenge: {
        type: 'quiz',
        question: '北鄉站資訊牌上常出現的「日本瀑布百選」關聯絕景溪谷是？',
        options: [
          '青島叢林溪谷',
          '豬八重溪谷',
          '高千穗峽',
        ],
        correctIndex: 1,
        explanation: '擁有大大小小瀑布與翠綠苔蘚森林的「豬八重溪谷」是北鄉的人氣療癒勝地！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '기타고역 로터리 주변에서 온천 안내판과 지도를 확인했다',
        '산자락과 온천 마을의 여유로운 분위기를 느끼며 산책했다',
      ],
      challenge: {
        type: 'quiz',
        question: '기타고역 안내판에도 등장하는 일본 폭포 100선으로 유명한 아름다운 계곡은?',
        options: [
          '아오시마 정글 계곡',
          '이노하에 계곡',
          '다카치호 협곡',
        ],
        correctIndex: 1,
        explanation: '크고 작은 폭포와 이끼 낀 숲이 펼쳐진 이노하에 계곡은 기타고의 대표 힐링 명소입니다!',
      },
      requirePhoto: true,
    },
  },
  'q-25-1': {
    en: {
      checkpoints: [
        'Pick out a cold treat from a nearby shop or convenience store',
        'Confirm you have time to finish it before boarding',
      ],
      challenge: {
        type: 'report',
        prompt: 'Write the name and flavor impression of the ice cream you picked',
        placeholder: 'e.g., Picked a mango ice bar—super refreshing in the sun!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '在车站附近的便利店或小店挑选喜欢的冰品甜点',
        '确认好乘车前能从容吃完的时间',
      ],
      challenge: {
        type: 'report',
        prompt: '写下选择的冰淇淋名称和品尝感想',
        placeholder: '例：买了芒果口味雪糕，清爽香甜超解暑！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '在車站附近的便利商店或小店挑選喜歡的冰品甜點',
        '確認好乘車前能從容吃完的時間',
      ],
      challenge: {
        type: 'report',
        prompt: '寫下選擇的冰淇淋名稱和品嚐感想',
        placeholder: '例：買了芒果口味雪糕，清爽香甜超消暑！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '역 근처 편의점이나 매점에서 시원한 디저트를 골랐다',
        '열차에 들고 타지 않도록 승강장 복귀 전 다 먹을 시간을 확인했다',
      ],
      challenge: {
        type: 'report',
        prompt: '고른 아이스크림 이름과 맛에 대한 소감을 적어보세요',
        placeholder: '예: 망고 맛 아이스크림을 골랐는데 더운 날 딱 상큼했어요!',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-30-2': {
    en: {
      checkpoints: [
        'Walk safely around the station area for at least 10 minutes',
        'Spot an appealing street corner, sign, or lighting angle',
      ],
      challenge: {
        type: 'report',
        prompt: 'Share what you liked most about your snap spot today',
        placeholder: 'e.g., Caught the golden afternoon light right over the station street!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '在车站周边安全步行区域漫步10分钟以上',
        '找到喜欢的街角景致或光线漂亮的角落',
      ],
      challenge: {
        type: 'report',
        prompt: '用一句话记录这张精选照片的亮点',
        placeholder: '例：傍晚柔和的光线映在站前老招牌上特别有氛围',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '在車站周邊安全步行區域漫步10分鐘以上',
        '找到喜歡的街角景致或光線漂亮的角落',
      ],
      challenge: {
        type: 'report',
        prompt: '用一句話記錄這張精選照片的亮點',
        placeholder: '例：傍晚柔和的光線映在站前老招牌上特別有氛圍',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '역 주변 안전하게 걸을 수 있는 곳을 10분 이상 산책했다',
        '마음에 드는 거리 풍경이나 빛이 예쁜 장소를 찾았다',
      ],
      challenge: {
        type: 'report',
        prompt: '이번 베스트 샷의 포인트나 느낌을 한 줄로 남겨보세요',
        placeholder: '예: 노을빛과 레트로한 역 앞 간판이 어우러지는 각도로 찍었어요',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-45-1': {
    en: {
      checkpoints: [
        'Spot 3+ retro shop signs or decorations along the arcade/street',
        'Check your turnaround time to return 5 minutes before departure',
      ],
      challenge: {
        type: 'report',
        prompt: 'Describe the most memorable retro sign or alley you found',
        placeholder: 'e.g., Loved the hand-painted shop sign and Carp banners!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '在商店街拱廊或老街漫步，发现3处以上复古招牌',
        '确认好折返时间，确保发车前5分钟回到站台',
      ],
      challenge: {
        type: 'report',
        prompt: '记录下最让你印象深刻的复古招牌、小店或小巷风景',
        placeholder: '例：手写字体的老店铺招牌搭配红色应援旗非常有韵味',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '在商店街拱廊或老街漫步，發現3處以上復古招牌',
        '確認好折返時間，確保發車前5分鐘回到月台',
      ],
      challenge: {
        type: 'report',
        prompt: '記錄下最讓你印象深刻的復古招牌、小店或小巷風景',
        placeholder: '例：手寫字體的老店鋪招牌搭配紅色應援旗非常有韻味',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '상점가 아케이드나 거리를 걸으며 레트로한 간판을 3개 이상 찾았다',
        '출발 5분 전 역으로 돌아올 수 있도록 반환 시각을 확인했다',
      ],
      challenge: {
        type: 'report',
        prompt: '가장 인상 깊었던 간판·가게·골목 풍경을 기록해 보세요',
        placeholder: '예: 손글씨 간판과 카프 응원 깃발이 조화를 이뤄 운치 있었어요',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-45-2': {
    en: {
      checkpoints: [
        'Visit a local shop selling Obi-ten or Obi-style omelet',
        'Taste and appreciate the fresh local specialty safely',
      ],
      challenge: {
        type: 'quiz',
        question: 'What gives Nichinan’s signature "Obi-ten" its gentle sweet-savory flavor?',
        options: [
          'Mochi rice and red bean paste',
          'Potato and melted cheese',
          'Fish paste, tofu, and brown sugar',
        ],
        correctIndex: 2,
        explanation: 'Local fish paste blended with tofu, brown sugar, and miso gives Obi-ten its signature softness!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '前往出售“饫肥天妇罗”或当地小吃的车站周边店铺',
        '品尝刚出锅的香气与独特口感',
      ],
      challenge: {
        type: 'quiz',
        question: '日南灵魂美食“饫肥天妇罗（おび天）”带有微甜风味的主要原料是？',
        options: [
          '糯米与红豆沙',
          '土豆与芝士',
          '鱼浆、豆腐与黑糖',
        ],
        correctIndex: 2,
        explanation: '以近海鱼浆混合豆腐、黑糖与味噌油炸而成，是日南传承已久的乡土美味！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '前往販售「飫肥天婦羅」或當地小吃的車站周邊店家',
        '品嚐剛出鍋的香氣與獨特口感',
      ],
      challenge: {
        type: 'quiz',
        question: '日南靈魂美食「飫肥天婦羅（おび天）」帶有微甜風味的主要原料是？',
        options: [
          '糯米與紅豆沙',
          '馬鈴薯與起司',
          '魚漿、豆腐與黑糖',
        ],
        correctIndex: 2,
        explanation: '以近海魚漿混合豆腐、黑糖與味噌油炸而成，是日南傳承已久的鄉土美味！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '오비텐이나 현지 명물을 파는 상점가·가게에 들렀다',
        '갓 만든 맛과 향·식감을 제대로 즐겼다',
      ],
      challenge: {
        type: 'quiz',
        question: '니치난의 소울푸드 "오비텐"의 은은한 단맛을 내는 주재료 조합은?',
        options: [
          '찹쌀과 팥앙금',
          '감자와 치즈',
          '생선 살·두부·흑설탕',
        ],
        correctIndex: 2,
        explanation: '근해 생선 살에 두부와 흑설탕·된장을 섞어 튀겨내는 니치난 전통 명물입니다!',
      },
      requirePhoto: true,
    },
  },
  'q-50-1': {
    en: {
      checkpoints: [
        'Choose your exact homework or reading goal for this wait',
        'Pace yourself smoothly until the pre-departure alert',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 20,
        label: '20-Sec Study Mode Timer',
        hint: 'Finish the 20-second lock-in timer, then keep powering through your study session!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '在候车室或交流空间定好本次要完成的作业或背诵范围',
        '合理分配时间直到发车提醒响起',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 20,
        label: '20秒 学习开关计时器',
        hint: '完成20秒计时即可进入专注模式，接着一口气完成今日目标吧！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '在候車室或交流空間訂好本次要完成的作業或背誦範圍',
        '合理分配時間直到發車提醒響起',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 20,
        label: '20秒 學習開關計時器',
        hint: '完成20秒計時即可進入專注模式，接著一口氣完成今日目標吧！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '대합실이나 교류 공간에서 오늘 끝낼 과제·암기 분량을 정했다',
        '열차 시각까지 페이스 조절을 하며 공부를 진행했다',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 20,
        label: '20초 공부 스위치 ON 타이머',
        hint: '타이머 완료로 집중 모드 인증! 이어서 대기 시간 목표 분량까지 완주해 보세요.',
      },
      requirePhoto: true,
    },
  },
  'q-60-1': {
    en: {
      checkpoints: [
        'Find a comfy cafe or drink-bar spot near the station',
        'Plan your return to the platform in time for your train',
      ],
      challenge: {
        type: 'report',
        prompt: 'Note your drink choice or a highlight from your chat',
        placeholder: 'e.g., Grabbed melon soda and planned our next weekend trip!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '在车站附近找一家舒适的咖啡馆或餐厅休息',
        '享受饮品与聊天后，算好时间准备回站台',
      ],
      challenge: {
        type: 'report',
        prompt: '记下点的饮品或聊天中的趣事',
        placeholder: '例：一边喝哈密瓜汽水一边和朋友约好了周末出游计划！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '在車站附近找一家舒適的咖啡館或餐廳休息',
        '享受飲品與聊天後，算好時間準備回月台',
      ],
      challenge: {
        type: 'report',
        prompt: '記下點的飲品或聊天中的趣事',
        placeholder: '例：一邊喝哈密瓜汽水一邊和朋友約好了週末出遊計畫！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '역 주변 카페나 가게에서 쉬어갈 자리를 찾았다',
        '음료와 대화를 즐긴 뒤 열차 시각에 맞춰 돌아갈 준비를 했다',
      ],
      challenge: {
        type: 'report',
        prompt: '오늘 고른 음료나 나눈 이야기 주제를 메모해 보세요',
        placeholder: '예: 메론 소다를 마시며 다음 주말 여행 계획을 함께 세웠어요!',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-60-5': {
    en: {
      checkpoints: [
        'Walk from Nango Sta. toward the port or Nango Central Park area',
        'Spot team flags and coastal town vibes before heading back',
      ],
      challenge: {
        type: 'quiz',
        question: 'Which pro baseball team holds spring training in Nango and is celebrated at Nango Sta.?',
        options: [
          'Saitama Seibu Lions',
          'Fukuoka SoftBank Hawks',
          'Yomiuri Giants',
        ],
        correctIndex: 0,
        explanation: 'Nango is the spring camp home of the Saitama Seibu Lions, painted in Lions Blue!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '从南乡站出发往港口或南乡中央公园方向漫步，查看应援旗帜',
        '感受海风与棒球小镇风情后适时折返',
      ],
      challenge: {
        type: 'quiz',
        question: '南乡站与南乡球场每年春季全力应援的日本职棒球队是？',
        options: [
          '埼玉西武狮队',
          '福冈软银鹰队',
          '读卖巨人队',
        ],
        correctIndex: 0,
        explanation: '作为埼玉西武狮的春季集训地，整座车站都装点着标志性的狮队蓝！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '從南鄉站出發往港口或南鄉中央公園方向漫步，查看應援旗幟',
        '感受海風與棒球小鎮風情後適時折返',
      ],
      challenge: {
        type: 'quiz',
        question: '南鄉站與南鄉球場每年春季全力應援的日本職棒球隊是？',
        options: [
          '埼玉西武獅隊',
          '福岡軟銀鷹隊',
          '讀賣巨人隊',
        ],
        correctIndex: 0,
        explanation: '作為埼玉西武獅的春季集訓地，整座車站都裝點著標誌性的獅隊藍！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '난고역 앞에서 항구나 난고 중앙공원 방면 응원 깃발과 거리를 걸었다',
        '바다와 스포츠 타운 난고의 공기를 느끼며 돌아왔다',
      ],
      challenge: {
        type: 'quiz',
        question: '난고역과 난고 스타디움이 매년 봄 전폭 응원하는 프로야구 구단은?',
        options: [
          '사이타마 세이부 라이온즈',
          '후쿠오카 소프트뱅크 호크스',
          '요미우리 자이언츠',
        ],
        correctIndex: 0,
        explanation: '사이타마 세이부 라이온즈의 스프링캠프지로 역 전체가 라이온즈 블루로 꾸며져 있습니다!',
      },
      requirePhoto: true,
    },
  },
  'q-60-6': {
    en: {
      checkpoints: [
        'Walk from Ibii Sta. toward the coastal overlook or walkway',
        'Reach a panoramic viewpoint overlooking the Hyuga-nada Sea',
      ],
      challenge: {
        type: 'report',
        prompt: 'Write what struck you most about the Pacific horizon and waves',
        placeholder: 'e.g., The contrast of deep blue ocean and white surf was amazing!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '从伊比井站走向海岸线或视野开阔的高台步道',
        '到达能俯瞰日向滩海平线的绝佳观景点',
      ],
      challenge: {
        type: 'report',
        prompt: '用一句话记录看到日向滩大海与海平线时的感受',
        placeholder: '例：湛蓝的大海与白色浪花形成的对比格外震撼！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '從伊比井站走向海岸線或視野開闊的高台步道',
        '到達能俯瞰日向灘海平線的絕佳觀景點',
      ],
      challenge: {
        type: 'report',
        prompt: '用一句話記錄看到日向灘大海與海平線時的感受',
        placeholder: '例：湛藍的大海與白色浪花形成的對比格外震撼！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '이비이역을 나와 해안선이나 전망 좋은 언덕 방면으로 걸었다',
        '휴가나다 바다의 파도와 수평선이 한눈에 보이는 뷰포인트에 도착했다',
      ],
      challenge: {
        type: 'report',
        prompt: '휴가나다 바다와 수평선을 보며 느낀 점을 한 줄로 적어보세요',
        placeholder: '예: 푸른 바다와 하얀 파도 물보라의 대비가 정말 장관이었어요!',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-90-1': {
    en: {
      checkpoints: [
        'Visit a local diner or cafe near the station for a meal',
        'Leave enough time after eating to stroll back to the platform',
      ],
      challenge: {
        type: 'quiz',
        question: 'What is the classic Miyazaki pairing poured over Chicken Nanban?',
        options: [
          'Miso sauce + plain mayo',
          'Sweet-tangy vinegar glaze + tartar sauce',
          'Wasabi soy sauce only',
        ],
        correctIndex: 1,
        explanation: 'Crispy chicken dipped in sweet vinegar and topped with rich tartar sauce is Miyazaki’s pride!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '在车站周边的当地食堂或咖啡馆享用正宗午餐',
        '饭后确认好充裕时间返回车站',
      ],
      challenge: {
        type: 'quiz',
        question: '宫崎发源名菜“南蛮炸鸡（Chicken Nanban）”最经典的灵魂搭配是？',
        options: [
          '味噌酱＋蛋黄酱',
          '甜醋汁＋塔塔酱',
          '芥末酱油',
        ],
        correctIndex: 1,
        explanation: '炸鸡裹上酸甜糖醋汁再淋满浓郁塔塔酱，正是地道的宫崎风味！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '在車站周邊的當地食堂或咖啡館享用正宗午餐',
        '飯後確認好充裕時間返回車站',
      ],
      challenge: {
        type: 'quiz',
        question: '宮崎發源名菜「南蠻炸雞（Chicken Nanban）」最經典的靈魂搭配是？',
        options: [
          '味噌醬＋美乃滋',
          '甜醋汁＋塔塔醬',
          '芥末醬油',
        ],
        correctIndex: 1,
        explanation: '炸雞裹上酸甜糖醋汁再淋滿濃郁塔塔醬，正是道地的宮崎風味！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '역 주변 로컬 식당이나 카페에서 든든한 식사를 즐겼다',
        '식사 후 출발 시각에 맞춰 여유 있게 역으로 돌아갈 계획을 세웠다',
      ],
      challenge: {
        type: 'quiz',
        question: '미야자키 발상 향토 요리 "치킨난반"의 정통 소스 조합은?',
        options: [
          '된장 소스 + 마요네즈',
          '단초(아마즈) 소스 + 타르타르 소스',
          '와사비 간장만',
        ],
        correctIndex: 1,
        explanation: '튀긴 닭고기에 새콤달콤한 단초 소스를 입히고 타르타르 소스를 듬뿍 올리는 것이 미야자키식입니다!',
      },
      requirePhoto: true,
    },
  },
  'q-90-2': {
    en: {
      checkpoints: [
        'Set out snacks and drinks at a station bench or nearby park',
        'Clean up all trash and leave the waiting area neat',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 15,
        label: '15-Sec Cozy Tea Party Start',
        hint: 'Take 15 seconds to slow down and enjoy your snack break with friends or solo!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '在车站长椅或附近公园摆好零食与饮品',
        '结束后带走垃圾，保持候车区整洁',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 15,
        label: '15秒 悠闲茶话会启动',
        hint: '忘掉赶车的匆忙，先放松15秒开启快乐的候车茶话会吧！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '在車站長椅或附近公園擺好零食與飲品',
        '結束後帶走垃圾，保持候車區整潔',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 15,
        label: '15秒 悠閒茶話會啟動',
        hint: '忘掉趕車的匆忙，先放鬆15秒開啟快樂的候車茶話會吧！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '가져온 간식과 음료를 벤치나 테이블에 가지런히 놓았다',
        '쓰레기는 챙겨 가고 깨끗한 상태로 대기 시간을 즐겼다',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 15,
        label: '15초 여유 티타임 시작',
        hint: '바쁜 마음을 내려놓고 15초 휴식! 좋아하는 간식과 함께 즐겨보세요.',
      },
      requirePhoto: true,
    },
  },
  'q-120-2': {
    en: {
      checkpoints: [
        'Walk from Aburatsu Sta. to the Horikawa Canal & Red Brick Hall area',
        'Explore the historic canal bridges and harbor boats',
      ],
      challenge: {
        type: 'quiz',
        question: 'Why was Aburatsu’s Horikawa Canal dug by hand during the Edo period?',
        options: [
          'To pipe hot spring water',
          'To build a submerged railway',
          'To float harvested Obi cedar to Aburatsu Port',
        ],
        correctIndex: 2,
        explanation: 'Workers dug the canal over ~2 years so prized Obi cedar logs could be floated safely to the harbor!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '从油津站步行至堀川运河、油津红砖馆及油津港周边',
        '参观历史运河、石桥与停泊的渔船风景',
      ],
      challenge: {
        type: 'quiz',
        question: '江户时代在油津开凿“堀川运河”的主要目的是什么？',
        options: [
          '引流温泉水',
          '修建水上铁路',
          '将采伐的饫肥杉木水运至港口',
        ],
        correctIndex: 2,
        explanation: '为了让山里采伐的饫肥杉安全运往油津港，当年耗时约两年人工开凿了这条运河！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '從油津站步行至堀川運河、油津紅磚館及油津港周邊',
        '參觀歷史運河、石橋與停泊的漁船風景',
      ],
      challenge: {
        type: 'quiz',
        question: '江戶時代在油津開鑿「堀川運河」的主要目的是什麼？',
        options: [
          '引流溫泉水',
          '修建水上鐵路',
          '將採伐的飫肥杉木水運至港口',
        ],
        correctIndex: 2,
        explanation: '為了讓山裡採伐的飫肥杉安全運往油津港，當年耗時約兩年人工開鑿了這條運河！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '아부라쓰역에서 호리카와 운하·아부라쓰 아카렌가관·항구 주변까지 걸어갔다',
        '역사 깊은 운하와 돌다리, 정박한 어선 풍경을 둘러보았다',
      ],
      challenge: {
        type: 'quiz',
        question: '에도 시대에 아부라쓰의 "호리카와 운하"를 판 주된 목적은?',
        options: [
          '온천수를 끌어오기 위해',
          '물 위 철도를 놓기 위해',
          '벌목한 오비 삼나무를 항구로 운반하기 위해',
        ],
        correctIndex: 2,
        explanation: '산에서 베어낸 오비 삼나무를 안전하게 아부라쓰항으로 옮기기 위해 약 2년간 손으로 팠습니다!',
      },
      requirePhoto: true,
    },
  },
  'q-120-3': {
    en: {
      checkpoints: [
        'Stroll from Obi Sta. to Otemon Gate and the Samurai District',
        'Enjoy the castle town and head back in plenty of time',
      ],
      challenge: {
        type: 'quiz',
        question: 'What is the traditional seated archery pastime unique to Obi Castle Town?',
        options: [
          'Yabusame (horseback archery)',
          'Shihanmato (quarter-size archery)',
          '100m Olympic Archery',
        ],
        correctIndex: 1,
        explanation: 'Shihanmato uses a smaller bow and target from a seated posture—a beloved Obi tradition!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '从饫肥站步行至大手门与武家屋敷城下町区域漫游',
        '欣赏古城风光并按时返回车站',
      ],
      challenge: {
        type: 'quiz',
        question: '饫肥城下町自古流传下来、需要跪坐射箭的传统弓道游艺是？',
        options: [
          '流镝马（骑射）',
          '四半的（Shihanmato）',
          '百米竞技射箭',
        ],
        correctIndex: 1,
        explanation: '“四半的”是至今仍能在饫肥城下町多处体验的特色传统文化！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '從飫肥站步行至大手門與武家屋敷城下町區域漫遊',
        '欣賞古城風光並按時返回車站',
      ],
      challenge: {
        type: 'quiz',
        question: '飫肥城下町自古流傳下來、需要跪坐射箭的傳統弓道遊藝是？',
        options: [
          '流鏑馬（騎射）',
          '四半的（Shihanmato）',
          '百公尺競技射箭',
        ],
        correctIndex: 1,
        explanation: '「四半的」是至今仍能在飫肥城下町多處體驗的特色傳統文化！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '오비역을 나와 오테몬과 성하마을 거리·돌담 구역을 산책했다',
        '역사 풍경을 즐기며 돌아가는 열차에 맞춰 복귀했다',
      ],
      challenge: {
        type: 'quiz',
        question: '오비 성하마을에 전해 내려오는 앉아서 활을 쏘는 전통 궁술 놀이는?',
        options: [
          '야부사메(말 타기 활쏘기)',
          '시한마토',
          '100m 양궁',
        ],
        correctIndex: 1,
        explanation: '시한마토는 성하마을 곳곳에서 직접 체험할 수 있는 오비만의 전통 문화입니다!',
      },
      requirePhoto: true,
    },
  },
  'q-120-5': {
    en: {
      checkpoints: [
        'Walk along the green roads toward Kitago Onsen area',
        'Take deep breaths and return safely before departure',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 20,
        label: '20-Sec Forest Bathing Breath',
        hint: 'Look up from your screen for 20 seconds and enjoy Kitago’s fresh mountain air!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '从北乡站沿着绿意盎然的道路悠闲漫步前往温泉区方向',
        '深呼吸放松身心，并在发车前安全返程',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 20,
        label: '20秒 森林浴深呼吸计时',
        hint: '暂时离开手机屏幕20秒，尽情呼吸北乡群山间的清新空气吧！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '從北鄉站沿著綠意盎然的道路悠閒漫步前往溫泉區方向',
        '深呼吸放鬆身心，並在發車前安全返程',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 20,
        label: '20秒 森林浴深呼吸計時',
        hint: '暫時離開手機螢幕20秒，盡情呼吸北鄉群山間的清新空氣吧！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '기타고역에서 푸른 숲길과 온천 지역 방면을 여유롭게 걸었다',
        '깊게 숨을 쉬며 리프레시하고 열차 출발 전에 복귀했다',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 20,
        label: '20초 삼림욕·심호흡 타임',
        hint: '20초간 스마트폰에서 눈을 떼고 기타고의 산과 맑은 공기를 느껴보세요!',
      },
      requirePhoto: true,
    },
  },
  'q-aburatsu-10': {
    en: {
      checkpoints: [
        'Spot the red "Carp Aburatsu Sta." sign and red postbox outside',
        'Frame your photo safely away from rotary traffic',
      ],
      challenge: {
        type: 'quiz',
        question: 'Why is Aburatsu Station painted bright red as "Carp Aburatsu Station"?',
        options: [
          'The Hiroshima Toyo Carp hold spring camp in Nichinan',
          'Only red trains are allowed to stop there',
          'Every mailbox in the city is oversized',
        ],
        correctIndex: 0,
        explanation: 'Celebrating the Hiroshima Toyo Carp’s spring training tradition in Nichinan since 1963!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '在站前环岛找到“鲤鱼油津站”的红色招牌和红色邮筒',
        '注意周围车辆与行人，在安全位置拍摄',
      ],
      challenge: {
        type: 'quiz',
        question: '油津站整座站舍装饰成火红“鲤鱼油津站”的原因是？',
        options: [
          '广岛东洋鲤鱼队长期在日南举行春季集训',
          '这里只停靠红色列车',
          '日南市的邮筒全都是特大号',
        ],
        correctIndex: 0,
        explanation: '为纪念自1963年起扎根日南的广岛东洋鲤鱼春训传统，站舍化身一片火红！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '在站前圓環找到「鯉魚油津站」的紅色招牌和紅色郵筒',
        '注意周圍車輛與行人，在安全位置拍攝',
      ],
      challenge: {
        type: 'quiz',
        question: '油津站整座站舍裝飾成火紅「鯉魚油津站」的原因是？',
        options: [
          '廣島東洋鯉魚隊長期在日南舉行春季集訓',
          '這裡只停靠紅色列車',
          '日南市的郵筒全都是特大號',
        ],
        correctIndex: 0,
        explanation: '為紀念自1963年起扎根日南的廣島東洋鯉魚春訓傳統，站舍化身一片火紅！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '역 앞 로터리에서 "카프 아부라쓰역" 빨간 간판과 빨간 우체통을 찾았다',
        '차량과 보행자에 주의하며 안전한 위치에서 촬영했다',
      ],
      challenge: {
        type: 'quiz',
        question: '아부라쓰역이 새빨간 "카프 아부라쓰역"으로 꾸며진 이유는?',
        options: [
          '히로시마 도요 카프가 니치난에서 스프링캠프를 열기 때문에',
          '빨간 열차만 정차하기 때문에',
          '니치난의 우체통이 전부 초대형이라서',
        ],
        correctIndex: 0,
        explanation: '1963년부터 이어진 히로시마 도요 카프의 니치난 캠프를 기념해 역 전체가 붉게 물들어 있습니다!',
      },
      requirePhoto: true,
    },
  },
  'q-aburatsu-30': {
    en: {
      checkpoints: [
        'Walk to Aburatsu Arcade & Aburatsu yotten community space',
        'Check at least one local event board or shop window',
      ],
      challenge: {
        type: 'report',
        prompt: 'Write down one shop or local event notice you spotted there',
        placeholder: 'e.g., Loved the arcade ceiling art and cozy cafe board!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '步行前往油津商店街与地域交流空间“油津yotten”周边',
        '查看至少一处活动公告栏或特色店铺',
      ],
      challenge: {
        type: 'report',
        prompt: '记下在商店街或yotten发现的有趣店铺或活动信息',
        placeholder: '例：商店街顶棚装饰很有特色，咖啡馆看板也很精致',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '步行前往油津商店街與地域交流空間「油津yotten」周邊',
        '查看至少一處活動公告欄或特色店鋪',
      ],
      challenge: {
        type: 'report',
        prompt: '記下在商店街或yotten發現的有趣店鋪或活動資訊',
        placeholder: '例：商店街頂棚裝飾很有特色，咖啡館看板也很精緻',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '아부라쓰 상점가와 지역 교류 공간 "아부라쓰 yotten" 주변까지 걸어갔다',
        '지역 이벤트 게시판이나 추천 가게를 하나 이상 확인했다',
      ],
      challenge: {
        type: 'report',
        prompt: '상점가나 yotten에서 발견한 흥미로운 가게·정보를 메모해 보세요',
        placeholder: '예: 상점가 천장 장식과 카페 간판이 멋져서 다음에 꼭 들러보고 싶어요',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-aburatsu-45': {
    en: {
      checkpoints: [
        'Walk along the red Carp Road toward Tenpuku Stadium',
        'Spot player flags, monuments, or handprint plaques',
      ],
      challenge: {
        type: 'report',
        prompt: 'Write the player name or monument detail that stood out to you',
        placeholder: 'e.g., Compared my hand to a player’s bronze handprint plaque!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '沿着通往天福球场方向的红色应援道漫步寻找旗帜与纪念碑',
        '找到喜欢的球员展板或手印纪念石碑',
      ],
      challenge: {
        type: 'report',
        prompt: '记录下在应援路上看到的球员名字或手印纪念感想',
        placeholder: '例：把手放在球员铜手印上比了比，手掌真的超大！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '沿著通往天福球場方向的紅色應援道漫步尋找旗幟與紀念碑',
        '找到喜歡的球員展板或手印紀念石碑',
      ],
      challenge: {
        type: 'report',
        prompt: '記錄下在應援路上看到的球員名字或手印紀念感想',
        placeholder: '例：把手放在球員銅手印上比了比，手掌真的超大！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '덴푸쿠 구장 방면 빨간 응원 로드를 걸으며 깃발과 기념물을 찾았다',
        '마음에 드는 선수 패널이나 핸드프린팅 기념비를 발견했다',
      ],
      challenge: {
        type: 'report',
        prompt: '응원 로드에서 본 선수 이름이나 기념물 소감을 남겨보세요',
        placeholder: '예: 선수 손바닥 동판에 손을 대보았는데 생각보다 훨씬 컸어요!',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-aburatsu-60': {
    en: {
      checkpoints: [
        'Cross Yumemi Bridge or Horikawa Bridge over the canal',
        'Inspect the classic brick facade of Aburatsu Red Brick Hall',
      ],
      challenge: {
        type: 'quiz',
        question: 'What was Aburatsu Red Brick Hall originally built as in 1922?',
        options: [
          'A steam locomotive repair depot',
          'A Western-style post office',
          'A merchant’s warehouse for marine goods',
        ],
        correctIndex: 2,
        explanation: 'Built in 1922 by prominent merchant Soshiro Kono as a sturdy brick storage warehouse!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '走过堀川运河上的梦美桥或堀川桥欣赏两岸风光',
        '近距离参观油津红砖馆的复古红砖外墙',
      ],
      challenge: {
        type: 'quiz',
        question: '建于1922年的“油津红砖馆”最初是作为什么建筑使用的？',
        options: [
          '蒸汽机车修理厂',
          '西洋风格邮局',
          '存放海产品等货物的仓库',
        ],
        correctIndex: 2,
        explanation: '它是由当地富商河野宗四郎建造用来存放商品与物资的历史红砖仓库！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '走過堀川運河上的夢美橋或堀川橋欣賞兩岸風光',
        '近距離參觀油津紅磚館的復古紅磚外牆',
      ],
      challenge: {
        type: 'quiz',
        question: '建於1922年的「油津紅磚館」最初是作為什麼建築使用的？',
        options: [
          '蒸汽機車修理廠',
          '西洋風格郵局',
          '存放海產品等貨物的倉庫',
        ],
        correctIndex: 2,
        explanation: '它是由當地富商河野宗四郎建造用來存放商品與物資的歷史紅磚倉庫！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '호리카와 운하 위의 유메미바시 또는 호리카와바시를 건너며 풍경을 보았다',
        '아부라쓰 아카렌가관의 고풍스러운 붉은 벽돌 외관을 가까이서 둘러보았다',
      ],
      challenge: {
        type: 'quiz',
        question: '1922년에 지어진 "아부라쓰 아카렌가관"의 원래 용도는 무엇이었을까요?',
        options: [
          '증기기관차 정비 공장',
          '서양식 우체국',
          '해산물 등을 보관하던 거상의 창고',
        ],
        correctIndex: 2,
        explanation: '지역 거상 고노 소시로가 상품과 자재를 보관하기 위해 지은 역사적인 붉은 벽돌 창고입니다!',
      },
      requirePhoto: true,
    },
  },
  'q-obi-10': {
    en: {
      checkpoints: [
        'View the white plaster samurai-style Obi Sta. facade from the front',
        'Pick a balanced frame including the clock or monument',
      ],
      challenge: {
        type: 'report',
        prompt: 'Write what gave Obi Station its "Little Kyoto" feel',
        placeholder: 'e.g., The white plaster walls and tile roof look like a castle gate!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '从正面欣赏拥有白墙瓦顶武家屋敷风格的饫肥站站舍',
        '搭配站前钟楼或纪念碑找好构图',
      ],
      challenge: {
        type: 'report',
        prompt: '写下饫肥站让你感受到“小京都”古韵的地方',
        placeholder: '例：白色灰泥墙配瓦片屋顶非常有城下町大门的气派',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '從正面欣賞擁有白牆瓦頂武家屋敷風格的飫肥站站舍',
        '搭配站前鐘樓或紀念碑找好構圖',
      ],
      challenge: {
        type: 'report',
        prompt: '寫下飫肥站讓你感受到「小京都」古韻的地方',
        placeholder: '例：白色灰泥牆配瓦片屋頂非常有城下町大門的氣派',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '오비역의 하얀 회벽·무사 저택풍 역사 외관을 정면에서 바라보았다',
        '역 앞 시계탑이나 기념물과 함께 멋진 구도를 잡았다',
      ],
      challenge: {
        type: 'report',
        prompt: '오비역에서 "규슈의 작은 교토"다운 매력을 느낀 포인트를 적어보세요',
        placeholder: '예: 하얀 회벽과 기와지붕 역사가 성하마을 입구다워서 멋졌어요',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-obi-25': {
    en: {
      checkpoints: [
        'Check the Obi cedar benches and castle-town map outside Obi Sta.',
        'Pick one landmark on the map you want to visit next time',
      ],
      challenge: {
        type: 'report',
        prompt: 'Note the Obi landmark from the map you want to explore next',
        placeholder: 'e.g., Want to visit Yoshokan Garden and the koi canals next!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '查看饫肥站前的杉木长椅和城下町观光地图看板',
        '在地图上选出下次有时间时最想去的一处景点',
      ],
      challenge: {
        type: 'report',
        prompt: '记录下在地图上发现的“下次想去的饫肥景点”',
        placeholder: '例：地图上的豫章馆和鲤鱼水渠看起来超美，下次一定要去！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '查看飫肥站前的杉木長椅和城下町觀光地圖看板',
        '在地圖上選出下次有時間時最想去的一處景點',
      ],
      challenge: {
        type: 'report',
        prompt: '記錄下在地圖上發現的「下次想去的飫肥景點」',
        placeholder: '例：地圖上的豫章館和鯉魚水渠看起來超美，下次一定要去！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '오비역 앞 삼나무 벤치와 성하마을 관광 안내 지도를 확인했다',
        '다음에 시간이 넉넉할 때 가보고 싶은 성하마을 명소를 하나 골랐다',
      ],
      challenge: {
        type: 'report',
        prompt: '안내판에서 찾은 "다음에 가보고 싶은 오비 명소"를 기록해 보세요',
        placeholder: '예: 지도에서 본 요쇼칸과 잉어가 노니는 수로에 다음엔 꼭 가보고 싶어요!',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-obi-35': {
    en: {
      checkpoints: [
        'Stop by a shop near Obi Sta. or Honmachi for Atsuyaki Tamago or Obi-ten',
        'Enjoy the treat safely before returning to the station',
      ],
      challenge: {
        type: 'quiz',
        question: 'What surprises first-time tasters about Obi’s famous "Atsuyaki Tamago" omelet?',
        options: [
          'It is packed with fiery chili peppers',
          'It is pudding-like, silky, and sweet',
          'It is pitch-black squid ink flavor',
        ],
        correctIndex: 1,
        explanation: 'Slow-baked with dashi, sugar, and mirin, Obi’s Atsuyaki Tamago has a custard-like texture!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '前往饫肥站至本町通商店街一带的店铺购买名产“厚烧玉子”或“饫肥天妇罗”',
        '在安全区域品尝美味',
      ],
      challenge: {
        type: 'quiz',
        question: '饫肥名产“厚烧玉子（厚玉子烧）”最令游客惊艳的口感特点是？',
        options: [
          '加入超辣辣椒的刺激辣味',
          '像布丁一样绵密湿润的香甜口感',
          '乌黑浓郁的墨鱼汁风味',
        ],
        correctIndex: 1,
        explanation: '用高汤、砂糖和味醂慢火烤制，口感绵润甜美得如同甜点布丁一般！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '前往飫肥站至本町通商店街一帶的店家購買名產「厚燒玉子」或「飫肥天婦羅」',
        '在安全區域品嚐美味',
      ],
      challenge: {
        type: 'quiz',
        question: '飫肥名產「厚燒玉子（厚蛋燒）」最令遊客驚豔的口感特點是？',
        options: [
          '加入超辣辣椒的刺激辣味',
          '像布丁一樣綿密濕潤的香甜口感',
          '烏黑濃郁的墨魚汁風味',
        ],
        correctIndex: 1,
        explanation: '用高湯、砂糖和味醂慢火烤製，口感綿潤甜美得如同甜點布丁一般！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '오비 상점가나 역 주변에서 명물 "아쓰야키 다마고" 또는 "오비텐" 가게를 찾았다',
        '산 음식을 들고 안전하게 이동하며 맛을 즐겼다',
      ],
      challenge: {
        type: 'quiz',
        question: '오비 명물 "아쓰야키 다마고(두툼한 달걀말이)"가 처음 먹는 사람들을 놀라게 하는 특징은?',
        options: [
          '청양고추가 들어간 매운맛',
          '푸딩처럼 촉촉하고 달콤한 맛',
          '새까만 오징어 먹물 맛',
        ],
        correctIndex: 1,
        explanation: '육수와 설탕·미림으로 천천히 구워내어 마치 디저트 푸딩처럼 촉촉하고 달콤합니다!',
      },
      requirePhoto: true,
    },
  },
  'q-obi-60': {
    en: {
      checkpoints: [
        'Walk along the stone walls and white facades of the Samurai District',
        'Look into the clear roadside channels running beside the street',
      ],
      challenge: {
        type: 'quiz',
        question: 'What colorful swimmers inhabit the roadside canals of Obi’s Samurai District?',
        options: [
          'Colorful Koi carp',
          'Tropical piranhas',
          'River tour canoes',
        ],
        correctIndex: 0,
        explanation: 'Vibrant Koi swimming through the crystal-clear stone canals are an icon of Obi!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '沿着大手门通或武家屋敷通的石墙与白壁漫步',
        '低头查看街道旁流淌的清澈水渠',
      ],
      challenge: {
        type: 'quiz',
        question: '饫肥武家屋敷通清澈水渠里最有名的风景是？',
        options: [
          '色彩斑斓的锦鲤',
          '热带食人鱼',
          '观光独木舟',
        ],
        correctIndex: 0,
        explanation: '在清澈见底的水渠中悠然游动的彩色锦鲤，正是饫肥武家屋敷通的象征！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '沿著大手門通或武家屋敷通的石牆與白壁漫步',
        '低頭查看街道旁流淌的清澈水渠',
      ],
      challenge: {
        type: 'quiz',
        question: '飫肥武家屋敷通清澈水渠裡最有名的風景是？',
        options: [
          '色彩斑斕的錦鯉',
          '熱帶食人魚',
          '觀光獨木舟',
        ],
        correctIndex: 0,
        explanation: '在清澈見底的水渠中悠然游動的彩色錦鯉，正是飫肥武家屋敷通的象徵！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '오테몬 거리나 무사 저택 거리의 돌담·하얀 벽을 따라 걸었다',
        '거리 옆으로 흐르는 맑은 수로를 들여다보았다',
      ],
      challenge: {
        type: 'quiz',
        question: '오비 성하마을 무사 저택 거리 수로의 명물은 무엇일까요?',
        options: [
          '알록달록한 비단잉어(코이)',
          '열대 피라니아',
          '래프팅 카누',
        ],
        correctIndex: 0,
        explanation: '맑은 물길을 유유히 헤엄치는 형형색색의 잉어는 오비 무사 저택 거리의 상징입니다!',
      },
      requirePhoto: true,
    },
  },
  'q-nichinan-10': {
    en: {
      checkpoints: [
        'Step out to Nichinan Sta. rotary where the palm trees stand',
        'Capture the palms and sky safely from the sidewalk',
      ],
      challenge: {
        type: 'report',
        prompt: 'Write a quick note about today’s sky and palm tree vibe',
        placeholder: 'e.g., Sunset glow behind the palm trees looked pure Miyazaki!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '走到能同时看到日南站站前棕榈树与站舍的位置',
        '注意往来车辆，从人行道安全拍下天空与棕榈树',
      ],
      challenge: {
        type: 'report',
        prompt: '用一句话写下今天日南站前的天色与棕榈树印象',
        placeholder: '例：晚霞映照下的棕榈树剪影满满都是南国度假风！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '走到能同時看到日南站站前棕櫚樹與站舍的位置',
        '注意往來車輛，從人行道安全拍下天空與棕櫚樹',
      ],
      challenge: {
        type: 'report',
        prompt: '用一句話寫下今天日南站前的天色與棕櫚樹印象',
        placeholder: '例：晚霞映照下的棕櫚樹剪影滿滿都是南國度假風！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '니치난역 앞 로터리의 야자수와 역사가 함께 보이는 곳으로 이동했다',
        '차와 버스에 주의하며 인도에서 하늘과 야자수 사진을 찍었다',
      ],
      challenge: {
        type: 'report',
        prompt: '오늘 니치난역 앞 하늘빛과 야자수 느낌을 한 줄로 적어보세요',
        placeholder: '예: 야자수 실루엣과 노을빛 하늘이 정말 남국 분위기였어요!',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-nichinan-25': {
    en: {
      checkpoints: [
        'Visit a bakery or local shop near Nichinan Sta.',
        'Watch the clock so you’re back on the platform on time',
      ],
      challenge: {
        type: 'report',
        prompt: 'Note the bread or snack you bought and why you chose it',
        placeholder: 'e.g., Found a warm cream bun—perfect for the wait!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '逛逛日南站周边的面包店或小商店挑选心仪点心',
        '确认回站台时间以免错过列车',
      ],
      challenge: {
        type: 'report',
        prompt: '记下买到的面包或点心名称以及挑选理由',
        placeholder: '例：买了刚出炉的奶油面包，松软香甜超适合候车补充能量！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '逛逛日南站周邊的麵包店或小商店挑選心儀點心',
        '確認回月台時間以免錯過列車',
      ],
      challenge: {
        type: 'report',
        prompt: '記下買到的麵包或點心名稱以及挑選理由',
        placeholder: '例：買了剛出爐的奶油麵包，鬆軟香甜超適合候車補充能量！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '니치난역 주변 빵집이나 상점에 들러 간식을 골랐다',
        '출발 시각에 늦지 않도록 역으로 돌아올 시간을 확인했다',
      ],
      challenge: {
        type: 'report',
        prompt: '찾은 빵이나 간식 이름, 선택한 이유를 기록해 보세요',
        placeholder: '예: 갓 구운 크림빵을 샀는데 폭신하고 달콤해서 대기 시간에 최고였어요!',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-nichinan-45': {
    en: {
      checkpoints: [
        'Walk from Nichinan Sta. toward the Sakatani River bridge',
        'Take in the river reflections and gentle breeze',
      ],
      challenge: {
        type: 'report',
        prompt: 'Describe the riverside scenery or seasonal mood you saw',
        placeholder: 'e.g., Sky reflections on the calm Sakatani River felt so peaceful!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '从日南站走向酒谷川方向，来到能看见河面与桥梁的地点',
        '迎着河风欣赏周边自然与街景',
      ],
      challenge: {
        type: 'report',
        prompt: '写下在酒谷川沿岸看到的风景与季节氛围',
        placeholder: '例：平静的河面倒映着天空，微风吹过让人心旷神怡',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '從日南站走向酒谷川方向，來到能看見河面與橋樑的地點',
        '迎著河風欣賞周邊自然與街景',
      ],
      challenge: {
        type: 'report',
        prompt: '寫下在酒谷川沿岸看到的風景與季節氛圍',
        placeholder: '例：平靜的河面倒映著天空，微風吹過讓人心曠神怡',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '니치난역에서 사카타니가와 방면으로 걸어 강물과 다리가 보이는 곳에 도착했다',
        '강바람을 느끼며 주변 자연과 거리를 감상했다',
      ],
      challenge: {
        type: 'report',
        prompt: '강변을 걸으며 본 풍경이나 계절감 메모를 적어보세요',
        placeholder: '예: 강물에 하늘이 비쳐서 정말 평화롭고 바람이 시원했어요!',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-nichinan-120': {
    en: {
      checkpoints: [
        'Relax at a classic kissaten or cafe in central Nichinan',
        'Snap your retro drink or dessert before heading back',
      ],
      challenge: {
        type: 'report',
        prompt: 'Review the drink/sweet you ordered and the cafe vibe',
        placeholder: 'e.g., Ordered a retro cream soda in a cozy classic cafe!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '在日南中心街的老牌喫茶店或咖啡馆悠闲小憩',
        '拍下复古饮品或甜点并注意回程时间',
      ],
      challenge: {
        type: 'report',
        prompt: '分享点的饮品甜点与店内的复古氛围',
        placeholder: '例：点了经典复古玻璃杯装的奶油苏打，店里安静又治愈！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '在日南中心街的老牌喫茶店或咖啡館悠閒小憩',
        '拍下復古飲品或甜點並注意回程時間',
      ],
      challenge: {
        type: 'report',
        prompt: '分享點的飲品甜點與店內的復古氛圍',
        placeholder: '例：點了經典復古玻璃杯裝的奶油蘇打，店裡安靜又療癒！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '니치난 중심가의 레트로 찻집이나 카페에서 여유로운 휴식을 취했다',
        '분위기 있는 음료나 디저트를 맛보고 사진을 남겼다',
      ],
      challenge: {
        type: 'report',
        prompt: '주문한 음료·디저트와 가게 분위기를 리포트해 보세요',
        placeholder: '예: 레트로한 유리잔에 담긴 크림 소다를 시켰는데 분위기가 정말 좋았어요!',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-nango-10': {
    en: {
      checkpoints: [
        'Spot the Saitama Seibu Lions panels and station sign at Nango Sta.',
        'Frame the blue signage cleanly from a safe spot',
      ],
      challenge: {
        type: 'quiz',
        question: 'What is the signature color theme decorating Nango Station?',
        options: [
          'Neon Yellow',
          'Shocking Pink',
          'Lions Blue',
        ],
        correctIndex: 2,
        explanation: 'The crisp Lions Blue station design celebrates spring camp in Nango!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '在南乡站站舍或站台找到西武狮队装饰及站牌',
        '在安全位置将蓝色招牌或球员展板拍入镜头',
      ],
      challenge: {
        type: 'quiz',
        question: '南乡站站舍装饰与球员展板的主打配色是？',
        options: [
          '荧光黄',
          '亮粉色',
          '狮队蓝（蓝色）',
        ],
        correctIndex: 2,
        explanation: '清爽的狮队蓝站舍是铁路迷和棒球迷必打卡的风景！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '在南鄉站站舍或月台找到西武獅隊裝飾及站牌',
        '在安全位置將藍色招牌或球員展板拍入鏡頭',
      ],
      challenge: {
        type: 'quiz',
        question: '南鄉站站舍裝飾與球員展板的主打配色是？',
        options: [
          '螢光黃',
          '亮粉色',
          '獅隊藍（藍色）',
        ],
        correctIndex: 2,
        explanation: '清爽的獅隊藍站舍是鐵道迷和棒球迷必打卡的風景！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '난고역 역사와 승강장에서 라이온즈 장식·역명판을 찾았다',
        '안전한 곳에서 파란 간판과 선수 패널을 프레임에 담았다',
      ],
      challenge: {
        type: 'quiz',
        question: '사이타마 세이부 라이온즈의 캠프지 난고역 역사의 메인 컬러는?',
        options: [
          '네온 옐로우',
          '쇼킹 핑크',
          '라이온즈 블루(파란색)',
        ],
        correctIndex: 2,
        explanation: '시원한 라이온즈 블루로 물든 역사는 철도·야구 팬 모두에게 인기 만점입니다!',
      },
      requirePhoto: true,
    },
  },
  'q-nango-25': {
    en: {
      checkpoints: [
        'Browse retro local shops or vending machines near Nango Sta.',
        'Pick out an interesting local snack, drink, or storefront',
      ],
      challenge: {
        type: 'report',
        prompt: 'Write a quick note about the snack or storefront you discovered',
        placeholder: 'e.g., Found a nostalgic shop with local sweets near the station!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '在南乡站前老街小店或自动贩卖机寻找当地零食与饮品',
        '找到感兴趣的商品或充满怀旧感的店面',
      ],
      challenge: {
        type: 'report',
        prompt: '用一句话记下在南乡站前发现的零食或有趣招牌',
        placeholder: '例：在老字号小店发现了当地特产点心，老板也很热情！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '在南鄉站前老街小店或自動販賣機尋找當地零食與飲品',
        '找到感興趣的商品或充滿懷舊感的店面',
      ],
      challenge: {
        type: 'report',
        prompt: '用一句話記下在南鄉站前發現的零食或有趣招牌',
        placeholder: '例：在老字號小店發現了當地特產點心，老闆也很熱情！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '난고역 앞 상점과 자판기 주변을 걸으며 로컬 간식·음료를 찾았다',
        '흥미로운 상품이나 정감 가는 가게 외관을 발견했다',
      ],
      challenge: {
        type: 'report',
        prompt: '난고역 앞에서 발견한 간식이나 재미있는 간판 이야기를 적어보세요',
        placeholder: '예: 정겨운 동네 상점에서 로컬 과자를 발견했어요. 사장님도 친절하셨어요!',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-nango-45': {
    en: {
      checkpoints: [
        'Walk from Nango Sta. to Meitsu Port to feel the sea breeze',
        'Observe the fishing boats and harbor breakwater',
      ],
      challenge: {
        type: 'quiz',
        question: 'Which fish is Meitsu Port in Nango famous nationwide for landing by pole-and-line?',
        options: [
          'Hokkaido Atka mackerel',
          'Coastal Skipjack Tuna (Katsuo)',
          'Deep-sea monkfish',
        ],
        correctIndex: 1,
        explanation: 'Nichinan City leads Japan in coastal pole-and-line skipjack tuna (katsuo) landings!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '从南乡站步行至靠海的目井津港区域感受海风',
        '参观停泊的渔船、碧海与防波堤景色',
      ],
      challenge: {
        type: 'quiz',
        question: '南乡町目井津港等地以全国顶尖渔获量闻名的代表鱼类是？',
        options: [
          '北海道多线鱼',
          '近海鲣鱼（一本钓）',
          '深海鮟鱇鱼',
        ],
        correctIndex: 1,
        explanation: '日南市是日本近海一本钓鲣鱼渔获量首屈一指的“鲣鱼之乡”！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '從南鄉站步行至靠海的目井津港區域感受海風',
        '參觀停泊的漁船、碧海與防波堤景色',
      ],
      challenge: {
        type: 'quiz',
        question: '南鄉町目井津港等地以全國頂尖漁獲量聞名的代表魚類是？',
        options: [
          '北海道花魚',
          '近海鰹魚（一本釣）',
          '深海鮟鱇魚',
        ],
        correctIndex: 1,
        explanation: '日南市是日本近海一本釣鰹魚漁獲量首屈一指的「鰹魚之鄉」！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '난고역에서 바닷가 메이쓰항 구역까지 걸어 바닷바람을 느꼈다',
        '줄지어 선 어선과 푸른 바다·방파제 풍경을 둘러보았다',
      ],
      challenge: {
        type: 'quiz',
        question: '난고초 메이쓰항 등에서 일본 최고 수준의 어획량을 자랑하는 명물 생선은?',
        options: [
          '홋카이도 임연수어',
          '근해 가다랑어(외줄낚시)',
          '심해 아귀',
        ],
        correctIndex: 1,
        explanation: '니치난시는 근해 가다랑어 외줄낚시 어획량 일본 1위를 자랑하는 "가다랑어의 고장"입니다!',
      },
      requirePhoto: true,
    },
  },
  'q-nango-120': {
    en: {
      checkpoints: [
        'Walk toward the coastal overlook between Meitsu and Sakae-matsu',
        'Double-check your return time since trains are infrequent',
      ],
      challenge: {
        type: 'report',
        prompt: 'Record your impression of Nango Blue waters and Oshima Island',
        placeholder: 'e.g., Crystal-clear blue sea with Oshima Island on the horizon!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '沿目井津至荣松方向前往能远眺海景的步道或高台',
        '因班次较少，务必确认好折返乘车时间',
      ],
      challenge: {
        type: 'report',
        prompt: '留下看到“日南蓝”大海与大岛风景的感想',
        placeholder: '例：清澈见底的蔚蓝海水和大岛剪影太令人震撼了！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '沿目井津至榮松方向前往能遠眺海景的步道或高台',
        '因班次較少，務必確認好折返乘車時間',
      ],
      challenge: {
        type: 'report',
        prompt: '留下看到「日南藍」大海與大島風景的感想',
        placeholder: '例：清澈見底的蔚藍海水和大島剪影太令人震撼了！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '메이쓰~사카에마쓰 방면의 바다가 보이는 길이나 언덕까지 걸어갔다',
        '열차 배차가 적으므로 출발 시각과 복귀 시간을 철저히 확인했다',
      ],
      challenge: {
        type: 'report',
        prompt: '난고의 바다(니치난 블루)와 오시마 섬 풍경을 본 소감을 남겨보세요',
        placeholder: '예: 바닥까지 비칠 듯 투명한 푸른 바다와 오시마 섬 풍경에 감동했어요!',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-kitago-10': {
    en: {
      checkpoints: [
        'Look out over the green mountains and curved tracks from Kitago platform',
        'Pick a safe spot clear of platform edges to take your shot',
      ],
      challenge: {
        type: 'report',
        prompt: 'Describe the mountain scenery or fresh air from the platform',
        placeholder: 'e.g., Lush green hills and crisp air made waiting so peaceful!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '从北乡站站台眺望周围翠绿山峦与铁道弯道',
        '在不妨碍通行的安全位置取景拍摄',
      ],
      challenge: {
        type: 'report',
        prompt: '用一句话记下从北乡站台看到的山景或四季气息',
        placeholder: '例：浓绿的山峦搭配清新空气，让人忍不住深呼吸',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '從北鄉站月台眺望周圍翠綠山巒與鐵道彎道',
        '在不妨礙通行的安全位置取景拍攝',
      ],
      challenge: {
        type: 'report',
        prompt: '用一句話記下從北鄉站台看到的山景或四季氣息',
        placeholder: '例：濃綠的山巒搭配清新空氣，讓人忍不住深呼吸',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '기타고역 승강장에서 주변의 푸른 산세와 선로 커브를 바라보았다',
        '열차와 통행에 방해되지 않는 안전한 위치에서 촬영 구도를 잡았다',
      ],
      challenge: {
        type: 'report',
        prompt: '기타고역 승강장에서 본 산 풍경과 계절감을 한 줄로 메모해 보세요',
        placeholder: '예: 짙푸른 산자락과 맑은 공기가 상쾌해서 저절로 심호흡이 나왔어요',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-kitago-15': {
    en: {
      checkpoints: [
        'Spot seasonal flowers or countryside greenery near Kitago rotary',
        'Take a slow 15-minute nature pause',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 15,
        label: '15-Sec Nature Deep-Breath Timer',
        hint: 'Close your eyes for 15 seconds and listen to the breeze and birdsong!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '在北乡站环岛周边寻找季节花卉或田园植物',
        '花15分钟悠闲赏景并深呼吸',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 15,
        label: '15秒 绿意深呼吸计时',
        hint: '闭上眼睛聆听风声与鸟鸣15秒，让身心彻底放松！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '在北鄉站圓環周邊尋找季節花卉或田園植物',
        '花15分鐘悠閒賞景並深呼吸',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 15,
        label: '15秒 綠意深呼吸計時',
        hint: '閉上眼睛聆聽風聲與鳥鳴15秒，讓身心徹底放鬆！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '기타고역 로터리 주변에서 계절 꽃이나 전원 식물을 찾아보았다',
        '15분간 천천히 자연을 관찰하며 심호흡을 했다',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 15,
        label: '15초 초록 속 심호흡 타임',
        hint: '눈을 감고 바람 소리와 새소리를 15초간 들어보세요! 마음이 한결 가벼워집니다.',
      },
      requirePhoto: true,
    },
  },
  'q-kitago-45': {
    en: {
      checkpoints: [
        'Walk from Kitago Sta. toward the Hiroto River & railway bridge',
        'Stay mindful of cars while framing the river and bridge',
      ],
      challenge: {
        type: 'report',
        prompt: 'Describe the river, greenery, and bridge view you captured',
        placeholder: 'e.g., Clear river water framed by mountains and the iron bridge!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '从北乡站步行至广渡川方向，来到能看见河流与铁桥的位置',
        '注意周围车辆与行人安全，拍下溪流与铁桥风景',
      ],
      challenge: {
        type: 'report',
        prompt: '写下广渡川景色与铁桥最佳取景角度的亮点',
        placeholder: '例：清澈的河水、青山与红色铁桥构成绝佳构图！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '從北鄉站步行至廣渡川方向，來到能看見河流與鐵橋的位置',
        '注意周圍車輛與行人安全，拍下溪流與鐵橋風景',
      ],
      challenge: {
        type: 'report',
        prompt: '寫下廣渡川景色與鐵橋最佳取景角度的亮點',
        placeholder: '例：清澈的河水、青山與紅色鐵橋構成絕佳構圖！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '기타고역에서 히로토가와 방면으로 걸어 강과 다리가 보이는 곳에 도착했다',
        '차량과 보행자에 주의하며 강 풍경과 철교를 촬영했다',
      ],
      challenge: {
        type: 'report',
        prompt: '히로토가와 풍경이나 철교 베스트 샷의 포인트를 적어보세요',
        placeholder: '예: 맑은 강물과 산의 녹음, 붉은 철교의 조화가 최고였어요',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-kitago-75': {
    en: {
      checkpoints: [
        'Visit a cafe, shop, or local market toward Kitago Onsen area',
        'Enjoy tea or a local sweet and plan your return walk',
      ],
      challenge: {
        type: 'report',
        prompt: 'Write about the local tea, citrus treat, or shop you found',
        placeholder: 'e.g., Tried a refreshing Kitago green tea sweet!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '前往北乡温泉区方向的商店、咖啡馆或特产馆小憩',
        '享用茶点并确认回程发车时间',
      ],
      challenge: {
        type: 'report',
        prompt: '记录发现的特产或品尝到的茶饮、甜点感想',
        placeholder: '例：用北乡茶叶制作的甜点清香爽口，特别美味！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '前往北鄉溫泉區方向的商店、咖啡館或特產館小憩',
        '享用茶點並確認回程發車時間',
      ],
      challenge: {
        type: 'report',
        prompt: '記錄發現的特產或品嚐到的茶飲、甜點感想',
        placeholder: '例：用北鄉茶葉製作的甜點清香爽口，特別美味！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '기타고 온천 구역 방면의 상점·카페·특산물 가게에 들렀다',
        '차나 지역 디저트를 즐기고 돌아갈 열차 시각을 확인했다',
      ],
      challenge: {
        type: 'report',
        prompt: '발견한 특산품이나 맛본 차·디저트 소감을 남겨보세요',
        placeholder: '예: 기타고 녹차로 만든 디저트가 향긋하고 정말 맛있었어요!',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
  'q-ibii-10': {
    en: {
      checkpoints: [
        'Spot the station sign and Nichinan Coast sign on Ibii platform',
        'Take your photo safely while feeling the ocean breeze',
      ],
      challenge: {
        type: 'quiz',
        question: 'Which famous coastal shrine with a cave sanctuary lies south down the coast from Ibii Sta.?',
        options: [
          'Udo Jingu Shrine',
          'Izumo Taisha Shrine',
          'Dazaifu Tenmangu Shrine',
        ],
        correctIndex: 0,
        explanation: 'Ibii Station is the closest rail gateway toward scenic Udo Jingu Shrine!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '在伊比井站站台找到站牌与日南海岸观光指示牌',
        '迎着海风在安全位置拍下站牌',
      ],
      challenge: {
        type: 'quiz',
        question: '从无人站伊比井站沿海岸向南前行，会抵达哪座以海蚀洞窟本殿闻名的神社？',
        options: [
          '鹈户神宫',
          '出云大社',
          '太宰府天满宫',
        ],
        correctIndex: 0,
        explanation: '伊比井站正是前往日南海岸名胜“鹈户神宫”的重要铁路门户！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '在伊比井站月台找到站牌與日南海岸觀光指示牌',
        '迎著海風在安全位置拍下站牌',
      ],
      challenge: {
        type: 'quiz',
        question: '從無人站伊比井站沿海岸向南前行，會抵達哪座以海蝕洞窟本殿聞名的神社？',
        options: [
          '鵜戶神宮',
          '出雲大社',
          '太宰府天滿宮',
        ],
        correctIndex: 0,
        explanation: '伊比井站正是前往日南海岸名勝「鵜戶神宮」的重要鐵路門戶！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '이비이역 승강장에서 역명판과 니치난 해안 안내 표지를 찾았다',
        '바닷바람을 느끼며 안전한 위치에서 역명판을 촬영했다',
      ],
      challenge: {
        type: 'quiz',
        question: '무인역 이비이역에서 해안을 따라 남쪽으로 가면 닿는 동굴 본전으로 유명한 신사는?',
        options: [
          '우도 신궁',
          '이즈모 대사',
          '다자이후 덴만구',
        ],
        correctIndex: 0,
        explanation: '이비이역은 니치난 해안의 절경 명소 우도 신궁 방면 관문역으로도 알려져 있습니다!',
      },
      requirePhoto: true,
    },
  },
  'q-ibii-15': {
    en: {
      checkpoints: [
        'Sit on the quiet Ibii Station waiting bench with your book or notes',
        'Enjoy 15 minutes of reading to the sound of ocean waves',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 15,
        label: '15-Sec Coastal Reading Timer',
        hint: 'Hit start for a 15-second focus boost with the ocean breeze as your BGM!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '坐在宁静的伊比井站候车长椅上翻开书本或单词本',
        '伴随海浪声与海风度过15分钟专注时光',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 15,
        label: '15秒 无人站阅读启动计时',
        hint: '开启15秒计时进入专注模式，把海浪声当作天然白噪音吧！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '坐在寧靜的伊比井站候車長椅上翻開書本或單字本',
        '伴隨海浪聲與海風度過15分鐘專注時光',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 15,
        label: '15秒 無人站閱讀啟動計時',
        hint: '開啟15秒計時進入專注模式，把海浪聲當作天然白噪音吧！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '조용한 이비이역 대합실 벤치에 앉아 책이나 단어장을 펼쳤다',
        '파도 소리와 바닷바람을 느끼며 15분간 집중 시간을 보냈다',
      ],
      challenge: {
        type: 'timer',
        durationSeconds: 15,
        label: '15초 무인역 독서 스타트 타이머',
        hint: '15초 타이머로 집중 스위치 ON! 파도 소리를 BGM 삼아 독서나 암기를 즐겨보세요.',
      },
      requirePhoto: true,
    },
  },
  'q-ibii-45': {
    en: {
      checkpoints: [
        'Walk down to a safe coastal sidewalk or lookout near Ibii',
        'Observe the wave-cut rocks safely without stepping on wet ledges',
      ],
      challenge: {
        type: 'quiz',
        question: 'How were Nichinan Coast’s jagged "Devil’s Washboard" rocks formed?',
        options: [
          'Carved by ancient stonemasons',
          'Volcanic lava cooled into squares',
          'Layered rock strata eroded into ridges by ocean waves',
        ],
        correctIndex: 2,
        explanation: 'Alternating hard sandstone and soft mudstone layers were sculpted by waves over millennia!',
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '步行至伊比井海岸沿线的安全人行道或观景平台',
        '勿靠近湿滑礁石，在安全位置观察海浪与奇岩',
      ],
      challenge: {
        type: 'quiz',
        question: '日南海岸锯齿状奇岩“鬼之洗衣板”是如何形成的？',
        options: [
          '古代工匠手工雕凿而成',
          '火山熔岩一夜凝固成方形',
          '地层长期受海浪侵蚀冲刷形成波状岩',
        ],
        correctIndex: 2,
        explanation: '软硬相间的沉积岩层历经漫长岁月海浪拍打侵蚀，形成了洗衣板般的奇特地形！',
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '步行至伊比井海岸沿線的安全人行道或觀景平台',
        '勿靠近濕滑礁石，在安全位置觀察海浪與奇岩',
      ],
      challenge: {
        type: 'quiz',
        question: '日南海岸鋸齒狀奇岩「鬼之洗衣板」是如何形成的？',
        options: [
          '古代工匠手工雕鑿而成',
          '火山熔岩一夜凝固成方形',
          '地層長期受海浪侵蝕沖刷形成波狀岩',
        ],
        correctIndex: 2,
        explanation: '軟硬相間的沉積岩層歷經漫長歲月海浪拍打侵蝕，形成了洗衣板般的奇特地形！',
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '이비이 해안가를 따라 안전한 인도·전망 스팟까지 내려갔다',
        '미끄러운 바위에 무리하게 다가가지 않고 안전한 곳에서 파도와 기암을 관찰했다',
      ],
      challenge: {
        type: 'quiz',
        question: '니치난 해안의 올록볼록한 기암 "도깨비 빨래판"은 어떻게 만들어졌을까요?',
        options: [
          '옛날 사람들이 손으로 깎아 만들었다',
          '화산 용암이 네모나게 굳었다',
          '지층이 오랜 세월 파도의 침식을 받아 파상암으로 깎였다',
        ],
        correctIndex: 2,
        explanation: '단단한 사암과 부드러운 이암이 겹친 지층이 파도에 깎이며 빨래판 모양이 되었습니다!',
      },
      requirePhoto: true,
    },
  },
  'q-ibii-120': {
    en: {
      checkpoints: [
        'Stroll the palm-lined Route 220 sidewalk overlooking the Pacific',
        'Stay hydrated and turn back with plenty of margin for your train',
      ],
      challenge: {
        type: 'report',
        prompt: 'Write a quick scenic report on the Pacific blue & palm trees',
        placeholder: 'e.g., Endless Pacific horizon and palm trees felt like a resort!',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-CN': {
      checkpoints: [
        '沿国道220号安全人行道漫步，欣赏棕榈成排与太平洋海景',
        '及时补充水分，并在下一班列车发车前留足余量折返',
      ],
      challenge: {
        type: 'report',
        prompt: '写下漫步太平洋蔚蓝海岸与棕榈大道时的绝景感想',
        placeholder: '例：望不到边的湛蓝太平洋和棕榈行道树就像热带度假胜地！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    'zh-TW': {
      checkpoints: [
        '沿國道220號安全人行道漫步，欣賞棕櫚成排與太平洋海景',
        '及時補充水分，並在下一班列車發車前留足餘量折返',
      ],
      challenge: {
        type: 'report',
        prompt: '寫下漫步太平洋蔚藍海岸與棕櫚大道時的絕景感想',
        placeholder: '例：望不到邊的湛藍太平洋和棕櫚行道樹就像熱帶度假勝地！',
        minLength: 8,
      },
      requirePhoto: true,
    },
    ko: {
      checkpoints: [
        '국도 220호선 인도를 따라 야자수 가로수와 태평양 절경을 감상하며 걸었다',
        '수분 보충을 챙기며 다음 열차에 여유 있게 맞춰 되돌아왔다',
      ],
      challenge: {
        type: 'report',
        prompt: '태평양 블루와 야자수 길을 걸으며 느낀 절경 소감을 적어보세요',
        placeholder: '예: 수평선까지 펼쳐진 푸른 태평양과 야자수 길이 해외 리조트 같았어요!',
        minLength: 8,
      },
      requirePhoto: true,
    },
  },
};
