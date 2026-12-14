import { LanguageCode, Quest, QuestClearCondition } from '../types';
import { QUEST_CONDITION_TRANSLATIONS } from '../i18n/questConditionTranslations';

export const QUEST_CLEAR_CONDITIONS_JA: Record<string, QuestClearCondition> = {
  'q-10-1': {
    checkpoints: [
      'ホームの黄色い点字ブロックの内側から安全な撮影場所を確認した',
      '駅名標または日南線の車両が入るアングルを見つけた',
    ],
    challenge: {
      type: 'quiz',
      question: 'JR日南線を走る名物車両（キハ40系）のシンボルカラーといえば？',
      options: [
        '真っ白な新幹線カラー',
        '鮮やかな日南イエロー（黄色）',
        '蛍光グリーンの迷彩',
      ],
      correctIndex: 1,
      explanation: '日南の太陽や柑橘を思わせる鮮やかな黄色い気動車が地元で親しまれています！',
    },
    requirePhoto: true,
  },
  'q-15-1': {
    checkpoints: [
      '今日進めるページ数や単語数などの目標を決めた',
      '発車までの待ち時間を使って集中して学習・読書を進めた',
    ],
    challenge: {
      type: 'timer',
      durationSeconds: 15,
      label: '15秒 集中スタートチャレンジ',
      hint: 'まずは15秒間スマホを置いて深呼吸＆集中モードに入ろう！完了後もそのまま続けてOKです。',
    },
    requirePhoto: true,
  },
  'q-15-2': {
    checkpoints: [
      '駅構内や駅前の自販機・売店でドリンクのラインナップをチェックした',
      '宮崎・南九州ならではの気になる1本を見つけた',
    ],
    challenge: {
      type: 'quiz',
      question: '宮崎の定番乳酸菌ドリンク「ヨーグルッペ」の製造メーカーは？',
      options: [
        '北海道ミルク工房',
        '沖縄シークワーサー堂',
        'デーリィ（南日本酪農協同）',
      ],
      correctIndex: 2,
      explanation: '都城市に本社を置く「デーリィ（南日本酪農協同）」のロングセラーです！',
    },
    requirePhoto: true,
  },
  'q-20-1': {
    checkpoints: [
      '駅前待合所や広場で飫肥杉（おびすぎ）を使ったベンチや案内板を探した',
      '木目の美しさや手ざわり・木の温もりを観察した',
    ],
    challenge: {
      type: 'quiz',
      question: '日南特産の「飫肥杉」が江戸時代から木造船の材料として重宝された理由は？',
      options: [
        '油分が多く軽くて水・腐食に強いから',
        '鉄のように重くて沈みにくいから',
        '1年で高さ100mまで伸びるから',
      ],
      correctIndex: 0,
      explanation: '樹脂（油分）が豊富で湿気や海水に強く、曲げやすいのが飫肥杉の強みです！',
    },
    requirePhoto: true,
  },
  'q-20-2': {
    checkpoints: [
      '駅前の広場や海側の見晴らしがよい場所へ出た',
      '空・海・ヤシの木など南国日南らしい景色を見つけた',
    ],
    challenge: {
      type: 'report',
      prompt: '見上げた空の色や海の雰囲気・感じた風を一言で記録しよう',
      placeholder: '例：雲ひとつない青空とヤシの木が南国らしくて最高でした！',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-20-3': {
    checkpoints: [
      '北郷駅ロータリー周辺で温泉案内板や地図をチェックした',
      '山並みや温泉街の雰囲気を感じながら散策した',
    ],
    challenge: {
      type: 'quiz',
      question: '北郷町にあり「日本の滝百選」にもつながる美しい渓谷は？',
      options: [
        '青島ジャングル渓谷',
        '猪八重（いのはえ）渓谷',
        '高千穂峡谷',
      ],
      correctIndex: 1,
      explanation: '大小さまざまな滝と苔むす森が広がる「猪八重渓谷」は北郷の人気癒やしスポットです！',
    },
    requirePhoto: true,
  },
  'q-25-1': {
    checkpoints: [
      '駅近くのコンビニや売店でひんやりスイーツをチェックした',
      '列車に持ち込まないよう、ホームに戻る前に食べ終える時間を確認した',
    ],
    challenge: {
      type: 'report',
      prompt: '選んだアイス・スイーツの名前と食べた感想を書こう',
      placeholder: '例：マンゴー味のアイスを購入！暑い日にぴったりでさっぱりしました',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-30-2': {
    checkpoints: [
      '駅周辺の安全に歩けるスポットを10分以上散策した',
      'お気に入りの街角や光がきれいな風景を見つけた',
    ],
    challenge: {
      type: 'report',
      prompt: '今回のベストショットのこだわりポイントを一言で残そう',
      placeholder: '例：夕暮れの光とレトロな駅前の看板がちょうど重なる角度で撮りました',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-45-1': {
    checkpoints: [
      '商店街のアーケードや通りを歩きながらレトロな看板を3つ以上見つけた',
      '発車5分前に駅へ戻れるよう折り返し時間を確認した',
    ],
    challenge: {
      type: 'report',
      prompt: '見つけた一番印象的な看板・お店・路地の風景を記録しよう',
      placeholder: '例：昔ながらの手書き文字の商店看板と赤い応援フラッグが味がありました',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-45-2': {
    checkpoints: [
      '「おび天」や名物グルメを取り扱う商店街・お店に立ち寄った',
      '出来たての味や見た目・香りをしっかり味わった',
    ],
    challenge: {
      type: 'quiz',
      question: '日南のソウルフード「おび天」のほんのり甘い味わいの主な素材は？',
      options: [
        'もち米とこしあん',
        'じゃがいもとチーズ',
        '魚のすり身・豆腐・黒砂糖',
      ],
      correctIndex: 2,
      explanation: '近海の魚のすり身に豆腐と黒砂糖・みそを混ぜて揚げる、日南伝統の味です！',
    },
    requirePhoto: true,
  },
  'q-50-1': {
    checkpoints: [
      '待合室や交流スペースで今日終わらせる課題・暗記範囲を決めた',
      '列車の時間までペース配分を決めて勉強を進めた',
    ],
    challenge: {
      type: 'timer',
      durationSeconds: 20,
      label: '20秒 勉強スイッチONタイマー',
      hint: 'タイマー完了で集中モード認定！そのまま待ち時間の目標ページまでやり切ろう。',
    },
    requirePhoto: true,
  },
  'q-60-1': {
    checkpoints: [
      '駅周辺のカフェやお店でひと息つける場所を見つけた',
      'ドリンクや会話を楽しんだあと、発車時刻に合わせて帰る準備をした',
    ],
    challenge: {
      type: 'report',
      prompt: '今日選んだドリンクや語り合ったテーマ・気づきをメモしよう',
      placeholder: '例：メロンソーダを飲みながら次の週末の遊び予定をみんなで決めました！',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-60-5': {
    checkpoints: [
      '南郷駅前から港や南郷中央公園方面の応援フラッグ・街並みを歩いた',
      '海やスポーツタウン南郷の空気を感じながら折り返した',
    ],
    challenge: {
      type: 'quiz',
      question: '南郷駅や南郷スタジアムが毎年春に全力応援しているプロ野球球団は？',
      options: [
        '埼玉西武ライオンズ',
        '福岡ソフトバンクホークス',
        '読売ジャイアンツ',
      ],
      correctIndex: 0,
      explanation: '埼玉西武ライオンズの春季キャンプ地として、駅全体がライオンズカラーに彩られています！',
    },
    requirePhoto: true,
  },
  'q-60-6': {
    checkpoints: [
      '伊比井駅を出て海岸線や見晴らしの良い高台方面を歩いた',
      '日向灘の波や水平線が見渡せるビュースポットに到達した',
    ],
    challenge: {
      type: 'report',
      prompt: '日向灘の海や水平線を見て感じたことを一言で記録しよう',
      placeholder: '例：青い海と白い波しぶきのコントラストが迫力満点でした！',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-90-1': {
    checkpoints: [
      '駅周辺の地元食堂や喫茶店でランチ・定食メニューを楽しんだ',
      '食事のあと発車時刻に余裕をもって駅へ戻る計画を確認した',
    ],
    challenge: {
      type: 'quiz',
      question: '宮崎発祥グルメ「チキン南蛮」の基本の組み合わせといえば？',
      options: [
        'みそダレ＋マヨネーズ',
        '甘酢ダレ＋タルタルソース',
        'わさび醤油のみ',
      ],
      correctIndex: 1,
      explanation: '揚げた鶏肉を甘酢にくぐらせ、たっぷりのタルタルソースをかけるのが宮崎流です！',
    },
    requirePhoto: true,
  },
  'q-90-2': {
    checkpoints: [
      '持ち寄ったおやつや飲み物をテーブル・ベンチに並べた',
      'ゴミを持ち帰り、きれいな状態で待合タイムを楽しんだ',
    ],
    challenge: {
      type: 'timer',
      durationSeconds: 15,
      label: '15秒 まったりティータイム開始',
      hint: '慌ただしさを忘れて15秒リラックス！お気に入りのお菓子と一緒に楽しもう。',
    },
    requirePhoto: true,
  },
  'q-120-2': {
    checkpoints: [
      '油津駅から堀川運河・油津赤レンガ館・油津港周辺まで足をのばした',
      '歴史ある運河と石橋や漁船の景色をゆっくり見学した',
    ],
    challenge: {
      type: 'quiz',
      question: '江戸時代に日南・油津の「堀川運河」が掘られた主な目的は？',
      options: [
        '温泉のお湯を引くため',
        '鉄道のトンネルを通すため',
        '伐採した飫肥杉を海へ運ぶため',
      ],
      correctIndex: 2,
      explanation: '山から切り出した飫肥杉を安全に油津港へ運ぶため、約2年かけて手掘りで作られました！',
    },
    requirePhoto: true,
  },
  'q-120-3': {
    checkpoints: [
      '飫肥駅を出て大手門や城下町の通り・石垣エリアを散策した',
      '歴史的景観を楽しみつつ帰りの電車に間に合うよう戻った',
    ],
    challenge: {
      type: 'quiz',
      question: '飫肥城下町で昔から親しまれている、正座で射る伝統の弓遊びは？',
      options: [
        '流鏑馬（やぶさめ）',
        '四半的（しはんまと）',
        'アーチェリー100m',
      ],
      correctIndex: 1,
      explanation: '「四半的」は城下町のあちこちで体験できる飫肥ならではの伝統文化です！',
    },
    requirePhoto: true,
  },
  'q-120-5': {
    checkpoints: [
      '北郷駅から緑豊かな道や温泉エリア方面をのんびり散策した',
      '深呼吸してリフレッシュし、列車発車前に戻る準備をした',
    ],
    challenge: {
      type: 'timer',
      durationSeconds: 20,
      label: '20秒 森林浴・深呼吸タイム',
      hint: 'スマホから目を離して、北郷の山々と澄んだ空気を20秒間味わおう！',
    },
    requirePhoto: true,
  },
  'q-aburatsu-10': {
    checkpoints: [
      '駅前ロータリーで「カープ油津駅」の赤い看板やポストを見つけた',
      '人通りや車の往来に気をつけて安全な場所から撮影した',
    ],
    challenge: {
      type: 'quiz',
      question: '油津駅が真っ赤な「カープ油津駅」に装飾されている理由は？',
      options: [
        '広島東洋カープが日南市でキャンプを行うから',
        '赤い電車しか停まらないから',
        '日南のポストが全部特大だから',
      ],
      correctIndex: 0,
      explanation: '1963年から続く広島東洋カープの日南キャンプを記念して駅全体が真っ赤に染まっています！',
    },
    requirePhoto: true,
  },
  'q-aburatsu-30': {
    checkpoints: [
      '油津商店街・油津yotten周辺まで歩いて雰囲気を体感した',
      '地域のイベント掲示板やおすすめショップを1つ以上チェックした',
    ],
    challenge: {
      type: 'report',
      prompt: '油津商店街やyottenで見つけた気になるお店・情報をメモしよう',
      placeholder: '例：商店街の天井飾りやカフェの看板がおしゃれで今度寄ってみたいです',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-aburatsu-45': {
    checkpoints: [
      '天福球場方面の赤い応援ロードを歩いてフラッグやモニュメントを探した',
      'お気に入りの選手パネルや手形・記念碑を見つけた',
    ],
    challenge: {
      type: 'report',
      prompt: '応援ロードで見つけた選手名・モニュメントの感想を残そう',
      placeholder: '例：選手の手形モニュメントに手を合わせてみたら想像以上に大きかった！',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-aburatsu-60': {
    checkpoints: [
      '堀川運河にかかる夢見橋または堀川橋を渡って景色を眺めた',
      '油津赤レンガ館のレトロなレンガ壁を間近で見学した',
    ],
    challenge: {
      type: 'quiz',
      question: '1922年に建てられた「油津赤レンガ館」の元の用途は？',
      options: [
        '蒸気機関車の修理工場',
        '西洋式の郵便局',
        '海産物などを保管する倉庫',
      ],
      correctIndex: 2,
      explanation: '地元の豪商・河野宗四郎が商品保管用の倉庫として建てた歴史あるレンガ造建築です！',
    },
    requirePhoto: true,
  },
  'q-obi-10': {
    checkpoints: [
      '飫肥駅の白い漆喰風・武家屋敷デザインの駅舎外観を正面から見た',
      '駅前の時計台やモニュメントと一緒にきれいな構図を決めた',
    ],
    challenge: {
      type: 'report',
      prompt: '飫肥駅舎や駅前の「小京都らしさ」を感じたポイントを書こう',
      placeholder: '例：白い漆喰壁と瓦屋根の駅舎が城下町の玄関口らしくて素敵でした',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-obi-25': {
    checkpoints: [
      '飫肥駅前の杉のベンチや城下町観光案内マップを確認した',
      '次に時間がある時に行ってみたい城下町スポットを1つ決めた',
    ],
    challenge: {
      type: 'report',
      prompt: '案内板で見つけた「次に行ってみたい飫肥のスポット」を記録しよう',
      placeholder: '例：マップで見つけた豫章館と鯉のいる水路に次は絶対行ってみたいです！',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-obi-35': {
    checkpoints: [
      '飫肥の商店街や駅周辺で名物「厚焼卵」または「おび天」のお店を訪ねた',
      '受け取った商品を手に持って安全に味わった',
    ],
    challenge: {
      type: 'quiz',
      question: '飫肥名物の「厚焼卵」が多くの観光客を驚かせる最大の特徴は？',
      options: [
        '激辛の唐辛子が入っていること',
        'プリンのようにしっとり甘い味わい',
        '中身が真っ黒なイカスミ味',
      ],
      correctIndex: 1,
      explanation: 'だしと砂糖・みりんでじっくり焼き上げるため、まるでスイーツのようにしっとり甘いです！',
    },
    requirePhoto: true,
  },
  'q-obi-60': {
    checkpoints: [
      '大手門通りや武家屋敷通りの石垣・白壁沿いを歩いた',
      '通りの脇を流れるきれいな水路をのぞき込んだ',
    ],
    challenge: {
      type: 'quiz',
      question: '飫肥城下町・武家屋敷通りのきれいな水路の名物といえば？',
      options: [
        '色鮮やかな鯉（コイ）',
        '熱帯のピラニア',
        '川下りのカヌー',
      ],
      correctIndex: 0,
      explanation: '澄んだ水路をゆったり泳ぐカラフルな鯉は、飫肥の武家屋敷通りの象徴です！',
    },
    requirePhoto: true,
  },
  'q-nichinan-10': {
    checkpoints: [
      '日南駅前ロータリーのヤシの木と駅舎が見える場所へ移動した',
      '車やバスに注意して歩道から空とヤシの木の写真を撮った',
    ],
    challenge: {
      type: 'report',
      prompt: '今日の日南駅前の空模様やヤシの木の印象を一言で書こう',
      placeholder: '例：ヤシの木のシルエットと夕焼け色の空が南国気分満点でした！',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-nichinan-25': {
    checkpoints: [
      '日南駅周辺のパン屋さんや商店に立ち寄って商品を選んだ',
      '発車時刻に遅れないよう駅へ戻る時間を確認した',
    ],
    challenge: {
      type: 'report',
      prompt: '見つけたパンやおやつの名前・選んだ理由を記録しよう',
      placeholder: '例：焼きたてのクリームパンを購入！ふんわり甘くて待ち時間に最高でした',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-nichinan-45': {
    checkpoints: [
      '日南駅から酒谷川方面へ歩き、川面や橋が見えるポイントまで来た',
      '川風を感じながら周囲の自然や街並みを眺めた',
    ],
    challenge: {
      type: 'report',
      prompt: '酒谷川沿いを歩いて見つけた風景や季節感のメモを書こう',
      placeholder: '例：川面に空が映っていてとても穏やか！風が気持ちよかったです',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-nichinan-120': {
    checkpoints: [
      '日南中心街の喫茶店やカフェでゆっくり休憩タイムを過ごした',
      'レトロな雰囲気やスイーツ・ドリンクを味わって写真を撮った',
    ],
    challenge: {
      type: 'report',
      prompt: '注文したドリンク・スイーツとお店の雰囲気をレポートしよう',
      placeholder: '例：レトロなグラスのクリームソーダを注文！落ち着いた店内で癒やされました',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-nango-10': {
    checkpoints: [
      '南郷駅の駅舎・ホームでライオンズ装飾や駅名標を見つけた',
      '安全な場所から青い看板やパネルをフレームに収めた',
    ],
    challenge: {
      type: 'quiz',
      question: '埼玉西武ライオンズのキャンプ地・南郷駅の駅舎メインカラーは？',
      options: [
        'ネオンイエロー',
        'ショッキングピンク',
        'ライオンズブルー（青色）',
      ],
      correctIndex: 2,
      explanation: '爽やかなライオンズブルーに染められた駅舎は鉄道ファン・野球ファン必見です！',
    },
    requirePhoto: true,
  },
  'q-nango-25': {
    checkpoints: [
      '南郷駅前の商店や自販機周辺を歩いてローカルなおやつ・飲み物を探した',
      '気になる商品やレトロな店構えを見つけた',
    ],
    challenge: {
      type: 'report',
      prompt: '南郷駅前で見つけたおやつや面白い看板について一言書こう',
      placeholder: '例：昔ながらの商店で地元のお菓子を発見！店員さんも優しかったです',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-nango-45': {
    checkpoints: [
      '南郷駅から海側の目井津港エリアまで歩いて潮風を感じた',
      '並んだ漁船や青い海・防波堤の景色を見学した',
    ],
    challenge: {
      type: 'quiz',
      question: '南郷町の目井津港などで全国有数の水揚げを誇る名物魚は？',
      options: [
        '北海道産ホッケ',
        '近海かつお（一本釣り）',
        '深海アンコウ',
      ],
      correctIndex: 1,
      explanation: '日南市は近海かつお一本釣り漁獲量日本一を誇る「かつおのまち」です！',
    },
    requirePhoto: true,
  },
  'q-nango-120': {
    checkpoints: [
      '目井津〜栄松方面の海が見える道や高台まで足をのばした',
      '帰りの本数が少ないため発車時刻と戻り時間をしっかり確認した',
    ],
    challenge: {
      type: 'report',
      prompt: '南郷の海（日南ブルー）や大島の眺めを見た感想を残そう',
      placeholder: '例：海底まで透き通りそうな青い海と大島のシルエットに感動しました！',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-kitago-10': {
    checkpoints: [
      '北郷駅ホームから周囲の緑の山々や線路のカーブを眺めた',
      '列車や通行の妨げにならない位置で撮影ポイントを決めた',
    ],
    challenge: {
      type: 'report',
      prompt: '北郷駅ホームから見えた山や季節の空気を一言メモしよう',
      placeholder: '例：濃い緑の山並みと澄んだ空気が気持ちよくて深呼吸したくなりました',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-kitago-15': {
    checkpoints: [
      '北郷駅ロータリー周辺で季節の花や田園の植物を探した',
      '15分間ゆったり自然観察しながら深呼吸した',
    ],
    challenge: {
      type: 'timer',
      durationSeconds: 15,
      label: '15秒 緑の中で深呼吸タイム',
      hint: '目を閉じて風の音や鳥の声を15秒間聴いてみよう！心がすっきりリフレッシュします。',
    },
    requirePhoto: true,
  },
  'q-kitago-45': {
    checkpoints: [
      '北郷駅から広渡川方面へ歩いて川と橋が見える場所に来た',
      '車両・歩行者に気をつけて川の風景や鉄橋を撮影した',
    ],
    challenge: {
      type: 'report',
      prompt: '広渡川の景色や鉄橋のベストショットのポイントを書こう',
      placeholder: '例：澄んだ川の水と山の緑、赤い鉄橋のバランスが最高の1枚になりました',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-kitago-75': {
    checkpoints: [
      '北郷温泉エリア方面の商店やカフェ・物産館に立ち寄った',
      'お茶や地元スイーツを楽しみ、帰りの時刻を確認した',
    ],
    challenge: {
      type: 'report',
      prompt: '見つけた特産品や味わったお茶・スイーツの感想を残そう',
      placeholder: '例：北郷のお茶を使ったスイーツが爽やかでとても美味しかったです！',
      minLength: 8,
    },
    requirePhoto: true,
  },
  'q-ibii-10': {
    checkpoints: [
      '伊比井駅のホームから駅名標と日南海岸の案内表示を見つけた',
      '海風を感じながら安全な位置で駅名標を撮影した',
    ],
    challenge: {
      type: 'quiz',
      question: '伊比井駅から海沿いに南へ進むとアクセスできる、洞窟の本殿で有名な神社は？',
      options: [
        '鵜戸神宮（うどじんぐう）',
        '出雲大社',
        '太宰府天満宮',
      ],
      correctIndex: 0,
      explanation: '伊比井駅は日南海岸の景勝地・鵜戸神宮方面の玄関口としても知られています！',
    },
    requirePhoto: true,
  },
  'q-ibii-15': {
    checkpoints: [
      '静かな伊比井駅の待合ベンチに腰掛けて本や単語帳を開いた',
      '波の音や海風を感じながら15分間の集中タイムを過ごした',
    ],
    challenge: {
      type: 'timer',
      durationSeconds: 15,
      label: '15秒 無人駅読書スタートタイマー',
      hint: '15秒タイマーで集中スイッチON！潮騒をBGMに読書や暗記を楽しもう。',
    },
    requirePhoto: true,
  },
  'q-ibii-45': {
    checkpoints: [
      '伊比井海岸沿いの安全な歩道・展望スポットまで下りた',
      '滑りやすい岩場に無理に近づかず、安全な場所から波と奇岩を観察した',
    ],
    challenge: {
      type: 'quiz',
      question: '日南海岸のギザギザした奇岩「鬼の洗濯板」はどうやってできた？',
      options: [
        '昔の人が手作業で削った',
        '火山の溶岩が四角く固まった',
        '地層が長い年月の波の浸食で削られた',
      ],
      correctIndex: 2,
      explanation: '硬い砂岩と柔らかい泥岩が重なった地層が、波に洗われて洗濯板のような形になりました！',
    },
    requirePhoto: true,
  },
  'q-ibii-120': {
    checkpoints: [
      '国道220号沿いの歩道からヤシ並木と太平洋の絶景を歩いて楽しんだ',
      '水分補給をしつつ次の列車に余裕で間に合う時間に折り返した',
    ],
    challenge: {
      type: 'report',
      prompt: '太平洋ブルーやヤシ並木を歩いて感じた絶景レポートを書こう',
      placeholder: '例：水平線まで続く青い太平洋とヤシ並木がまるで海外リゾートみたいでした！',
      minLength: 8,
    },
    requirePhoto: true,
  },
};

const DEFAULT_FALLBACK_JA: Record<Quest['category'], QuestClearCondition> = {
  scenery: {
    checkpoints: [
      '安全な撮影ポイントから対象スポットを確認した',
      '周囲の風景や光のバランスを意識して撮影した',
    ],
    challenge: {
      type: 'report',
      prompt: '撮影して気に入った風景のポイントを一言で残そう',
      placeholder: '例：駅と空の色がきれいに写って良い記念になりました！',
      minLength: 8,
    },
    requirePhoto: true,
  },
  food: {
    checkpoints: [
      '駅周辺の気になるお店・自販機でローカルグルメを見つけた',
      '発車5分前に間に合うよう余裕をもって味わった',
    ],
    challenge: {
      type: 'report',
      prompt: '食べた・飲んだメニュー名と感想を記録しよう',
      placeholder: '例：地元ならではの味でとても美味しかったです！',
      minLength: 8,
    },
    requirePhoto: true,
  },
  study: {
    checkpoints: [
      '待ち時間で取り組む学習・読書の目標を決めた',
      '集中タイムをやり切って気持ちよく区切りをつけた',
    ],
    challenge: {
      type: 'timer',
      durationSeconds: 15,
      label: '15秒 集中スタートチャレンジ',
      hint: 'タイマーで集中モードに入ろう！完了後も引き続き学習を進めてOKです。',
    },
    requirePhoto: true,
  },
  exploration: {
    checkpoints: [
      '駅周辺や目的地エリアまで自分の足で歩いて散策した',
      '折り返し時刻を確認し、安全に駅へ戻る準備をした',
    ],
    challenge: {
      type: 'report',
      prompt: '歩いて見つけた日南の発見・お気に入りスポットを書こう',
      placeholder: '例：駅前を少し歩いただけで素敵な景色が見つかりました！',
      minLength: 8,
    },
    requirePhoto: true,
  },
  chat: {
    checkpoints: [
      '駅やカフェで楽しいひとときを過ごした',
      '発車5分前リマインドを確認して乗り遅れ対策をした',
    ],
    challenge: {
      type: 'report',
      prompt: '今日の話題や楽しかったことを一言メモしよう',
      placeholder: '例：待ち時間があっという間に感じるくらい盛り上がりました！',
      minLength: 8,
    },
    requirePhoto: true,
  },
};

export function getQuestClearCondition(
  quest: Quest,
  lang: LanguageCode
): QuestClearCondition {
  const jaCondition =
    QUEST_CLEAR_CONDITIONS_JA[quest.id] ?? DEFAULT_FALLBACK_JA[quest.category];
  if (lang === 'ja') {
    return jaCondition;
  }

  const localized = QUEST_CONDITION_TRANSLATIONS[quest.id]?.[lang];
  if (localized) {
    return localized;
  }

  return jaCondition;
}
