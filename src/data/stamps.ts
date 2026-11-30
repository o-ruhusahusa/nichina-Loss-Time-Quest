import { StationStampInfo, StampMilestone } from '../types';

export const STATION_STAMPS: StationStampInfo[] = [
  {
    stationId: 'aburatsu',
    stationName: '油津駅',
    stampTitle: '赤レンガとカープの街',
    emoji: '🧱',
    highlight: '堀川運河とレトロ商店街の冒険スタンプ',
    colorClass: 'text-[#E85A4F] border-[#E85A4F] bg-[#FFF2F0]',
  },
  {
    stationId: 'obi',
    stationName: '飫肥駅',
    stampTitle: '小京都・城下町の旅',
    emoji: '🏯',
    highlight: '飫肥城と食べ歩き・おび天スタンプ',
    colorClass: 'text-[#D97706] border-[#D97706] bg-[#FFFBEB]',
  },
  {
    stationId: 'nichinan',
    stationName: '日南駅',
    stampTitle: 'まちなか交流ハブ',
    emoji: '🚃',
    highlight: '放課後のカフェ＆駅前スナップスタンプ',
    colorClass: 'text-[#0D9488] border-[#0D9488] bg-[#F0FDFD]',
  },
  {
    stationId: 'nango',
    stationName: '南郷駅',
    stampTitle: '潮風とスタジアム',
    emoji: '⚾️',
    highlight: '南郷海岸の青空とライオンズの街スタンプ',
    colorClass: 'text-[#2563EB] border-[#2563EB] bg-[#EFF6FF]',
  },
  {
    stationId: 'ibii',
    stationName: '伊比井駅',
    stampTitle: '日南海岸の絶景ビュー',
    emoji: '🌊',
    highlight: '水平線とヤシの木に出会う海沿いスタンプ',
    colorClass: 'text-[#0284C7] border-[#0284C7] bg-[#F0F9FF]',
  },
  {
    stationId: 'kitago',
    stationName: '北郷駅',
    stampTitle: '杉木立と温泉の癒やし',
    emoji: '♨️',
    highlight: '飫肥杉の香りと北郷温泉郷スタンプ',
    colorClass: 'text-[#059669] border-[#059669] bg-[#ECFDF5]',
  },
];

export const STAMP_MILESTONES: StampMilestone[] = [
  {
    id: 'stamp-2',
    requiredStations: 2,
    badgeTitle: '日南線トラベラー',
    badgeEmoji: '🎫',
    rewardPts: 50,
    desc: '2つの駅でクエストまたは思い出投稿を達成！',
  },
  {
    id: 'stamp-4',
    requiredStations: 4,
    badgeTitle: '日南ロスタイム達人',
    badgeEmoji: '🏅',
    rewardPts: 100,
    desc: '4つの駅を巡って地元の魅力を発掘！',
  },
  {
    id: 'stamp-6',
    requiredStations: 6,
    badgeTitle: 'JR日南線 全駅コンプリート',
    badgeEmoji: '👑',
    rewardPts: 300,
    desc: '6駅すべてのスタンプを集めた伝説の探検家！',
  },
];
