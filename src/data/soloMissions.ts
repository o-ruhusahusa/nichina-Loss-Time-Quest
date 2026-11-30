import { SoloMission } from '../types';

export const SOLO_MISSIONS: SoloMission[] = [
  {
    id: 'solo-first-post',
    title: 'はじめてのひとり旅記録',
    desc: '個人モードまたは全体向けに、駅の思い出写真を1枚投稿しよう',
    type: 'post_count',
    target: 1,
    unit: '枚',
    rewardPts: 50,
  },
  {
    id: 'solo-three-posts',
    title: '日南線スナップコレクター',
    desc: '待ち時間で見つけた風景やグルメを合計3枚記録しよう',
    type: 'post_count',
    target: 3,
    unit: '枚',
    rewardPts: 100,
  },
  {
    id: 'solo-two-stations',
    title: '日南線2駅めぐり達成',
    desc: 'JR日南線の異なる2つ以上の駅でクエストや思い出を記録しよう',
    type: 'station_count',
    target: 2,
    unit: '駅',
    rewardPts: 120,
  },
  {
    id: 'solo-aburatsu-obi',
    title: '油津または飫肥の名所探索',
    desc: '油津駅・飫肥駅のどちらかで待ち時間の思い出を記録しよう',
    type: 'specific_station',
    targetStations: ['油津駅', '飫肥駅'],
    target: 1,
    unit: '回',
    rewardPts: 90,
  },
  {
    id: 'solo-points-300',
    title: 'ロスタイム達人（累計300pt）',
    desc: '個人ポイントを合計300pt貯めてクーポン交換に近づこう',
    type: 'total_points',
    target: 300,
    unit: 'pt',
    rewardPts: 150,
  },
];

export function computeSoloLevel(points: number): {
  level: number;
  title: string;
  nextTarget: number;
} {
  if (points >= 1000) {
    return { level: 5, title: '日南線レジェンド旅人', nextTarget: 1500 };
  }
  if (points >= 600) {
    return { level: 4, title: '日南海岸マスター', nextTarget: 1000 };
  }
  if (points >= 300) {
    return { level: 3, title: '飫肥・油津エキスパート', nextTarget: 600 };
  }
  if (points >= 100) {
    return { level: 2, title: '日南線ウォーカー', nextTarget: 300 };
  }
  return { level: 1, title: 'ひとり旅ビギナー', nextTarget: 100 };
}
