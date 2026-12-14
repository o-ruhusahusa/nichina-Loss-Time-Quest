import { Quest } from '../types';

export function formatDurationLabel(minutes: number): string {
  if (minutes < 60) return `${minutes}分`;
  const hrs = Math.floor(minutes / 60);
  const rem = minutes % 60;
  return rem === 0 ? `${hrs}時間` : `${hrs}時間${rem}分`;
}

export const ALL_QUESTS: Quest[] = [
  {
    id: 'q-10-1',
    title: '黄色い電車＆駅名標スナップ',
    desc: '発車までの短い時間で、日南線の黄色い列車やレトロな駅名標をサッと写真に収めよう！',
    minutes: 10,
    pts: 25,
    category: 'scenery',
    categoryLabel: '10分スナップ',
    locationHint: 'JR日南線 駅ホーム・改札付近',
    stationHint: '日南線全駅',
    stations: ['全駅'],
    tips: 'ホームの端ではなく安全な場所から撮影してね！'
  },
  {
    id: 'q-15-1',
    title: 'スキマ時間で英単語・読書チャレンジ',
    desc: '駅待合室のベンチで15分だけ集中して単語帳や読書を進めよう。ノートや本の写真で報告！',
    minutes: 15,
    pts: 35,
    category: 'study',
    categoryLabel: 'スキマ勉強',
    locationHint: '駅待合室・ホームベンチ',
    stationHint: '日南線全駅',
    stations: ['全駅'],
    tips: '少しの待ち時間も積み重ねれば大きな力に！'
  },
  {
    id: 'q-15-2',
    title: 'ご当地ドリンク発掘調査',
    desc: '駅前自販機で「ヨーグルッペ」や「愛のスコール」など宮崎ならではのドリンクを探して撮影しよう！',
    minutes: 15,
    pts: 40,
    category: 'food',
    categoryLabel: 'ご当地ドリンク',
    locationHint: '駅構内・待合室自販機',
    stationHint: '飫肥駅・油津駅・南郷駅・日南駅',
    stations: ['飫肥駅', '油津駅', '南郷駅', '日南駅'],
    tips: '缶やボトルのパッケージを背景の駅舎と一緒に撮ってみてね'
  },
  {
    id: 'q-20-1',
    title: '飫肥杉の温もりハント',
    desc: '駅や広場にある飫肥杉（おびすぎ）のベンチや看板を見つけて、木の温もりを撮影！',
    minutes: 20,
    pts: 45,
    category: 'exploration',
    categoryLabel: '飫肥杉みっけ',
    locationHint: '駅前待合所・観光広場',
    stationHint: '飫肥駅・日南駅・北郷駅',
    stations: ['飫肥駅', '日南駅', '北郷駅'],
    tips: '綺麗な木目や、杉の香りに注目してみて'
  },
  {
    id: 'q-20-2',
    title: '日南海岸の青空スナップ',
    desc: 'ホームや駅前広場で日南の澄んだ海と空を見上げて、心地よい風景をパシャリ！',
    minutes: 20,
    pts: 45,
    category: 'scenery',
    categoryLabel: 'シーサイド',
    locationHint: '駅前広場・海側ホーム',
    stationHint: '伊比井駅・南郷駅・油津駅',
    stations: ['伊比井駅', '南郷駅', '油津駅'],
    tips: '水平線やヤシの木が入るように撮ると南国感たっぷりに！'
  },
  {
    id: 'q-20-3',
    title: '北郷・温泉街の看板みっけ',
    desc: '駅周辺の温泉案内板やのどかな山並みをバックに、旅情ある1枚を撮影しよう！',
    minutes: 20,
    pts: 45,
    category: 'exploration',
    categoryLabel: '温泉のまち',
    locationHint: '北郷駅前ロータリー周辺',
    stationHint: '北郷駅',
    stations: ['北郷駅'],
    tips: '湯けむりイラストや「猪八重渓谷」などの案内表示を探してみて'
  },
  {
    id: 'q-25-1',
    title: 'アイスでひんやりタイム',
    desc: '近くのコンビニでお気に入りアイスを買って友達や青空と一緒に写真を撮ろう！',
    minutes: 25,
    pts: 50,
    category: 'food',
    categoryLabel: 'ひんやりスイーツ',
    locationHint: '駅前コンビニ・商店街',
    stationHint: '油津駅・飫肥駅・日南駅周辺',
    stations: ['油津駅', '飫肥駅', '日南駅'],
    tips: '溶ける前にパシャリ！友達と違う味を買ってシェアするのもおすすめ'
  },
  {
    id: 'q-30-2',
    title: '駅前スナップ写真',
    desc: '駅前のお気に入りの風景や友達の笑顔、街角の風景を自由にパシャリ！',
    minutes: 30,
    pts: 45,
    category: 'scenery',
    categoryLabel: '駅前スナップ',
    locationHint: 'JR日南線 各駅前周辺',
    stationHint: '日南線全駅（飫肥・油津・日南・南郷など）',
    stations: ['全駅'],
    tips: '夕方の光や日南線の黄色いディーゼル車が映り込むとエモさ倍増！'
  },
  {
    id: 'q-45-1',
    title: 'レトロ商店街ぶらり散歩',
    desc: '油津のアーケードや飫肥の通りをのんびり歩いて、どこか懐かしい看板や路地を発見しよう！',
    minutes: 45,
    pts: 80,
    category: 'exploration',
    categoryLabel: '街歩き発見',
    locationHint: '油津商店街・飫肥本町',
    stationHint: '油津駅（徒歩5分）・飫肥駅（徒歩10分）',
    stations: ['油津駅', '飫肥駅'],
    tips: '昭和レトロなフォントの看板や、カープの応援装飾がシャッターチャンス！'
  },
  {
    id: 'q-45-2',
    title: '日南名物「おび天」食べ比べ',
    desc: 'ほんのり甘くて香ばしい日南のソウルフード「おび天」や厚焼き卵をテイクアウトして味見！',
    minutes: 45,
    pts: 110,
    category: 'food',
    categoryLabel: 'ご当地グルメ',
    locationHint: '飫肥城下町・駅前商店',
    stationHint: '飫肥駅・油津駅周辺',
    stations: ['飫肥駅', '油津駅'],
    tips: '揚げたてを包み紙と一緒に撮ると美味しそうに映えるよ'
  },
  {
    id: 'q-50-1',
    title: '集中！駅カフェ宿題スクワット',
    desc: '待ち時間の40〜50分間、集中して宿題や単語帳・読書を進めよう。今日の頑張りをノート写真で報告！',
    minutes: 50,
    pts: 90,
    category: 'study',
    categoryLabel: '待ち時間スタディ',
    locationHint: '駅待合室・地域交流スペース',
    stationHint: '日南線全駅（油津yotten・飫肥駅待合室など）',
    stations: ['全駅'],
    tips: 'ペンとノートを並べて「ロスタイム勉強完了」と宣言しよう'
  },
  {
    id: 'q-60-1',
    title: 'ドリンクバーで語り合い',
    desc: '近くのお店でドリンクバーを飲みながら、放課後トークや作戦会議を楽しもう！',
    minutes: 60,
    pts: 100,
    category: 'chat',
    categoryLabel: '放課後カフェ',
    locationHint: '駅周辺ファミレス・カフェ',
    stationHint: '油津駅・日南駅周辺',
    stations: ['油津駅', '日南駅'],
    tips: 'グラスを乾杯した写真や、勉強ノートを広げたショットでクリア報告！'
  },
  {
    id: 'q-60-5',
    title: '南郷・青い海とスタジアム散歩',
    desc: '南郷駅周辺から港や南郷中央公園方面へ歩いて、プロ野球キャンプ地の街並みを撮影しよう！',
    minutes: 60,
    pts: 100,
    category: 'exploration',
    categoryLabel: '南郷さんぽ',
    locationHint: '南郷駅前・南郷中央公園方面',
    stationHint: '南郷駅',
    stations: ['南郷駅'],
    tips: '駅前のライオンズ応援フラッグや海の景色を探してみよう'
  },
  {
    id: 'q-60-6',
    title: '伊比井・日向灘パノラマウォーク',
    desc: '海の見える高台や海岸沿いの歩道まで少し歩いて、日向灘の水平線をパノラマ撮影！',
    minutes: 60,
    pts: 105,
    category: 'scenery',
    categoryLabel: '絶景フォト',
    locationHint: '伊比井駅 海側エリア',
    stationHint: '伊比井駅',
    stations: ['伊比井駅'],
    tips: '波しぶきと日南線の線路を両方入れられるスポットを探してみて'
  },
  {
    id: 'q-90-1',
    title: '地元食堂の絶品チキン南蛮ハント',
    desc: '日南の地元食堂や喫茶店に入って、ボリューム満点のチキン南蛮やうどんで贅沢ロスタイム！',
    minutes: 90,
    pts: 180,
    category: 'food',
    categoryLabel: '日南ランチ探訪',
    locationHint: '駅周辺の定食屋・喫茶店',
    stationHint: '日南駅・油津駅・南郷駅周辺',
    stations: ['日南駅', '油津駅', '南郷駅'],
    tips: 'タルタルソースたっぷりの一皿を美味しく激写！'
  },
  {
    id: 'q-90-2',
    title: 'じっくりロスタイムお茶会',
    desc: '友達とおやつを持ち寄って、待ち時間限定のプチお茶会＆フォトコンテストを開催しよう！',
    minutes: 90,
    pts: 160,
    category: 'chat',
    categoryLabel: 'プチパーティー',
    locationHint: '駅前広場ベンチ・近隣公園',
    stationHint: '日南線全駅',
    stations: ['全駅'],
    tips: '持ち寄ったお菓子を並べて「ロスタイム最高！」のポーズで激写！'
  },
  {
    id: 'q-120-2',
    title: '油津港・堀川運河クルーズ散歩',
    desc: '油津駅から港まで足をのばして、歴史ある赤レンガ館や運河、停泊する漁船を写真に収めよう！',
    minutes: 120,
    pts: 220,
    category: 'exploration',
    categoryLabel: '港町アドベンチャー',
    locationHint: '油津港・堀川運河周辺',
    stationHint: '油津駅（徒歩15分）',
    stations: ['油津駅'],
    tips: '堀川運河のレトロな赤レンガ館や石橋は宮崎屈指の映えスポット！',
    targetLocation: {
      name: '油津港・堀川運河エリア',
      lat: 31.5795,
      lng: 131.4045,
      radiusMeters: 900
    }
  },
  {
    id: 'q-120-3',
    title: '飫肥城下町の歴史トラベル',
    desc: '飫肥城の大手門や苔むす石垣、鯉が泳ぐ水路を巡って、城下町のタイムスリップ写真を撮ろう！',
    minutes: 120,
    pts: 250,
    category: 'exploration',
    categoryLabel: '歴史・名所巡り',
    locationHint: '飫肥城址・武家屋敷通り',
    stationHint: '飫肥駅（徒歩15分）',
    stations: ['飫肥駅'],
    tips: '2時間あれば城下町を一周できます。帰りの電車時刻を必ずチェックしてね！',
    targetLocation: {
      name: '飫肥城・大手門エリア',
      lat: 31.629106,
      lng: 131.350303,
      radiusMeters: 800
    }
  },
  {
    id: 'q-120-5',
    title: '北郷・森林浴＆足湯リラックス旅',
    desc: '北郷の豊かな緑を感じながら温泉エリアまでゆったり歩いて、心も体もリフレッシュしよう！',
    minutes: 120,
    pts: 230,
    category: 'exploration',
    categoryLabel: '自然＆癒やし',
    locationHint: '北郷駅〜温泉街周辺',
    stationHint: '北郷駅',
    stations: ['北郷駅'],
    tips: '川沿いの風景や温泉の看板と一緒に癒やしの1枚を！',
    targetLocation: {
      name: '北郷温泉郷エリア',
      lat: 31.657589,
      lng: 131.384164,
      radiusMeters: 1500
    }
  },
  // --- 油津駅 追加クエスト ---
  {
    id: 'q-aburatsu-10',
    title: 'カープ油津駅舎の赤い看板＆ポストショット',
    desc: '真っ赤に染まったカープ油津駅の駅舎や応援装飾、赤い郵便ポストを10分でサクッと激写！',
    minutes: 10,
    pts: 30,
    category: 'scenery',
    categoryLabel: '駅舎フォト',
    locationHint: '油津駅 駅前ロータリー',
    stationHint: '油津駅（徒歩0分）',
    stations: ['油津駅'],
    tips: '駅前広場から見上げると「カープ油津駅」の文字がくっきり入ります！'
  },
  {
    id: 'q-aburatsu-30',
    title: '油津yottenで放課後ゆったりタイム',
    desc: '商店街近くの地域交流スペース「油津yotten」周辺で一休みしたり、まちの情報ボードをチェックしよう！',
    minutes: 30,
    pts: 60,
    category: 'study',
    categoryLabel: '駅チカ休憩',
    locationHint: '油津商店街・油津yotten周辺',
    stationHint: '油津駅（徒歩5分）',
    stations: ['油津駅'],
    tips: 'イベント掲示やレトロな商店街の天井装飾にも注目してみて！'
  },
  {
    id: 'q-aburatsu-45',
    title: '天福球場方面・赤い応援ロード散歩',
    desc: '油津駅から天福球場方面へ歩いて、カープ選手のフラッグや手形モニュメントを探してみよう！',
    minutes: 45,
    pts: 95,
    category: 'exploration',
    categoryLabel: 'スポーツの街',
    locationHint: '油津駅〜天福球場周辺',
    stationHint: '油津駅（徒歩8〜10分）',
    stations: ['油津駅'],
    tips: '推し選手の名前や背番号を見つけて写真を撮ろう！',
    targetLocation: {
      name: '天福球場周辺',
      lat: 31.583536,
      lng: 131.396044,
      radiusMeters: 600
    }
  },
  {
    id: 'q-aburatsu-60',
    title: '堀川運河「夢見橋」＆赤レンガ歴史巡り',
    desc: '美しい木造風アーチの夢見橋や堀川橋、油津赤レンガ館を歩いて映画のロケ地気分を味わおう！',
    minutes: 60,
    pts: 120,
    category: 'scenery',
    categoryLabel: '歴史スポット',
    locationHint: '堀川運河・夢見橋・油津赤レンガ館',
    stationHint: '油津駅（徒歩10〜12分）',
    stations: ['油津駅'],
    tips: '橋の上から運河に映る空や漁船を撮ると絵になります！',
    targetLocation: {
      name: '油津赤レンガ館・堀川運河',
      lat: 31.583584,
      lng: 131.402936,
      radiusMeters: 600
    }
  },
  // --- 飫肥駅 追加クエスト ---
  {
    id: 'q-obi-10',
    title: '小京都・飫肥駅の武家屋敷風駅舎スナップ',
    desc: '城下町の雰囲気ただよう飫肥駅の白い漆喰風の駅舎や駅前モニュメントを発車前に撮影しよう！',
    minutes: 10,
    pts: 30,
    category: 'scenery',
    categoryLabel: '駅舎フォト',
    locationHint: '飫肥駅 駅舎前',
    stationHint: '飫肥駅（徒歩0分）',
    stations: ['飫肥駅'],
    tips: '改札を出た正面からの引きのアングルがおすすめ！'
  },
  {
    id: 'q-obi-25',
    title: '飫肥駅前の杉アート＆郷土案内板めぐり',
    desc: '飫肥駅前にある飫肥杉のベンチや城下町マップ看板を見つけて、気になる見どころをチェックしよう！',
    minutes: 25,
    pts: 55,
    category: 'exploration',
    categoryLabel: '駅チカ探索',
    locationHint: '飫肥駅前広場・観光案内板',
    stationHint: '飫肥駅（徒歩2分）',
    stations: ['飫肥駅'],
    tips: '次の長期休みに友達と行きたい場所をマップで指さしてパシャリ！'
  },
  {
    id: 'q-obi-35',
    title: '名物「厚焼卵」または「おび天」テイクアウト',
    desc: 'プリンのように甘い飫肥名物の厚焼卵や、揚げたておび天をおやつに買って食べ歩き気分！',
    minutes: 35,
    pts: 85,
    category: 'food',
    categoryLabel: '食べ歩きグルメ',
    locationHint: '飫肥駅〜本町通り商店街',
    stationHint: '飫肥駅（徒歩8〜12分）',
    stations: ['飫肥駅'],
    tips: '営業時間に注意しつつ、断面やパッケージを美味しそうに撮ってね！'
  },
  {
    id: 'q-obi-60',
    title: '武家屋敷通りの白壁＆水路の鯉フォト',
    desc: '江戸時代の風情が残る武家屋敷通りを歩いて、美しい石垣や水路を泳ぐ色鮮やかな鯉を探そう！',
    minutes: 60,
    pts: 125,
    category: 'scenery',
    categoryLabel: '小京都さんぽ',
    locationHint: '大手門通り・豫章館周辺',
    stationHint: '飫肥駅（徒歩12〜15分）',
    stations: ['飫肥駅'],
    tips: '静かな裏路地を歩くとタイムスリップしたような写真が撮れます！',
    targetLocation: {
      name: '飫肥城下町・武家屋敷通り',
      lat: 31.6285,
      lng: 131.3535,
      radiusMeters: 700
    }
  },
  // --- 日南駅 追加クエスト ---
  {
    id: 'q-nichinan-10',
    title: '日南駅ヤシの木ロータリー＆南国空スナップ',
    desc: '日南駅の駅舎前に立つヤシの木と南国の青空・夕焼けを10分で切り取ろう！',
    minutes: 10,
    pts: 30,
    category: 'scenery',
    categoryLabel: '南国フォト',
    locationHint: '日南駅 駅前ロータリー',
    stationHint: '日南駅（徒歩0分）',
    stations: ['日南駅'],
    tips: 'ヤシの葉越しに空を見上げて撮ると一気に宮崎らしい1枚に！'
  },
  {
    id: 'q-nichinan-25',
    title: '駅チカベーカリー＆おやつ発掘チャレンジ',
    desc: '日南駅周辺のパン屋さんや商店で、焼きたてパンや地元のお気に入りおやつをゲットしよう！',
    minutes: 25,
    pts: 60,
    category: 'food',
    categoryLabel: '放課後パン',
    locationHint: '日南駅前・吾田エリア商店街',
    stationHint: '日南駅（徒歩3〜6分）',
    stations: ['日南駅'],
    tips: '電車に乗る前の小腹満たしにぴったり！袋やパンの写真をパシャリ！'
  },
  {
    id: 'q-nichinan-45',
    title: '酒谷川リバーサイド・そよ風フォトウォーク',
    desc: '日南駅から酒谷川方面へぶらり散歩して、川面に映る空や橋の景色を撮影しよう！',
    minutes: 45,
    pts: 90,
    category: 'scenery',
    categoryLabel: '川沿いさんぽ',
    locationHint: '日南駅〜酒谷川橋周辺',
    stationHint: '日南駅（徒歩8〜10分）',
    stations: ['日南駅'],
    tips: '夕方なら水面に太陽の光がキラキラ反射して最高にキレイ！'
  },
  {
    id: 'q-nichinan-120',
    title: '日南中心街レトロ喫茶＆スイーツ巡り',
    desc: '日南駅周辺の老舗喫茶店や地元カフェで、クリームソーダやパフェを味わう贅沢ロスタイム！',
    minutes: 120,
    pts: 220,
    category: 'chat',
    categoryLabel: '喫茶店めぐり',
    locationHint: '日南市中心街・吾田周辺カフェ',
    stationHint: '日南駅（徒歩5〜15分）',
    stations: ['日南駅'],
    tips: 'グラスやスイーツをテーブルに並べて放課後のベストショットを残そう！'
  },
  // --- 南郷駅 追加クエスト ---
  {
    id: 'q-nango-10',
    title: 'ライオンズ南郷駅・応援パネル＆駅名標',
    desc: '埼玉西武ライオンズカラーに彩られた南郷駅の駅舎や選手パネルを10分でチェック＆撮影！',
    minutes: 10,
    pts: 30,
    category: 'scenery',
    categoryLabel: '駅舎フォト',
    locationHint: '南郷駅 駅舎・ホーム',
    stationHint: '南郷駅（徒歩0分）',
    stations: ['南郷駅'],
    tips: '青いロゴや駅の看板が入るように撮ると南郷らしさ全開！'
  },
  {
    id: 'q-nango-25',
    title: '南郷駅前ローカル商店＆ご当地おやつ探索',
    desc: '南郷駅周辺の昔ながらのお店や自販機を覗いて、気になる飲み物やおやつを見つけてみよう！',
    minutes: 25,
    pts: 55,
    category: 'food',
    categoryLabel: '地元おやつ',
    locationHint: '南郷駅周辺商店街',
    stationHint: '南郷駅（徒歩3〜5分）',
    stations: ['南郷駅'],
    tips: '看板のフォントやお店の外観も味があっておすすめです！'
  },
  {
    id: 'q-nango-45',
    title: '目井津港・潮風感じる漁港ぶらり散歩',
    desc: '南郷駅から海側の港エリアへ歩いて、並んだ漁船や青い海、港町の風情をスナップしよう！',
    minutes: 45,
    pts: 95,
    category: 'exploration',
    categoryLabel: '港まち散策',
    locationHint: '南郷駅〜目井津港周辺',
    stationHint: '南郷駅（徒歩10〜12分）',
    stations: ['南郷駅'],
    tips: '海鳥や防波堤の景色と一緒に深呼吸してリフレッシュ！',
    targetLocation: {
      name: '目井津港エリア',
      lat: 31.540906,
      lng: 131.382292,
      radiusMeters: 700
    }
  },
  {
    id: 'q-nango-120',
    title: '栄松・大島を望む日南ブルー絶景ミニ旅',
    desc: '少し時間に余裕がある日は海沿いの高台やビーチ方面まで足をのばして、透き通る海を満喫しよう！',
    minutes: 120,
    pts: 240,
    category: 'scenery',
    categoryLabel: '南郷ブルー',
    locationHint: '南郷海岸・目井津〜栄松方面',
    stationHint: '南郷駅（徒歩20分〜）',
    stations: ['南郷駅'],
    tips: '列車の本数が少ない駅なので、戻る時間はしっかりタイマーで管理してね！'
  },
  // --- 北郷駅 追加クエスト ---
  {
    id: 'q-kitago-10',
    title: '緑あふれる北郷駅ホーム＆山並みスナップ',
    desc: '周囲を山と田園に囲まれた北郷駅のホームから、四季折々の山の景色をパシャリ！',
    minutes: 10,
    pts: 30,
    category: 'scenery',
    categoryLabel: '山の駅フォト',
    locationHint: '北郷駅 ホーム・駅前',
    stationHint: '北郷駅（徒歩0分）',
    stations: ['北郷駅'],
    tips: '線路のカーブと後ろの山々を一緒に入れるとローカル線感バッチリ！'
  },
  {
    id: 'q-kitago-15',
    title: '北郷駅前の田園風景＆季節の花みっけ',
    desc: '駅周辺のあぜ道や植栽で季節の花や野鳥を探しながら、15分間のんびり深呼吸しよう！',
    minutes: 15,
    pts: 40,
    category: 'exploration',
    categoryLabel: '自然ウォッチ',
    locationHint: '北郷駅周辺・ロータリー',
    stationHint: '北郷駅（徒歩2〜3分）',
    stations: ['北郷駅'],
    tips: '足元の小さな花や夕暮れの空のグラデーションに注目！'
  },
  {
    id: 'q-kitago-45',
    title: '広渡川沿い・鉄橋＆ローカル線ベストショット',
    desc: '北郷駅近くを流れる広渡川方面へ歩いて、川と緑が織りなすのどかな風景を写真に残そう！',
    minutes: 45,
    pts: 95,
    category: 'scenery',
    categoryLabel: '渓流フォト',
    locationHint: '北郷駅〜広渡川橋周辺',
    stationHint: '北郷駅（徒歩8〜12分）',
    stations: ['北郷駅'],
    tips: 'タイミングが合えば橋を渡る日南線列車が撮れるかも！'
  },
  {
    id: 'q-kitago-75',
    title: '北郷温泉エリア・ゆけむりスイーツ＆お茶休憩',
    desc: '温泉郷方面の商店やカフェ・物産館に立ち寄って、お茶や地元スイーツでほっと一息つこう！',
    minutes: 75,
    pts: 150,
    category: 'food',
    categoryLabel: '温泉街おやつ',
    locationHint: '北郷駅〜温泉街周辺',
    stationHint: '北郷駅（徒歩12〜18分）',
    stations: ['北郷駅'],
    tips: '北郷特産の柑橘やお茶を使った商品が見つかったらラッキー！',
    targetLocation: {
      name: '北郷温泉エリア',
      lat: 31.657589,
      lng: 131.384164,
      radiusMeters: 1200
    }
  },
  // --- 伊比井駅 追加クエスト ---
  {
    id: 'q-ibii-10',
    title: '海風の無人駅・伊比井駅の駅名標ショット',
    desc: '高台に立つ小さな伊比井駅のホームから、日南海岸の案内看板や駅名標をサッと撮影！',
    minutes: 10,
    pts: 30,
    category: 'scenery',
    categoryLabel: '無人駅フォト',
    locationHint: '伊比井駅 ホーム・待合室',
    stationHint: '伊比井駅（徒歩0分）',
    stations: ['伊比井駅'],
    tips: '海の青と駅の白い看板のコントラストがとっても爽やか！'
  },
  {
    id: 'q-ibii-15',
    title: '潮騒をBGMに！無人駅ベンチで15分読書',
    desc: '静かな伊比井駅の待合ベンチで、心地よい海風を感じながら読書や単語暗記に集中しよう！',
    minutes: 15,
    pts: 45,
    category: 'study',
    categoryLabel: '絶景スタディ',
    locationHint: '伊比井駅 待合ベンチ',
    stationHint: '伊比井駅（徒歩0分）',
    stations: ['伊比井駅'],
    tips: '開いた本やノートと海の景色を合わせて1枚撮って完了！'
  },
  {
    id: 'q-ibii-45',
    title: '伊比井海岸「鬼の洗濯板」＆奇岩探検',
    desc: '駅から海岸線へ下りて、日南海岸ならではの波状岩「鬼の洗濯板」と力強い波しぶきを撮影！',
    minutes: 45,
    pts: 105,
    category: 'exploration',
    categoryLabel: 'ジオスポット',
    locationHint: '伊比井駅〜伊比井海岸沿い',
    stationHint: '伊比井駅（徒歩8〜12分）',
    stations: ['伊比井駅'],
    tips: '波打ち際は滑りやすいので安全な歩道・展望場所から撮ってね！'
  },
  {
    id: 'q-ibii-120',
    title: '太平洋ブルー満喫！鵜戸方面・海岸絶景ウォーク',
    desc: '青い太平洋とヤシ並木が続く国道220号沿いの絶景ルートをのんびり歩いて南国気分を味わおう！',
    minutes: 120,
    pts: 240,
    category: 'scenery',
    categoryLabel: '海岸アドベンチャー',
    locationHint: '伊比井駅〜日南海岸展望エリア',
    stationHint: '伊比井駅（徒歩15分〜）',
    stations: ['伊比井駅'],
    tips: '飲み物を用意して、次の列車に間に合うよう折り返し時間を決めて歩こう！'
  }
];

export interface NichinanStation {
  id: string;
  name: string;
  line: string;
  note: string;
  lat: number;
  lng: number;
}

export const NICHINAN_STATIONS: NichinanStation[] = [
  { id: 'aburatsu', name: '油津駅', line: 'JR日南線', note: 'カープ一本松＆商店街', lat: 31.586931, lng: 131.396058 },
  { id: 'obi', name: '飫肥駅', line: 'JR日南線', note: '飫肥城下町・小京都', lat: 31.627658, lng: 131.362053 },
  { id: 'nichinan', name: '日南駅', line: 'JR日南線', note: '日南市中心街', lat: 31.602847, lng: 131.381236 },
  { id: 'nango', name: '南郷駅', line: 'JR日南線', note: 'ライオンズ南郷スタジアム', lat: 31.535899, lng: 131.372734 },
  { id: 'ibii', name: '伊比井駅', line: 'JR日南線', note: '日南海岸・鵜戸神宮方面', lat: 31.711069, lng: 131.456158 },
  { id: 'kitago', name: '北郷駅', line: 'JR日南線', note: '北郷温泉郷・猪八重渓谷', lat: 31.67825, lng: 131.373553 },
];
