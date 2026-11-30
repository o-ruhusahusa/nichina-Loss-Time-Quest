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
    tips: '堀川運河のレトロな赤レンガ館や石橋は宮崎屈指の映えスポット！'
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
    tips: '2時間あれば城下町を一周できます。帰りの電車時刻を必ずチェックしてね！'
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
    tips: '川沿いの風景や温泉の看板と一緒に癒やしの1枚を！'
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

// サンプル目安ダイヤ（宮崎方面・志布志方面の代表的な発車時刻候補）
export const STATION_SAMPLE_DEPARTURES: Record<string, { time: string; dest: string }[]> = {
  '油津駅': [
    { time: '16:18', dest: '宮崎行' },
    { time: '16:54', dest: '南郷・志布志行' },
    { time: '17:32', dest: '宮崎行' },
    { time: '18:15', dest: '宮崎行' },
  ],
  '飫肥駅': [
    { time: '16:26', dest: '宮崎行' },
    { time: '17:02', dest: '油津・南郷行' },
    { time: '17:40', dest: '宮崎行' },
    { time: '18:23', dest: '宮崎行' },
  ],
  '日南駅': [
    { time: '16:21', dest: '宮崎行' },
    { time: '16:58', dest: '南郷・志布志行' },
    { time: '17:35', dest: '宮崎行' },
    { time: '18:18', dest: '宮崎行' },
  ],
  '南郷駅': [
    { time: '16:08', dest: '宮崎行' },
    { time: '17:12', dest: '志布志行' },
    { time: '17:22', dest: '宮崎行' },
    { time: '18:05', dest: '宮崎行' },
  ],
  '伊比井駅': [
    { time: '16:44', dest: '宮崎行' },
    { time: '17:19', dest: '油津・南郷行' },
    { time: '17:58', dest: '宮崎行' },
    { time: '18:41', dest: '宮崎行' },
  ],
  '北郷駅': [
    { time: '16:33', dest: '宮崎行' },
    { time: '17:09', dest: '油津・南郷行' },
    { time: '17:47', dest: '宮崎行' },
    { time: '18:30', dest: '宮崎行' },
  ],
};
